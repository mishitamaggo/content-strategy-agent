"use client";

import { ReactNode } from "react";

interface ShellProps {
    children: ReactNode;
    sidebar: ReactNode;
}

export function Shell({ children, sidebar }: ShellProps) {
    return (
        <div className="flex h-screen bg-brand-bg overflow-hidden">
            {sidebar}
            <main className="flex-1 relative flex flex-col min-w-0 overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-primary/30 rounded-full blur-[150px]" />
                    <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-secondary/30 rounded-full blur-[150px]" />
                </div>

                <div className="relative z-10 flex-1 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
