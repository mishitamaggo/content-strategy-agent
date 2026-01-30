import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    try {
        const { query, type = "keywords" } = await req.json();

        if (!query) {
            return NextResponse.json({ error: "Query is required" }, { status: 400 });
        }

        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: "API Key not configured" }, { status: 500 });
        }

        let systemPrompt = "";
        if (type === "keywords" || type === "semantics") {
            systemPrompt = `You are a Semantic SEO and Entity Intelligence expert.
Analyze the provided primary keyword and map out its semantic field.
Return a JSON object with:
1. stats: { breadth: string (e.g. 85%), entities: number, roi: string (e.g. 4.8) }
2. entities: Array of { name: string, relevance: number (1-100), context: string (how it relates), keywords: string[] (LSI terms) }
Focus on identifying high-authority entities and latent semantic connections.`;
        } else if (type === "briefs") {
            systemPrompt = `You are a Senior Content Editor.
Generate a detailed content brief for the following topic/keyword. Return a JSON object with:
1. title: Optimized H1 title
2. summary: 2-3 sentence overview
3. targetAudience: Who is this for?
4. outline: Array of { heading: string, description: string }
5. primaryKeywords: Array of strings
6. secondaryKeywords: Array of strings`;
        } else if (type === "roadmap") {
            systemPrompt = `You are a Content Marketing Manager.
Create a 3-month execution roadmap for the following goal/project. Return a JSON object with:
1. phases: Array of { name: string, timeline: string, tasks: string[] }
2. goals: Array of strings
3. kpis: Array of strings`;
        } else if (type === "sitemap") {
            systemPrompt = `You are a Technical SEO expert.
Generate a topical authority sitemap (hierarchical clusters) for the following domain/topic. Return a JSON object with:
1. clusters: Array of { category: string, subtopics: string[], authority_score: number }`;
        }

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "https://genixovate.com",
                "X-Title": "Genixovate Content Strategy Agent",
            },
            body: JSON.stringify({
                model: "google/gemini-2.0-flash-001",
                messages: [
                    {
                        role: "system",
                        content: `${systemPrompt} Return ONLY the JSON object. No markdown.`
                    },
                    {
                        role: "user",
                        content: `Analyze this: ${query}`
                    }
                ],
                response_format: { type: "json_object" }
            }),
        });

        const data = await response.json();
        const content = JSON.parse(data.choices[0].message.content);

        // PERSISTENCE: Save to Supabase
        // Note: This relies on a 'strategies' table existing
        try {
            await supabase.from('strategies').insert({
                type,
                query,
                data: content,
                created_at: new Date().toISOString()
            });
        } catch (dbError) {
            console.error("Database save failed:", dbError);
            // Don't fail the request if DB save fails
        }

        return NextResponse.json(content);
    } catch (error: any) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Failed to perform analysis" }, { status: 500 });
    }
}
