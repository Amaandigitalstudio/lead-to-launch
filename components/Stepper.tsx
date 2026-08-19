"use client";

import { motion } from "framer-motion";
import { Check, Search, FileSearch, Trophy, Sparkles, Send, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "Scrape", description: "Find prospects", icon: Search },
  { id: 2, label: "Audit", description: "Find gaps", icon: FileSearch },
  { id: 3, label: "Rank", description: "Pick the best", icon: Trophy },
  { id: 4, label: "Build", description: "Create the offer", icon: Sparkles },
  { id: 5, label: "Outreach", description: "Start the conversation", icon: Send },
];

export function Stepper({
  current,
  completed,
  onJump,
  locked = new Set<number>(),
}: {
  current: number;
  completed: Set<number>;
  onJump: (n: number) => void;
  locked?: Set<number>;
}) {
  return (
    <nav className="w-full" aria-label="Lead to Launch pipeline">
      <div className="hidden lg:block">
        <div className="px-4 pt-7 pb-5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-3">
            Pipeline
          </div>
          <div className="space-y-1.5">
            {STEPS.map((step) => {
              const done = completed.has(step.id);
              const active = current === step.id;
              const isLocked = locked.has(step.id);
              const Icon = isLocked ? Lock : step.icon;
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => onJump(step.id)}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    active
                      ? "bg-white shadow-sm ring-1 ring-border text-foreground"
                      : isLocked
                        ? "opacity-45 cursor-not-allowed"
                        : "hover:bg-white/70 text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className={cn(
                    "h-8 w-8 shrink-0 rounded-lg flex items-center justify-center border",
                    active ? "bg-primary text-primary-foreground border-primary" :
                    done ? "bg-accent text-accent-foreground border-accent" :
                    "bg-background text-muted-foreground border-border"
                  )}>
                    {done && !active ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block text-sm font-medium", active && "font-semibold")}>{step.label}</span>
                    <span className="block text-[11px] text-muted-foreground truncate">{step.description}</span>
                  </span>
                  <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                    {String(step.id).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:hidden border-t border-border bg-background/90 backdrop-blur">
        <div className="flex overflow-x-auto px-3 py-2 gap-1.5">
          {STEPS.map((step) => {
            const done = completed.has(step.id);
            const active = current === step.id;
            const isLocked = locked.has(step.id);
            const Icon = isLocked ? Lock : step.icon;
            return (
              <button
                key={step.id}
                type="button"
                disabled={isLocked}
                onClick={() => onJump(step.id)}
                className={cn(
                  "shrink-0 flex items-center gap-2 rounded-full px-3 py-2 text-xs border transition-colors",
                  active ? "bg-primary text-primary-foreground border-primary" :
                  done ? "bg-accent/60 text-accent-foreground border-accent" :
                  "bg-white/70 text-muted-foreground border-border",
                  isLocked && "opacity-40"
                )}
              >
                {done && !active ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                <span>{String(step.id).padStart(2, "0")} · {step.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
