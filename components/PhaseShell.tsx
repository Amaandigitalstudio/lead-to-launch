"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft } from "lucide-react";

export function PhaseShell({
  title,
  subtitle,
  children,
  onPrev,
  onNext,
  nextLabel = "Next phase",
  nextDisabled = false,
  prevDisabled = false,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  onPrev?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  prevDisabled?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className="max-w-[1180px] mx-auto px-4 sm:px-6 pb-28"
    >
      <header className="mb-7 sm:mb-9">
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2">
          Lead → Launch
        </div>
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-3">
          <div>
            <h1 className="phase-content-title font-display text-[2.35rem] sm:text-5xl text-foreground leading-[1.02]">
              {title.replace(/^Phase \d+ — /, "")}
            </h1>
            <p className="text-muted-foreground mt-3 text-sm sm:text-[15px] max-w-2xl leading-6">
              {subtitle}
            </p>
          </div>
          <div className="hidden xl:block text-right text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Simple workflow
            <div className="text-foreground mt-1 font-medium">Find → Fix → Pitch</div>
          </div>
        </div>
      </header>

      <div>{children}</div>

      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-border bg-background/92 backdrop-blur">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <Button
            variant="outline"
            onClick={onPrev}
            disabled={prevDisabled || !onPrev}
            aria-label="Go to previous phase"
            className="h-10 px-4 bg-white/75"
          >
            <ChevronLeft className="h-4 w-4 mr-1.5" />
            Back
          </Button>
          <Button
            onClick={onNext}
            disabled={nextDisabled || !onNext}
            aria-label={nextLabel}
            className="h-10 px-5"
          >
            {nextLabel}
            <ChevronRight className="h-4 w-4 ml-1.5" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
