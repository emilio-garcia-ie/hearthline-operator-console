import type { ReactNode } from "react";

/** Local equivalents of the former @tremor/react primitives (Card, Title,
 * Text, Metric), mirroring the Tremor v3 markup semantics these screens
 * were built on: paragraph-based typography inside bordered white cards. */

export function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">{children}</div>;
}

export function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-xl font-semibold text-stone-800 ${className}`}>{children}</p>;
}

export function Text({ children }: { children: ReactNode }) {
  return <p className="text-sm text-stone-500">{children}</p>;
}

export function Metric({ children }: { children: ReactNode }) {
  return <p className="mt-1 text-3xl font-bold text-stone-800">{children}</p>;
}
