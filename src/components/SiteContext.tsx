"use client";

/**
 * Site-wide state — the React equivalent of the source script's global
 * `state` object and `lastBuild`. In the source, setBranch() re-rendered the
 * hero, price cards, date lock, slot finder, builders and final summary;
 * here every component reads the same context, so a branch switch updates
 * the whole page the same way. dlBranch in the source was always kept equal
 * to branch by setBranch(), so there is a single `branch` here.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { BRANCHES, type Branch, type BranchName } from "@/data/branches";
import type { EventKey } from "@/data/booking";
import { defaultDlDate } from "@/lib/booking";

export interface BuildSummary {
  total: number;
  mins: number;
  names: string[];
}

interface SiteState {
  branchName: BranchName;
  branch: Branch;
  setBranch: (b: BranchName) => void;
  dlEvent: EventKey;
  setDlEvent: (e: EventKey) => void;
  dlDate: string;
  setDlDate: (v: string) => void;
  dlSlot: string;
  setDlSlot: (v: string) => void;
  lastBuild: BuildSummary;
  setLastBuild: (b: BuildSummary) => void;
}

const Ctx = createContext<SiteState | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [branchName, setBranchName] = useState<BranchName>("Peshawar");
  const [dlEvent, setDlEvent] = useState<EventKey>("Baraat");
  // Source default: today + 21 days, set on load (dlDate.value = isoOf(def)).
  // Set in an effect so prerendering never reads the current time.
  const [dlDate, setDlDate] = useState<string>("");
  useEffect(() => {
    // One-time mount initialisation from the clock — deliberately not a
    // render-time read, because Next prerendering forbids current-time reads.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDlDate((prev) => prev || defaultDlDate());
  }, []);
  const [dlSlot, setDlSlot] = useState<string>("11:00 am");
  const [lastBuild, setLastBuildState] = useState<BuildSummary>({ total: 0, mins: 0, names: [] });

  const setBranch = useCallback((b: BranchName) => setBranchName(b), []);
  const setLastBuild = useCallback((b: BuildSummary) => {
    setLastBuildState((prev) =>
      prev.total === b.total && prev.mins === b.mins && prev.names.join(",") === b.names.join(",") ? prev : b,
    );
  }, []);

  const value = useMemo<SiteState>(
    () => ({
      branchName,
      branch: BRANCHES[branchName],
      setBranch,
      dlEvent,
      setDlEvent,
      dlDate,
      setDlDate,
      dlSlot,
      setDlSlot,
      lastBuild,
      setLastBuild,
    }),
    [branchName, setBranch, dlEvent, dlDate, dlSlot, lastBuild, setLastBuild],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite(): SiteState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}
