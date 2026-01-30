"use client";

import { motion } from "framer-motion";
import { CreditCard, Check, ArrowUpRight, History } from "lucide-react";

export function Billing() {
    return (
        <div className="p-10 space-y-12 max-w-4xl mx-auto pb-24">
            <header className="space-y-4">
                <h1 className="text-4xl font-black text-white">Subscription & <span className="text-brand-primary">Billing</span></h1>
                <p className="text-brand-muted">Manage your subscription plan and billing information.</p>
            </header>

            {/* Plans */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <PlanCard name="Starter" price="$0" features={["5 Strategies/mo", "Basic Semantics", "Local Export"]} />
                <PlanCard name="Pro" price="$49" features={["Unlimited Strategies", "Full Entity Extraction", "Cloud Sync"]} active />
                <PlanCard name="Enterprise" price="Custom" features={["White-label Reports", "API Access", "Dedicated Agent"]} />
            </div>

            {/* History */}
            <section className="glass rounded-3xl p-8 border-white/5 space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                    <History size={20} className="text-brand-primary" />
                    Billing History
                </h3>
                <div className="divide-y divide-white/5">
                    <InvoiceItem date="Jan 20, 2026" amount="$49.00" status="Paid" />
                    <InvoiceItem date="Dec 20, 2025" amount="$49.00" status="Paid" />
                </div>
            </section>
        </div>
    );
}

function PlanCard({ name, price, features, active }: any) {
    return (
        <div className={`glass p-8 rounded-[2rem] border-white/5 flex flex-col gap-6 ${active ? 'ring-2 ring-brand-primary border-transparent' : ''}`}>
            <div>
                <h4 className="text-lg font-bold text-white">{name}</h4>
                <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-3xl font-black text-white">{price}</span>
                    <span className="text-brand-muted text-sm">/mo</span>
                </div>
            </div>
            <ul className="space-y-3 flex-1">
                {features.map((f: string, i: number) => (
                    <li key={i} className="flex items-center gap-3 text-xs font-medium text-brand-muted">
                        <Check size={14} className="text-brand-primary" />
                        {f}
                    </li>
                ))}
            </ul>
            <button className={`w-full py-4 rounded-2xl font-bold transition-all ${active ? 'bg-brand-primary text-white' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                {active ? 'Current Plan' : 'Upgrade'}
            </button>
        </div>
    );
}

function InvoiceItem({ date, amount, status }: any) {
    return (
        <div className="py-4 flex items-center justify-between text-sm">
            <div className="space-y-1">
                <p className="text-white font-bold">{date}</p>
                <p className="text-brand-muted text-xs">Subscription - Pro Plan</p>
            </div>
            <div className="text-right space-y-1">
                <p className="text-white font-bold">{amount}</p>
                <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">{status}</span>
            </div>
        </div>
    );
}
