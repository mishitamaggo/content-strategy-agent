"use client";

import { motion } from "framer-motion";
import {
    Book,
    Zap,
    Brain,
    Search,
    Code,
    ArrowRight,
    HelpCircle,
    CheckCircle2
} from "lucide-react";

export function Documentation() {
    return (
        <div className="p-10 space-y-12 max-w-5xl mx-auto pb-24">
            {/* Header */}
            <header className="space-y-4">
                <div className="flex items-center gap-3 text-brand-primary">
                    <Book size={24} />
                    <span className="text-sm font-bold uppercase tracking-widest">Documentation</span>
                </div>
                <h1 className="text-5xl font-black text-white text-glow-purple">
                    Agentic Workspace <span className="text-brand-primary">Guide</span>
                </h1>
                <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
                    Master the power of Genixovate AI agents to automate your content strategy,
                    semantic analysis, and roadmap generation.
                </p>
            </header>

            {/* Quick Start Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <DocCard
                    icon={Zap}
                    title="Getting Started"
                    description="Learn the basics of setting up your workspace and running your first AI analysis."
                    steps={[
                        "Configure your Supabase environment",
                        "Input your domain or keywords",
                        "Choose an analysis agent",
                        "Review and export results"
                    ]}
                />
                <DocCard
                    icon={Brain}
                    title="AI Agents"
                    description="Our specialized agents handle different parts of the content lifecycle."
                    steps={[
                        "Strategist: Overall content map",
                        "Keyword Agent: Semantic clustering",
                        "Audit Agent: Gap analysis",
                        "Brief Agent: Content outlines"
                    ]}
                />
            </section>

            {/* In-depth Sections */}
            <div className="space-y-16 pt-8">
                <div className="glass rounded-[2.5rem] p-10 border-white/5 relative overflow-hidden group">
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h3 className="text-3xl font-bold text-white">Semantic Analysis</h3>
                            <p className="text-brand-muted leading-relaxed">
                                Go beyond simple keywords. Our semantic engine analyzes entities,
                                search intent, and topical authority to build a comprehensive
                                knowledge graph for your niche.
                            </p>
                            <ul className="space-y-3">
                                <ListItem text="Entity extraction from Top 10 SERP" />
                                <ListItem text="Clustering by user search intent" />
                                <ListItem text="Competitive difficulty scoring" />
                            </ul>
                        </div>
                        <div className="aspect-video bg-gradient-premium/10 rounded-3xl border border-white/5 flex items-center justify-center relative group-hover:bg-gradient-premium/20 transition-all duration-700">
                            <Search size={64} className="text-brand-primary opacity-20 group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
                        </div>
                    </div>
                </div>

                <div className="glass rounded-[2.5rem] p-10 border-white/5 relative overflow-hidden group">
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="order-2 lg:order-1 aspect-video bg-gradient-premium/10 rounded-3xl border border-white/5 flex items-center justify-center relative group-hover:bg-gradient-premium/20 transition-all duration-700">
                            <Code size={64} className="text-brand-secondary opacity-20 group-hover:scale-110 transition-transform duration-700" />
                        </div>
                        <div className="order-1 lg:order-2 space-y-6">
                            <h3 className="text-3xl font-bold text-white">Export & Integration</h3>
                            <p className="text-brand-muted leading-relaxed">
                                Move from strategy to action instantly. Export your briefs,
                                sitemaps, and roadmaps to your favorite CMS or project
                                management tools.
                            </p>
                            <ul className="space-y-3">
                                <ListItem text="Markdown & HTML Brief exports" />
                                <ListItem text="JSON/CSV Roadmap downloads" />
                                <ListItem text="Direct WordPress/Ghost sync (Beta)" />
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer FAQ Help */}
            <footer className="glass rounded-3xl p-8 border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-primary">
                        <HelpCircle size={24} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">Still have questions?</h4>
                        <p className="text-brand-muted text-sm">Our support team is always here to help.</p>
                    </div>
                </div>
                <button className="bg-white text-brand-bg font-bold px-8 py-3 rounded-2xl hover:scale-105 active:scale-95 transition-all text-sm">
                    Contact Support
                </button>
            </footer>
        </div>
    );
}

function DocCard({ icon: Icon, title, description, steps }: any) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="glass p-8 rounded-[2rem] border-white/5 space-y-6 group"
        >
            <div className="w-14 h-14 bg-gradient-premium rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-500">
                <Icon size={28} />
            </div>
            <div className="space-y-2">
                <h3 className="text-xl font-bold text-white group-hover:text-brand-primary transition-colors">{title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{description}</p>
            </div>
            <div className="space-y-3 pt-4 border-t border-white/5">
                {steps.map((step: string, i: number) => (
                    <div key={i} className="flex items-center gap-3 text-xs font-medium text-white/60">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                        {step}
                    </div>
                ))}
            </div>
        </motion.div>
    );
}

function ListItem({ text }: { text: string }) {
    return (
        <li className="flex items-center gap-3 text-brand-muted text-sm font-medium">
            <CheckCircle2 size={18} className="text-brand-primary" />
            {text}
        </li>
    );
}
