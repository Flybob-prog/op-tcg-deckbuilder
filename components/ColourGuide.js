"use client";

import Image from "next/image";
import { useState } from "react";
import { COLOUR_GUIDE } from "@/lib/colourGuide";

/**
 * Tabbed "window" on the home page: pick a colour to see a sample Leader
 * and a short description of how that colour plays. Content lives in
 * lib/colourGuide.js.
 */
export default function ColourGuide() {
  const [selected, setSelected] = useState(0);
  const entry = COLOUR_GUIDE[selected];

  function handleKeyDown(e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    const next = (selected + step + COLOUR_GUIDE.length) % COLOUR_GUIDE.length;
    setSelected(next);
    document.getElementById(`colour-tab-${next}`)?.focus();
  }

  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      <div
        role="tablist"
        aria-label="Card colours"
        onKeyDown={handleKeyDown}
        className="flex flex-wrap gap-2 border-b border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-950"
      >
        {COLOUR_GUIDE.map((c, i) => {
          const active = i === selected;
          return (
            <button
              key={c.colour}
              id={`colour-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="colour-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setSelected(i)}
              className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active
                  ? c.accent.tab
                  : "bg-white text-neutral-700 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              {!active && (
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${c.accent.dot}`} />
              )}
              {c.colour}
            </button>
          );
        })}
      </div>

      <div
        id="colour-panel"
        role="tabpanel"
        aria-labelledby={`colour-tab-${selected}`}
        className="flex flex-col gap-6 p-5 sm:flex-row sm:items-start"
      >
        <figure className="mx-auto w-48 flex-shrink-0 sm:mx-0 sm:w-56">
          <div
            className={`relative aspect-[600/838] overflow-hidden rounded-lg ring-4 ${entry.accent.ring}`}
          >
            <Image
              key={entry.leader.id}
              src={entry.leader.image}
              alt={`${entry.leader.name} Leader card (${entry.leader.id})`}
              fill
              sizes="224px"
              className="object-cover"
              unoptimized
            />
          </div>
          <figcaption className="mt-2 text-center text-xs text-neutral-500 dark:text-neutral-400">
            {entry.leader.name} · {entry.leader.id}
            {entry.leader.colours && <> · {entry.leader.colours}</>}
          </figcaption>
        </figure>

        <div className="flex flex-col gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
              {entry.colour}
            </p>
            <h3 className="text-xl font-semibold">{entry.style}</h3>
          </div>
          <p className="text-neutral-700 dark:text-neutral-300">{entry.description}</p>
          <ul className="flex flex-wrap gap-2" aria-label={`${entry.colour} key traits`}>
            {entry.traits.map((t) => (
              <li key={t} className={`rounded-full px-3 py-1 text-xs font-medium ${entry.accent.chip}`}>
                {t}
              </li>
            ))}
          </ul>
          <div className="rounded-md border border-neutral-200 bg-neutral-50 p-3 text-sm dark:border-neutral-800 dark:bg-neutral-950">
            <p className="font-medium">
              Sample Leader: {entry.leader.name}
              {entry.leader.colours && (
                <span className="font-normal text-neutral-500 dark:text-neutral-400">
                  {" "}
                  ({entry.leader.colours} Leader)
                </span>
              )}
            </p>
            <p className="text-neutral-600 dark:text-neutral-400">{entry.leader.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
