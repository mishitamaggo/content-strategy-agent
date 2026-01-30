"use client";

import { Share2, Network, Search, Globe, Link2 } from "lucide-react";

export function Integrations() {
    return (
        <div className="p-10 space-y-12 max-w-5xl mx-auto pb-24">
            <header className="space-y-4">
                <h1 className="text-4xl font-black text-white">App <span className="text-emerald-400">Integrations</span></h1>
                <p className="text-brand-muted">Connect your workspace to the tools you use every day.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <IntegrationCard
                    name="WordPress"
                    desc="Directly publish generated content briefs as drafts."
                    icon={Globe}
                    color="text-brand-primary"
                    status="Connected"
                />
                <IntegrationCard
                    name="Search Console"
                    desc="Import real-time performance data for analysis."
                    icon={Search}
                    color="text-emerald-400"
                    status="Missing Link"
                    action="Connect"
                />
                <IntegrationCard
                    name="Ghost CMS"
                    desc="Sync your roadmap and strategy directly to your blog."
                    icon={Link2}
                    color="text-white"
                    status="Unsupported"
                    disabled
                />
                <IntegrationCard
                    name="Discord"
                    desc="Send strategy updates to your team channel."
                    icon={Share2}
                    color="text-brand-secondary"
                    action="Configure"
                />
            </div>
        </div>
    );
}

function IntegrationCard({ name, desc, icon: Icon, color, status, action, disabled }: any) {
    return (
        <div className={`glass p-8 rounded-[2.5rem] border-white/5 space-y-6 group transition-all ${disabled ? 'opacity-40 grayscale' : 'hover:border-white/10'}`}>
            <div className="flex items-start justify-between">
                <div className={`w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center ${color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={32} />
                </div>
                {status && (
                    <span className="text-[10px] font-black px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-brand-muted uppercase tracking-widest">
                        {status}
                    </span>
                )}
            </div>
            <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">{name}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{desc}</p>
            </div>
            <button className={`w-full py-4 rounded-2xl font-bold transition-all ${disabled ? 'cursor-not-allowed bg-white/5 text-white/20' : 'bg-white/5 text-white hover:bg-white/10 active:scale-95'}`}>
                {action || "Settings"}
            </button>
        </div>
    );
}
