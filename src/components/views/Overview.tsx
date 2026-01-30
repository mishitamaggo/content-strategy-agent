"use client";

import { useEffect, useState } from "react";
import {
    LayoutDashboard,
    Target,
    FileText,
    Network,
    TrendingUp,
    ArrowRight,
    Clock,
    Zap,
    Download,
    Plus,
    Brain
} from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";

export function Overview({ onViewChange }: { onViewChange: (view: any) => void }) {
    const [stats, setStats] = useState({
        strategies: 0,
        semantics: 0,
        briefs: 0
    });
    const [recentActivity, setRecentActivity] = useState<any[]>([]);

    useEffect(() => {
        async function fetchStats() {
            // This is a placeholder for real Supabase queries
            // In a real app, you'd query individual tables or a summary record
            const { count: stratCount } = await supabase.from('strategies').select('*', { count: 'exact', head: true });

            // For now let's simulate the split or use the generic count
            setStats({
                strategies: stratCount || 0,
                semantics: 0, // Filter by type if implemented
                briefs: 0
            });

            const { data: recent } = await supabase
                .from('strategies')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(3);

            if (recent) setRecentActivity(recent);
        }
        fetchStats();
    }, []);

    return (
        <div className="p-10 space-y-10 max-w-7xl mx-auto">
            {/* Top Bar */}
            <header className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                    <h1 className="text-4xl font-bold tracking-tight text-white text-glow-purple">Dashboard</h1>
                    <p className="text-brand-muted text-sm font-medium opacity-60 italic">Welcome back. Monitoring your AI strategy ecosystem.</p>
                </div>
                <button
                    onClick={() => onViewChange("keywords")}
                    className="h-14 px-8 bg-gradient-premium text-white font-bold rounded-2xl flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-primary/20 group"
                >
                    <Plus size={20} className="group-hover:rotate-90 transition-transform duration-500" />
                    New Strategy
                </button>
            </header>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <StatCard
                    label="Active Strategies"
                    value={stats.strategies}
                    icon={Brain}
                    trend="+0 this week"
                    onClick={() => onViewChange("keywords")}
                />
                <StatCard
                    label="Semantics Mapped"
                    value={stats.semantics}
                    icon={Target}
                    trend="0% growth"
                    onClick={() => onViewChange("keywords")}
                />
                <StatCard
                    label="Briefs Generated"
                    value={stats.briefs}
                    icon={FileText}
                    trend="0 pending"
                    onClick={() => onViewChange("briefs")}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Recent Activity */}
                <div className="lg:col-span-2 glass rounded-3xl p-8 border-white/5 space-y-8">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-white flex items-center gap-3">
                            <Clock size={20} className="text-brand-primary" />
                            Recent Activity
                        </h3>
                    </div>

                    <div className="space-y-4">
                        {recentActivity.length > 0 ? (
                            recentActivity.map((activity, i) => (
                                <ActivityItem
                                    key={i}
                                    title={`${activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}: ${activity.query}`}
                                    time={new Date(activity.created_at).toLocaleDateString()}
                                    color={i === 0 ? "bg-brand-primary" : i === 1 ? "bg-brand-secondary" : "bg-emerald-400"}
                                />
                            ))
                        ) : (
                            <div className="py-12 flex flex-col items-center justify-center text-brand-muted/40">
                                <Clock size={40} className="mb-4 opacity-20" />
                                <p className="font-bold">No recent activity</p>
                            </div>
                        )}
                        <button className="w-full py-4 rounded-2xl border border-white/5 text-brand-muted text-sm font-bold hover:bg-white/5 transition-all group flex items-center justify-center gap-2">
                            View Strategy History <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="glass rounded-3xl p-8 border-white/5 space-y-8">
                    <h3 className="text-xl font-bold text-white">Quick Actions</h3>
                    <div className="space-y-3">
                        <ActionButton
                            icon={Zap}
                            label="Run Audit"
                            sub="Analyze a new domain"
                            color="text-brand-primary"
                            onClick={() => onViewChange("keywords")}
                        />
                        <ActionButton
                            icon={Clock}
                            label="Content Calendar"
                            sub="View upcoming posts"
                            color="text-brand-secondary"
                            onClick={() => onViewChange("roadmap")}
                        />
                        <ActionButton
                            icon={Download}
                            label="Export Reports"
                            sub="Download PDF"
                            color="text-emerald-400"
                            onClick={() => onViewChange("briefs")}
                        />
                    </div>

                    {/* Promo Card */}
                    <div className="rounded-2xl bg-gradient-premium p-6 relative overflow-hidden group">
                        <div className="relative z-10 space-y-4">
                            <h4 className="text-lg font-bold text-white">Need Help?</h4>
                            <p className="text-white/70 text-sm leading-relaxed">Explore how our AI agents can accelerate your growth.</p>
                            <button
                                onClick={() => onViewChange("documentation")}
                                className="bg-white text-brand-primary font-bold px-6 py-2.5 rounded-xl text-sm hover:scale-105 transition-all"
                            >
                                Documentation
                            </button>
                        </div>
                        {/* Blob deco */}
                        <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, icon: Icon, trend, onClick }: any) {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={onClick}
            className="glass glass-hover p-8 rounded-3xl border-white/5 group relative overflow-hidden cursor-pointer"
        >
            <div className="flex items-start justify-between relative z-10">
                <div className="space-y-2">
                    <p className="text-xs font-bold text-brand-muted uppercase tracking-[0.15em] opacity-60">{label}</p>
                    <h4 className="text-4xl font-black text-white">{value}</h4>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 text-brand-muted group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 shadow-lg">
                    <Icon size={32} />
                </div>
            </div>
            <div className="mt-8 flex items-center gap-2 relative z-10">
                <span className="text-[10px] font-black text-brand-primary bg-brand-primary/10 px-3 py-1.5 rounded-full uppercase tracking-wider">
                    {trend}
                </span>
            </div>
            {/* Decals */}
            <Icon size={120} className="absolute bottom-[-20px] right-[-20px] text-white opacity-[0.02] group-hover:opacity-[0.05] transition-opacity rotate-12" />
        </motion.div>
    );
}

function ActivityItem({ title, time, color }: any) {
    return (
        <div className="flex items-center gap-5 group cursor-pointer hover:bg-white/5 p-4 rounded-2xl transition-all border border-transparent hover:border-white/5">
            <div className={`w-3 h-3 rounded-full ${color} shadow-[0_0_10px_rgba(255,255,255,0.2)]`} />
            <div className="flex-1">
                <p className="text-white font-bold text-sm group-hover:text-brand-primary transition-colors">{title}</p>
                <p className="text-brand-muted text-xs font-medium opacity-60">{time}</p>
            </div>
        </div>
    );
}

function ActionButton({ icon: Icon, label, sub, color, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-primary/20 hover:bg-white/10 transition-all text-left group"
        >
            <div className={`p-3 rounded-xl bg-white/5 ${color} group-hover:scale-110 transition-transform`}>
                <Icon size={20} />
            </div>
            <div>
                <p className="text-white font-bold text-sm">{label}</p>
                <p className="text-brand-muted text-xs font-medium opacity-50">{sub}</p>
            </div>
            <ArrowRight size={20} className="text-brand-muted opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" />
        </button>
    );
}
