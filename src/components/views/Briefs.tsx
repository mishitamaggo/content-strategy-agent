"use client";

import { useState } from "react";
import { FileText, Search, BookOpen, Users, List, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function Briefs() {
    const [query, setQuery] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [brief, setBrief] = useState<any>(null);

    const handleGenerate = async () => {
        if (!query) return;
        setIsGenerating(true);
        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query, type: "briefs" }),
            });
            const data = await response.json();
            if (data.error) throw new Error(data.error);
            setBrief(data);
        } catch (error) {
            console.error(error);
            alert("Failed to generate brief.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="p-10 space-y-12 max-w-7xl mx-auto">
            <header className="space-y-6">
                <h1 className="text-5xl font-bold tracking-tight text-white text-glow-purple">
                    Content Briefs
                </h1>
                <p className="text-brand-muted text-xl max-w-2xl opacity-70">
                    Transform any keyword into a high-authority content outline in seconds.
                </p>
            </header>

            <div className="glass p-3 rounded-3xl flex items-center max-w-4xl border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-premium opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none" />
                <div className="pl-6 pr-4 text-brand-muted">
                    <FileText size={24} />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter target keyword (e.g., 'future of genz marketing')..."
                    className="flex-1 bg-transparent border-none text-white placeholder-brand-muted/50 focus:ring-0 text-xl h-16 font-medium"
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
                <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="px-10 h-14 bg-gradient-premium text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center gap-3 disabled:opacity-50"
                >
                    {isGenerating ? "Drafting..." : "Generate Brief"}
                    <Sparkles size={20} />
                </button>
            </div>

            <AnimatePresence>
                {brief && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-10"
                    >
                        <div className="lg:col-span-2 space-y-10">
                            <div className="glass p-8 rounded-3xl border-white/5">
                                <h2 className="text-3xl font-bold text-white mb-4">{brief.title}</h2>
                                <p className="text-brand-muted leading-relaxed text-lg opacity-80">{brief.summary}</p>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                                    <List className="text-brand-primary" /> Structure & Outline
                                </h3>
                                <div className="space-y-4">
                                    {brief.outline?.map((item: any, i: number) => (
                                        <div key={i} className="glass p-6 rounded-2xl border-white/5 hover:border-white/10 transition-all">
                                            <h4 className="text-white font-bold text-lg mb-2">{item.heading}</h4>
                                            <p className="text-brand-muted text-sm leading-relaxed">{item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-10">
                            <div className="glass p-8 rounded-3xl border-white/5 bg-brand-primary/5">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Users size={20} /> Audience
                                </h3>
                                <p className="text-brand-muted text-sm font-medium leading-relaxed italic">{brief.targetAudience}</p>
                            </div>

                            <div className="glass p-8 rounded-3xl border-white/5">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <BookOpen size={20} /> Keywords
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {brief.primaryKeywords?.map((kw: string, i: number) => (
                                        <span key={i} className="px-3 py-1 bg-brand-primary/20 text-brand-primary border border-brand-primary/30 rounded-lg text-xs font-bold">
                                            {kw}
                                        </span>
                                    ))}
                                    {brief.secondaryKeywords?.map((kw: string, i: number) => (
                                        <span key={i} className="px-3 py-1 bg-white/5 text-brand-muted border border-white/10 rounded-lg text-xs">
                                            {kw}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!brief && !isGenerating && (
                <div className="h-96 flex flex-col items-center justify-center text-brand-muted/50 space-y-6">
                    <div className="w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 glass">
                        <FileText size={48} className="opacity-20" />
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-white/40">Ready to Draft</p>
                        <p className="text-sm font-medium mt-2">Enter a topic above to generate a professional brief</p>
                    </div>
                </div>
            )}
        </div>
    );
}
