"use client";

import { useState } from "react";
import { Check } from "lucide-react";

type Item = {
  name: string;
  sku: string;
  onHand: number;
  min: number;
};

type Site = {
  id: string;
  name: string;
  warehouse: string;
  requests: number;
  items: Item[];
};

const sites: Site[] = [
  {
    id: "ogun",
    name: "Ogun",
    warehouse: "WH-A",
    requests: 6,
    items: [
      { name: "Cut-resistant gloves", sku: "GLV-CR-09", onHand: 1840, min: 2200 },
      { name: "Safety helmets", sku: "HMT-SF-01", onHand: 962, min: 600 },
      { name: "Hi-vis vests", sku: "VSV-HV-02", onHand: 4310, min: 1500 },
      { name: "P3 respirators", sku: "RSP-P3-04", onHand: 96, min: 240 },
      { name: "Safety boots", sku: "BTS-ST-07", onHand: 764, min: 500 },
    ],
  },
  {
    id: "lagos",
    name: "Lagos",
    warehouse: "WH-B",
    requests: 9,
    items: [
      { name: "Cut-resistant gloves", sku: "GLV-CR-09", onHand: 2120, min: 1400 },
      { name: "Safety helmets", sku: "HMT-SF-01", onHand: 731, min: 500 },
      { name: "Hi-vis vests", sku: "VSV-HV-02", onHand: 890, min: 1200 },
      { name: "P3 respirators", sku: "RSP-P3-04", onHand: 412, min: 240 },
      { name: "Safety boots", sku: "BTS-ST-07", onHand: 388, min: 320 },
    ],
  },
  {
    id: "abuja",
    name: "Abuja",
    warehouse: "WH-C",
    requests: 3,
    items: [
      { name: "Cut-resistant gloves", sku: "GLV-CR-09", onHand: 1560, min: 900 },
      { name: "Safety helmets", sku: "HMT-SF-01", onHand: 604, min: 400 },
      { name: "Hi-vis vests", sku: "VSV-HV-02", onHand: 1280, min: 800 },
      { name: "P3 respirators", sku: "RSP-P3-04", onHand: 310, min: 160 },
      { name: "Safety boots", sku: "BTS-ST-07", onHand: 512, min: 280 },
    ],
  },
];

function statusOf(item: Item) {
  if (item.onHand <= item.min * 0.5) return "Critical";
  if (item.onHand < item.min) return "Low";
  return "Healthy";
}

const statusClass: Record<string, string> = {
  Healthy: "border-ink/25 bg-surface text-ink-soft",
  Low: "border-ink bg-highlight-soft text-ink",
  Critical: "border-ink bg-highlight text-ink",
};

const number = (value: number) => value.toLocaleString("en-US");

export function InventoryPreview() {
  const [siteId, setSiteId] = useState(sites[0].id);
  const [approved, setApproved] = useState<Record<string, boolean>>({});

  const site = sites.find((entry) => entry.id === siteId) ?? sites[0];
  const onHand = site.items.reduce((total, item) => total + item.onHand, 0);
  const belowMinimum = site.items.filter((item) => statusOf(item) !== "Healthy").length;
  const alert = [...site.items].sort((a, b) => a.onHand / a.min - b.onHand / b.min)[0];
  const hasAlert = alert.onHand < alert.min;
  const reorder = Math.max(0, alert.min - alert.onHand);
  const isApproved = approved[site.id] === true;

  return (
    <div className="overflow-hidden rounded-[10px] border-2 border-ink bg-surface shadow-[6px_6px_0_var(--ink)]">
      <div className="stripes flex items-center justify-between gap-3 border-b-2 border-ink bg-bg-subtle px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-2.5">
          <span className="size-2.5 rounded-[1px] border-2 border-ink bg-highlight" aria-hidden="true" />
          <span className="label-mono text-ink">Gadiii / inventory</span>
        </div>
        <span className="label-mono text-ink-soft">Synthetic data</span>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b-2 border-ink px-3 py-2.5 sm:px-4">
        {sites.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setSiteId(entry.id)}
            aria-pressed={entry.id === site.id}
            className={`min-h-11 rounded-[4px] border-2 px-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              entry.id === site.id
                ? "border-ink bg-ink text-surface"
                : "border-ink/25 bg-surface text-ink-soft hover:border-ink"
            }`}
          >
            {entry.name}
          </button>
        ))}
        <span className="label-mono ml-auto hidden text-ink-soft sm:block">
          {site.warehouse} · {site.name}
        </span>
      </div>

      <div className="grid lg:grid-cols-[1fr_310px]">
        <div className="border-b-2 border-ink lg:border-b-0 lg:border-r-2">
          <div className="grid grid-cols-3 gap-px border-b-2 border-ink bg-ink/15">
            {[
              ["On hand", number(onHand)],
              ["Below min", number(belowMinimum)],
              ["Requests", number(site.requests)],
            ].map(([label, value]) => (
              <div key={label} className="bg-surface px-3 py-3">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {label}
                </p>
                <p className="mt-1 font-display text-[1.45rem] font-bold leading-none tracking-[-0.02em] tabular-nums text-ink sm:text-[1.7rem]">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/20">
                <th className="px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-muted sm:px-4">
                  Item
                </th>
                <th className="px-2 py-2 text-right font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-muted">
                  On hand
                </th>
                <th className="hidden px-2 py-2 text-right font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-muted sm:table-cell">
                  Min
                </th>
                <th className="px-3 py-2 text-right font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-muted sm:px-4">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {site.items.map((item) => {
                const status = statusOf(item);
                return (
                  <tr key={item.sku} className="border-b border-ink/10 last:border-b-0">
                    <td className="px-3 py-2.5 sm:px-4">
                      <span className="block text-[13px] font-semibold leading-tight text-ink">
                        {item.name}
                      </span>
                      <span className="mt-0.5 hidden font-mono text-[9px] uppercase tracking-[0.08em] text-muted sm:block">
                        {item.sku}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right font-mono text-xs font-semibold tabular-nums text-ink">
                      {number(item.onHand)}
                    </td>
                    <td className="hidden whitespace-nowrap px-2 py-2.5 text-right font-mono text-xs tabular-nums text-muted sm:table-cell">
                      {number(item.min)}
                    </td>
                    <td className="px-3 py-2.5 text-right sm:px-4">
                      <span
                        className={`inline-flex rounded-[3px] border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] ${statusClass[status]}`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="bg-surface-muted p-3 sm:p-4">
          <div className="rounded-[6px] border-2 border-ink bg-highlight-soft p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="label-mono text-ink">Reorder alert</p>
              <span className="rounded-[3px] border border-ink bg-surface px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">
                {hasAlert ? (isApproved ? "Approved" : "Open") : "Clear"}
              </span>
            </div>

            {hasAlert ? (
              <>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  <span className="font-bold text-ink">{alert.name}</span> at {site.name}{" "}
                  {site.warehouse} are below the minimum. Reorder {number(reorder)} units to restore
                  cover.
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/25 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/70">
                    Draft PO-1042
                  </span>
                  {isApproved ? (
                    <span className="inline-flex h-11 items-center gap-1.5 rounded-[4px] border-2 border-ink bg-ink px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-highlight">
                      <Check size={12} strokeWidth={3} aria-hidden="true" /> Approved
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setApproved((current) => ({ ...current, [site.id]: true }))}
                      className="inline-flex h-11 items-center rounded-[4px] border-2 border-ink bg-highlight px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink shadow-[2px_2px_0_var(--ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      Approve
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="mt-3 flex items-start gap-2">
                <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0 text-ink" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-ink-soft">
                  All items are above the minimum at this site.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
