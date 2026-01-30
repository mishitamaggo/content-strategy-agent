"use client";

import { Bell, Mail, Smartphone, Zap } from "lucide-react";

export function Notifications() {
    return (
        <div className="p-10 space-y-12 max-w-4xl mx-auto pb-24">
            <header className="space-y-4">
                <h1 className="text-4xl font-black text-white">Notification <span className="text-brand-primary">Alerts</span></h1>
                <p className="text-brand-muted">Stay updated on your AI agent activity and strategy reports.</p>
            </header>

            <section className="glass rounded-3xl p-8 border-white/5 divide-y divide-white/5">
                <NotificationToggle
                    icon={Zap}
                    title="Agent Activity"
                    sub="Receive alerts when a strategy analysis is completed."
                    defaultChecked
                />
                <NotificationToggle
                    icon={Mail}
                    title="Weekly Summary"
                    sub="A curated report of your content gaps and semantic growth."
                    defaultChecked
                />
                <NotificationToggle
                    icon={Smartphone}
                    title="Push Notifications"
                    sub="Real-time mobile updates for critical workspace events."
                />
                <NotificationToggle
                    icon={Bell}
                    title="System Updates"
                    sub="Stay informed about new AI models and workspace features."
                    defaultChecked
                />
            </section>
        </div>
    );
}

function NotificationToggle({ icon: Icon, title, sub, defaultChecked }: any) {
    return (
        <div className="py-8 flex items-center justify-between gap-8 first:pt-0 last:pb-0">
            <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-brand-primary">
                    <Icon size={24} />
                </div>
                <div className="space-y-1">
                    <p className="text-white font-bold">{title}</p>
                    <p className="text-brand-muted text-sm">{sub}</p>
                </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
                <div className="w-14 h-7 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-brand-muted after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-primary peer-checked:after:bg-white" />
            </label>
        </div>
    );
}
