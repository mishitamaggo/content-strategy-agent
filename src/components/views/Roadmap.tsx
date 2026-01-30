"use client";

import { useState } from "react";
import { Map, Search, Calendar, CheckCircle, ArrowRight, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function Roadmap() {
    const [query, setQuery] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [roadmap, setRoadmap] = useState<any>(null);

    const handleGenerate = async () => {
        if (!query) return;
        setIsGenerating(true);
        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query, type: "roadmap" }),
            });
            const data = await response.json();
            if (data.error) throw new Error(data.error);
            setRoadmap(data);
        } catch (error) {
            console.error(error);
            alert("Failed to generate roadmap.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="p-10 space-y-12 max-w-7xl mx-auto">
            <header className="space-y-6">
                <h1 className="text-5xl font-bold tracking-tight text-white text-glow-purple">
                    Execution Roadmap
                </h1>
                <p className="text-brand-muted text-xl max-w-2xl opacity-70">
                    A data-driven 90-day execution plan tailored to your business goals.
                </p>
            </header>

            <div className="glass p-3 rounded-3xl flex items-center max-w-4xl border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-premium opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none" />
                <div className="pl-6 pr-4 text-brand-muted">
                    <Map size={24} />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Describe your goal (e.g., 'Rank #1 for AI tools')..."
                    className="flex-1 bg-transparent border-none text-white placeholder-brand-muted/50 focus:ring-0 text-xl h-16 font-medium"
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
                <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="px-10 h-14 bg-gradient-premium text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center gap-3 disabled:opacity-50"
                >
                    {isGenerating ? "Planning..." : "Build Roadmap"}
                    <Zap size={20} />
                </button>
            </div>

            <AnimatePresence>
                {roadmap && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-12"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                            <div className="lg:col-span-3 space-y-10">
                                {roadmap.phases?.map((phase: any, i: number) => (
                                    <div key={i} className="flex gap-8 group">
                                        <div className="flex flex-col items-center">
                                            <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                                                <Calendar size={24} />
                                            </div>
                                            <div className="w-0.5 flex-1 bg-gradient-to-b from-brand-primary/50 to-transparent mt-4" />
                                        </div>
                                        <div className="flex-1 pb-12">
                                            <div className="glass p-8 rounded-3xl border-white/5 group-hover:border-brand-primary/20 transition-all">
                                                <div className="flex items-center justify-between mb-6">
                                                    <h3 className="text-2xl font-bold text-white">{phase.name}</h3>
                                                    <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-brand-muted tracking-wider uppercase">
                                                        {phase.timeline}
                                                    </span>
                                                </div>
                                                <ul className="space-y-4">
                                                    {phase.tasks?.map((task: string, j: number) => (
                                                        <li key={j} className="flex items-center gap-4 text-brand-muted opacity-80 group-hover:opacity-100 transition-opacity">
                                                            <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                                                            <span className="text-sm font-medium">{task}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-8">
                                <div className="glass p-8 rounded-3xl border-white/5">
                                    <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-[10px] opacity-60">Strategic Goals</h4>
                                    <div className="space-y-4">
                                        {roadmap.goals?.map((goal: string, i: number) => (
                                            <div key={i} className="p-4 bg-white/5 rounded-2xl text-xs font-bold text-brand-primary flex items-center gap-3">
                                                <ArrowRight size={14} /> {goal}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="glass p-8 rounded-3xl border-white/5 bg-gradient-subtle">
                                    <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-[10px] opacity-60">Target KPIs</h4>
                                    <div className="space-y-4">
                                        {roadmap.kpis?.map((kpi: string, i: number) => (
                                            <div key={i} className="flex items-center justify-between text-brand-muted text-sm font-medium">
                                                <span>{kpi}</span>
                                                <div className="w-2 h-2 rounded-full bg-brand-secondary shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!roadmap && !isGenerating && (
                <div className="h-96 flex flex-col items-center justify-center text-brand-muted/50 space-y-6">
                    <div className="w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 glass">
                        <Map size={48} className="opacity-20" />
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-white/40">Blueprint Your Growth</p>
                        <p className="text-sm font-medium mt-2">Enter your objective to generate a step-by-step roadmap</p>
                    </div>
                </div>
            )}
        </div>
    );
}
