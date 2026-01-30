"use client";

import { Shield, Key, Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";

export function Security() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="p-10 space-y-12 max-w-4xl mx-auto pb-24">
            <header className="space-y-4">
                <h1 className="text-4xl font-black text-white">Security <span className="text-brand-secondary">Settings</span></h1>
                <p className="text-brand-muted">Protect your account and manage access credentials.</p>
            </header>

            {/* Password Change */}
            <section className="glass rounded-3xl p-10 border-white/5 space-y-8">
                <div className="flex items-center gap-4 text-brand-secondary">
                    <Lock size={24} />
                    <h3 className="text-xl font-bold text-white">Change Password</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-brand-muted uppercase tracking-widest">New Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 px-6 text-white focus:ring-2 focus:ring-brand-secondary/50 outline-none"
                                placeholder="••••••••"
                            />
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-muted hover:text-white"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                </div>
                <button className="bg-brand-secondary py-4 px-8 rounded-2xl text-white font-bold hover:scale-105 transition-all shadow-xl shadow-brand-secondary/20">
                    Update Password
                </button>
            </section>

            {/* API Keys */}
            <section className="glass rounded-3xl p-10 border-white/5 space-y-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-emerald-400">
                        <Key size={24} />
                        <h3 className="text-xl font-bold text-white">API Keys</h3>
                    </div>
                    <button className="text-brand-secondary text-sm font-bold border border-brand-secondary/20 px-4 py-2 rounded-xl hover:bg-brand-secondary/5 transition-all">
                        + New Key
                    </button>
                </div>
                <div className="bg-brand-bg/50 border border-white/5 rounded-2xl p-6 flex items-center justify-between">
                    <div className="space-y-1">
                        <p className="text-white font-mono text-sm tracking-widest">pk_live_•••••••••4x7e</p>
                        <p className="text-brand-muted text-xs font-bold uppercase tracking-tighter opacity-40">Created Jan 15, 2026</p>
                    </div>
                    <button className="text-brand-muted text-xs font-bold hover:text-white underline">Revoke</button>
                </div>
            </section>
        </div>
    );
}
