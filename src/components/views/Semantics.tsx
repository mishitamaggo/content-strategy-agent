"use client";

import { useState } from "react";
import { Search, Globe, TrendingUp, Layers, Target, ArrowRight, Sparkles, Brain } from "lucide-react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";

export function Semantics() {
    const [query, setQuery] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [hasResults, setHasResults] = useState(false);
    const [results, setResults] = useState<any>(null);

    const handleAnalyze = async () => {
        if (!query) return;
        setIsAnalyzing(true);
        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query, type: "semantics" }),
            });
            const data = await response.json();
            if (data.error) throw new Error(data.error);
            setResults(data);
            setHasResults(true);
        } catch (error) {
            console.error(error);
            alert("Analysis failed. Please check your API key.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="p-10 space-y-12 max-w-7xl mx-auto">
            {/* Header section */}
            <header className="space-y-6">
                <h1 className="text-5xl font-bold tracking-tight text-white text-glow-purple">
                    Semantic Intelligence
                </h1>
                <p className="text-brand-muted text-xl max-w-2xl opacity-70">
                    Map out the semantic field, LSI keywords, and topical entities for your primary keyword.
                </p>
            </header>

            {/* Search Bar */}
            <div className="glass p-3 rounded-3xl flex items-center max-w-4xl border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-premium opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none" />

                <div className="pl-6 pr-4 text-brand-muted">
                    <Brain size={24} className="group-hover:text-brand-primary transition-colors" />
                </div>

                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter your primary keyword..."
                    className="flex-1 bg-transparent border-none text-white placeholder-brand-muted/50 focus:ring-0 text-xl h-16 font-medium"
                    onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                />

                <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="px-10 h-14 bg-gradient-premium text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center gap-3 disabled:opacity-50 disabled:scale-100"
                >
                    {isAnalyzing ? (
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Mapping
                        </div>
                    ) : (
                        <>
                            Map Semantics <Sparkles size={22} />
                        </>
                    )}
                </button>
            </div>

            {/* Results Section */}
            <AnimatePresence>
                {hasResults && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-12"
                    >
                        {/* Stats Summary */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <StatCard
                                icon={Layers}
                                label="Semantic Breadth"
                                value={results?.stats?.breadth || "0%"}
                                trend="Topical Cover"
                                color="text-brand-primary"
                            />
                            <StatCard
                                icon={Globe}
                                label="Related Entities"
                                value={results?.entities?.length || "0"}
                                trend="Extracted"
                                color="text-brand-secondary"
                            />
                            <StatCard
                                icon={TrendingUp}
                                label="Keyword ROI"
                                value={results?.stats?.roi || "0.0"}
                                trend="Score"
                                color="text-emerald-400"
                            />
                        </div>

                        {/* Semantic Field Map */}
                        <div className="glass p-8 rounded-3xl border-white/5">
                            <h3 className="text-2xl font-bold text-white mb-8">Related Semantic Entities</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {results?.entities?.map((entity: any, i: number) => (
                                    <div key={i} className="glass p-6 rounded-2xl border-white/5 hover:border-brand-primary/20 transition-all group">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-white font-bold text-lg">{entity.name}</span>
                                            <span className="px-2 py-0.5 bg-white/5 text-[10px] font-bold text-brand-muted rounded-md uppercase tracking-wider">{entity.relevance}%</span>
                                        </div>
                                        <p className="text-brand-muted text-sm opacity-60 leading-relaxed mb-4">{entity.context}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {entity.keywords?.map((kw: string, k: number) => (
                                                <span key={k} className="text-[10px] px-2 py-1 bg-brand-primary/10 text-brand-primary rounded-lg font-bold">#{kw}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!hasResults && !isAnalyzing && (
                <div className="h-96 flex flex-col items-center justify-center text-brand-muted/50 space-y-6">
                    <div className="w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 glass">
                        <Layers size={48} className="opacity-20" />
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-white/40">Enter A Primary Keyword</p>
                        <p className="text-sm font-medium mt-2">Unlock the semantic relationship map</p>
                    </div>
                </div>
            )}
        </div>
    );
}

function StatCard({ icon: Icon, label, value, trend, color }: any) {
    return (
        <div className="glass glass-hover p-8 rounded-3xl relative overflow-hidden group">
            <div className="flex items-start justify-between relative z-10">
                <div>
                    <p className="text-xs font-bold text-brand-muted uppercase tracking-[0.15em] mb-2 opacity-60">{label}</p>
                    <h4 className="text-4xl font-bold text-white tracking-tight">{value}</h4>
                </div>
                <div className={`p-4 rounded-2xl bg-white/5 ${color} group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <Icon size={28} />
                </div>
            </div>
            <div className="mt-8 flex items-center text-xs font-bold relative z-10">
                <span className="text-brand-primary bg-brand-primary/10 px-2 py-1 rounded-lg flex items-center gap-1 uppercase tracking-wider">
                    {trend}
                </span>
            </div>
            {/* Background accent */}
            <div className={`absolute -bottom-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity bg-current ${color}`} />
        </div>
    );
}
