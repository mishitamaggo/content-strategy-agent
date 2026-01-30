"use client";

import { useState } from "react";
import { Network, Search, Share2, Target, Zap, Waves } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function Sitemap() {
    const [query, setQuery] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [sitemap, setSitemap] = useState<any>(null);

    const handleGenerate = async () => {
        if (!query) return;
        setIsGenerating(true);
        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query, type: "sitemap" }),
            });
            const data = await response.json();
            if (data.error) throw new Error(data.error);
            setSitemap(data);
        } catch (error) {
            console.error(error);
            alert("Failed to generate sitemap.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="p-10 space-y-12 max-w-7xl mx-auto">
            <header className="space-y-6">
                <h1 className="text-5xl font-bold tracking-tight text-white text-glow-purple">
                    Authority Clusters
                </h1>
                <p className="text-brand-muted text-xl max-w-2xl opacity-70">
                    Visualize your content architecture and topical authority hierarchies.
                </p>
            </header>

            <div className="glass p-3 rounded-3xl flex items-center max-w-4xl border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-premium opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none" />
                <div className="pl-6 pr-4 text-brand-muted">
                    <Share2 size={24} />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter your domain or niche topic..."
                    className="flex-1 bg-transparent border-none text-white placeholder-brand-muted/50 focus:ring-0 text-xl h-16 font-medium"
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
                <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="px-10 h-14 bg-gradient-premium text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center gap-3 disabled:opacity-50"
                >
                    {isGenerating ? "Analyzing..." : "Generate Clusters"}
                    <Waves size={20} />
                </button>
            </div>

            <AnimatePresence>
                {sitemap && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {sitemap.clusters?.map((cluster: any, i: number) => (
                            <div key={i} className="glass p-8 rounded-3xl border-white/5 bg-gradient-subtle group hover:border-brand-primary/30 transition-all duration-500">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-xl font-bold text-white group-hover:text-brand-primary transition-colors">{cluster.category}</h3>
                                    <div className="px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-lg text-[10px] font-bold text-brand-primary uppercase">
                                        Score: {cluster.authority_score}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {cluster.subtopics?.map((topic: string, j: number) => (
                                        <div key={j} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 text-sm text-brand-muted font-medium hover:bg-white/10 transition-all cursor-crosshair">
                                            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary/40 group-hover:bg-brand-primary transition-colors" />
                                            {topic}
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-brand-muted/40 uppercase tracking-widest">Target Authority</span>
                                    <div className="flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <div
                                                key={s}
                                                className={`w-1.5 h-1.5 rounded-full ${s <= (cluster.authority_score / 20) ? 'bg-brand-primary' : 'bg-white/10'}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {!sitemap && !isGenerating && (
                <div className="h-96 flex flex-col items-center justify-center text-brand-muted/50 space-y-6 px-10 text-center">
                    <div className="w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 glass">
                        <Network size={48} className="opacity-20" />
                    </div>
                    <div className="max-w-md">
                        <p className="text-xl font-bold text-white/40">Authority Map Ready</p>
                        <p className="text-sm font-medium mt-2 leading-relaxed">
                            Generate a structural map of your topical authority. Enter your seed topic or domain to begin analysis.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
