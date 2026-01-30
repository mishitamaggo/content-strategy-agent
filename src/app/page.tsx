"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Shell } from "@/components/layout/Shell";
import { Sidebar, View } from "@/components/layout/Sidebar";
import { Overview } from "@/components/views/Overview";
import { Semantics } from "@/components/views/Semantics";
import { Sitemap } from "@/components/views/Sitemap";
import { Roadmap } from "@/components/views/Roadmap";
import { Briefs } from "@/components/views/Briefs";
import { Documentation } from "@/components/views/Documentation";
import { Settings } from "@/components/views/Settings";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Auth } from "@/components/auth/Auth";

export default function Home() {
  const [activeView, setActiveView] = useState<View>("overview");
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }: any) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
    </div>
  );

  if (!session) return <Auth onAuthSuccess={() => { }} />;

  const renderView = () => {
    switch (activeView) {
      case "overview": return <Overview onViewChange={setActiveView} />;
      case "keywords": return <Semantics />;
      case "sitemap": return <Sitemap />;
      case "roadmap": return <Roadmap />;
      case "briefs": return <Briefs />;
      case "documentation": return <Documentation />;
      case "settings": return <Settings userEmail={session?.user?.email} />;
      default: return <Overview onViewChange={setActiveView} />;
    }
  };

  return (
    <Shell
      sidebar={
        <Sidebar
          activeView={activeView}
          onViewChange={setActiveView}
          userEmail={session?.user?.email}
        />
      }
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="h-full"
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </Shell>
  );
};
