"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Bell,
  CircleHelp,
  Menu,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";
import { Stepper } from "@/components/Stepper";
import { Phase1Scrape } from "@/components/Phase1Scrape";
import { Phase2Audit } from "@/components/Phase2Audit";
import { Phase3Rank } from "@/components/Phase3Rank";
import { Phase4Build } from "@/components/Phase4Build";
import { Phase5Outreach } from "@/components/Phase5Outreach";
import type { Lead, AuditResult, RankedLead } from "@/lib/types";

export default function Page() {
  const [phase, setPhase] = useState(1);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [audits, setAudits] = useState<Record<string, AuditResult>>({});
  const [ranked, setRanked] = useState<RankedLead[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [claudeOk, setClaudeOk] = useState<boolean | null>(null);
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    fetch("/api/claude-status")
      .then((r) => r.json())
      .then((d) => setClaudeOk(!!d.installed))
      .catch(() => setClaudeOk(false));
  }, []);

  const completed = useMemo(() => {
    const s = new Set<number>();
    if (leads.length > 0) s.add(1);
    if (Object.keys(audits).length > 0) s.add(2);
    if (ranked.length > 0) s.add(3);
    if (selectedId) s.add(4);
    return s;
  }, [leads, audits, ranked, selectedId]);

  const locked = useMemo(() => {
    const s = new Set<number>();
    if (!leads.length) s.add(2);
    if (!Object.keys(audits).length) s.add(3);
    if (!selectedId) {
      s.add(4);
      s.add(5);
    }
    return s;
  }, [leads, audits, selectedId]);

  const selectedRanked = useMemo(
    () => ranked.find((r) => r.id === selectedId) ?? null,
    [ranked, selectedId],
  );

  function jump(next: number) {
    if (!locked.has(next)) {
      setPhase(next);
      setMobileNav(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm"
      >
        Skip to content
      </a>

      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-[260px] pipeline-rail border-r border-border flex-col">
        <div className="px-5 pt-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
              <Rocket className="h-4.5 w-4.5" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <div className="font-semibold tracking-tight text-[15px]">Lead → Launch</div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-0.5">Sales workspace</div>
            </div>
          </div>
        </div>

        <Stepper current={phase} completed={completed} locked={locked} onJump={jump} />

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-border bg-white/65 p-3.5">
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${claudeOk === null ? "bg-muted-foreground/40" : claudeOk ? "bg-emerald-500" : "bg-destructive"}`} />
              <span className="text-xs font-medium">
                {claudeOk === null ? "Checking Claude" : claudeOk ? "Claude connected" : "Claude unavailable"}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
              Your pipeline stays focused on one prospect at a time.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-4 px-1">
            <CircleHelp className="h-3.5 w-3.5" />
            <span>Find · Fix · Pitch</span>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
          <div className="h-[68px] px-4 sm:px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="lg:hidden h-10 w-10 rounded-xl border border-border bg-white/75 flex items-center justify-center"
                onClick={() => setMobileNav((v) => !v)}
                aria-label="Open navigation"
                aria-expanded={mobileNav}
              >
                {mobileNav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              <div className="lg:hidden h-9 w-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                <Rocket className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight">
                  {String(phase).padStart(2, "0")} · {["Scrape", "Audit", "Rank", "Build", "Outreach"][phase - 1]}
                </div>
                <div className="text-[11px] text-muted-foreground hidden sm:block">
                  Lead → Launch workspace
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-border bg-white/65 px-3 py-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${claudeOk === null ? "bg-muted-foreground/40" : claudeOk ? "bg-emerald-500" : "bg-destructive"}`} />
                <span className="text-[11px] text-muted-foreground">
                  {claudeOk === null ? "Checking" : claudeOk ? "Claude ready" : "Claude offline"}
                </span>
              </div>
              <button type="button" className="hidden sm:flex h-9 w-9 rounded-xl border border-border bg-white/65 items-center justify-center" aria-label="Notifications">
                <Bell className="h-4 w-4 text-muted-foreground" />
              </button>
              <button type="button" className="h-9 w-9 rounded-xl bg-accent/80 text-accent-foreground flex items-center justify-center" aria-label="Quick action">
                <Sparkles className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:hidden">
            <Stepper current={phase} completed={completed} locked={locked} onJump={jump} />
          </div>
        </header>

        {mobileNav && (
          <div className="lg:hidden fixed inset-x-0 top-[68px] z-20 border-b border-border bg-background/98 shadow-sm p-3">
            <div className="rounded-2xl border border-border bg-white p-2">
              <Stepper current={phase} completed={completed} locked={locked} onJump={jump} />
            </div>
          </div>
        )}

        <main id="main" className="min-h-[calc(100vh-68px)] pt-7 sm:pt-9" tabIndex={-1}>
          <AnimatePresence mode="wait">
            {phase === 1 && (
              <Phase1Scrape key="p1" leads={leads} setLeads={setLeads} onNext={() => setPhase(2)} />
            )}
            {phase === 2 && (
              <Phase2Audit
                key="p2"
                leads={leads}
                audits={audits}
                setAudits={setAudits}
                onNext={() => setPhase(3)}
                onPrev={() => setPhase(1)}
              />
            )}
            {phase === 3 && (
              <Phase3Rank
                key="p3"
                leads={leads}
                audits={audits}
                ranked={ranked}
                setRanked={setRanked}
                selectedId={selectedId}
                setSelectedId={setSelectedId}
                onNext={() => setPhase(4)}
                onPrev={() => setPhase(2)}
              />
            )}
            {phase === 4 && (
              <Phase4Build
                key="p4"
                selected={selectedRanked}
                onNext={() => setPhase(5)}
                onPrev={() => setPhase(3)}
              />
            )}
            {phase === 5 && (
              <Phase5Outreach
                key="p5"
                selected={selectedRanked}
                onPrev={() => setPhase(4)}
              />
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
