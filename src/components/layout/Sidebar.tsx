"use client";

import {
    LayoutDashboard,
    KeyRound,
    Network,
    Map,
    FileText,
    Settings,
    LucideIcon,
    Brain,
    Share2
} from "lucide-react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";

export type View = "overview" | "keywords" | "sitemap" | "roadmap" | "briefs" | "documentation" | "settings";

interface SidebarProps {
    activeView: View;
    onViewChange: (view: View) => void;
    userEmail?: string;
}

const navItems: { id: View; label: string; icon: LucideIcon }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "keywords", label: "Semantics", icon: Brain },
    { id: "sitemap", label: "Sitemap", icon: Share2 },
    { id: "roadmap", label: "Roadmap", icon: Map },
    { id: "briefs", label: "Briefs", icon: FileText },
];

export function Sidebar({ activeView, onViewChange, userEmail }: SidebarProps) {
    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    return (
        <aside
            className="w-72 shrink-0 glass flex flex-col h-screen transition-all duration-300 relative z-50 border-r border-white/5"
            style={{ width: '288px', minWidth: '288px' }}
        >
            {/* Header */}
            <div className="p-8 pb-10">
                <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-premium flex items-center justify-center text-white shadow-lg shadow-brand-primary/20 scale-110">
                        <span className="text-xl">G</span>
                    </div>
                    Genixovate
                </h1>
                <p className="text-[10px] text-brand-muted/70 mt-3 font-bold tracking-[0.2em] uppercase pl-1 opacity-80">
                    Agentic Workspace
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = activeView === item.id;
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            onClick={() => onViewChange(item.id)}
                            className={clsx(
                                "flex items-center w-full px-5 py-4 text-sm font-semibold rounded-2xl transition-all duration-300 relative group overflow-hidden",
                                isActive
                                    ? "text-white"
                                    : "text-brand-muted hover:text-white"
                            )}
                        >
                            {/* Background State */}
                            <div className={clsx(
                                "absolute inset-0 rounded-2xl transition-all duration-500",
                                isActive
                                    ? "bg-gradient-premium opacity-100 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                                    : "bg-white/0 group-hover:bg-white/5"
                            )} />

                            <Icon size={20} className={clsx(
                                "mr-4 relative z-10 transition-all duration-500",
                                isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" : "opacity-60 group-hover:opacity-100"
                            )} />
                            <span className="relative z-10 tracking-wide">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* User Profile / Status */}
            <button
                onClick={() => onViewChange("settings")}
                className="p-4 m-6 rounded-2xl bg-white/5 border border-white/5 relative overflow-hidden group hover:border-brand-primary/30 transition-all text-left w-[calc(100%-3rem)]"
            >
                <div className="absolute inset-0 bg-gradient-subtle opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center gap-3 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary border border-brand-primary/20 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-500">
                        <Settings size={18} />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs font-bold text-white tracking-wide">Pro Plan</p>
                        <p className="text-[10px] text-brand-muted font-medium">Manage Workspace</p>
                    </div>
                </div>
            </button>
        </aside>
    );
}
