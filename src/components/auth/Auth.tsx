"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import { LogIn, UserPlus, Mail, Lock, Sparkles } from "lucide-react";

export function Auth({ onAuthSuccess }: { onAuthSuccess: () => void }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) throw error;
            } else {
                const { data, error } = await supabase.auth.signUp({ email, password });
                if (error) throw error;

                if (data.session) {
                    onAuthSuccess();
                } else if (data.user) {
                    setIsLogin(true);
                }
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-brand-bg relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-primary/10 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-secondary/10 blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass w-full max-w-md p-10 rounded-[2.5rem] border-white/5 relative z-10 shadow-2xl"
            >
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-gradient-premium rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-lg shadow-brand-primary/20">
                        <Sparkles className="text-white" size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        {isLogin ? "Welcome Back" : "Create Account"}
                    </h1>
                    <p className="text-brand-muted text-sm font-medium opacity-60">
                        {isLogin ? "Log in to your strategy dashboard" : "Start building your AI content engine"}
                    </p>
                </div>

                <form onSubmit={handleAuth} className="space-y-6 text-left">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-brand-muted uppercase tracking-widest pl-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted/40 group-focus-within:text-brand-primary transition-colors" size={20} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all placeholder-brand-muted/20"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-brand-muted uppercase tracking-widest pl-1">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted/40 group-focus-within:text-brand-primary transition-colors" size={20} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all placeholder-brand-muted/20"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-rose-400 text-xs font-bold text-center bg-rose-400/10 py-3 rounded-xl border border-rose-400/20">
                            {error}
                        </p>
                    )}

                    {error && (
                        <p className="text-rose-400 text-xs font-bold text-center bg-rose-400/10 py-3 rounded-xl border border-rose-400/20">
                            {error}
                        </p>
                    )}

                    {!isLogin && !loading && !error && (
                        <p className="text-brand-primary text-xs font-bold text-center bg-brand-primary/10 py-3 rounded-xl border border-brand-primary/20">
                            Check email to confirm or <button type="button" onClick={() => setIsLogin(true)} className="underline">sign in</button>
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-premium text-white font-bold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                        {loading ? "Processing..." : isLogin ? "Sign In" : "Get Started"}
                        {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-brand-muted text-sm font-bold hover:text-white transition-colors"
                    >
                        {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
