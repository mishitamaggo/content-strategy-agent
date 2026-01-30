"use client";

import { motion } from "framer-motion";
import {
    User,
    Settings as SettingsIcon,
    LogOut,
    Shield,
    CreditCard,
    Bell,
    ExternalLink,
    Mail
} from "lucide-react";
import { supabase } from "@/lib/supabase";

interface SettingsProps {
    userEmail?: string;
}

export function Settings({ userEmail }: SettingsProps) {
    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    return (
        <div className="p-10 space-y-12 max-w-4xl mx-auto pb-24">
            {/* Header */}
            <header className="space-y-4">
                <div className="flex items-center gap-3 text-brand-secondary">
                    <SettingsIcon size={24} />
                    <span className="text-sm font-bold uppercase tracking-widest">Workspace Settings</span>
                </div>
                <h1 className="text-5xl font-black text-white text-glow-purple">
                    Manage your <span className="text-brand-secondary">Workspace</span>
                </h1>
                <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
                    Configure your profile, billing, and system preferences for the Agentic Workspace.
                </p>
            </header>

            {/* Profile Section */}
            <section className="glass rounded-[2.5rem] p-10 border-white/5 relative overflow-hidden group">
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                    <div className="flex items-center gap-8">
                        <div className="w-24 h-24 rounded-3xl bg-gradient-premium flex items-center justify-center text-white text-4xl font-bold shadow-2xl shadow-brand-primary/20">
                            {userEmail?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold text-white">Project Admin</h3>
                            <div className="flex items-center gap-2 text-brand-muted">
                                <Mail size={16} />
                                <span className="font-medium">{userEmail || "user@example.com"}</span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/5 text-rose-400 font-bold hover:bg-rose-400/10 hover:border-rose-400/20 transition-all group/btn"
                    >
                        <LogOut size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                        Sign Out
                    </button>
                </div>
            </section>

            {/* Settings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <SettingsCard
                    icon={CreditCard}
                    title="Subscription"
                    description="You are currently on the Pro Plan. Manage your billing and invoices."
                    badge="Active"
                    action="Manage Billing"
                />
                <SettingsCard
                    icon={Shield}
                    title="Security"
                    description="Enable two-factor authentication and manage your API keys."
                    action="Security Settings"
                />
                <SettingsCard
                    icon={Bell}
                    title="Notifications"
                    description="Tailor your agent update alerts and weekly strategy reports."
                    action="Configure"
                />
                <SettingsCard
                    icon={ExternalLink}
                    title="Integrations"
                    description="Connect your workspace to WordPress, Ghost, or Search Console."
                    action="View Apps"
                />
            </div>

            {/* Danger Zone */}
            <footer className="p-8 rounded-3xl border border-rose-500/10 bg-rose-500/5">
                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="text-rose-400 font-bold">Delete Workspace</h4>
                        <p className="text-brand-muted text-sm mt-1">Permanently remove all strategy data and configurations.</p>
                    </div>
                    <button className="text-rose-400 text-sm font-bold hover:underline">
                        Delete Forever
                    </button>
                </div>
            </footer>
        </div>
    );
}

function SettingsCard({ icon: Icon, title, description, badge, action }: any) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="glass p-8 rounded-[2rem] border-white/5 space-y-6 group"
        >
            <div className="flex items-start justify-between">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-secondary group-hover:bg-brand-secondary group-hover:text-white transition-all duration-500">
                    <Icon size={28} />
                </div>
                {badge && (
                    <span className="text-[10px] font-black text-brand-secondary bg-brand-secondary/10 px-3 py-1.5 rounded-full uppercase tracking-widest border border-brand-secondary/20">
                        {badge}
                    </span>
                )}
            </div>
            <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">{title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{description}</p>
            </div>
            <button className="text-white text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
                {action} <ExternalLink size={16} className="opacity-40" />
            </button>
        </motion.div>
    );
}
