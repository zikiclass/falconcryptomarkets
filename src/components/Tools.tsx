"use client";
import { useState } from "react";
import { site } from "@/lib/site";

export default function Tools() {
  const [lev, setLev] = useState(5);
  const [margin, setMargin] = useState(1000);
  const exposure = lev * margin;
  const move = 1 / lev; // % move against you that wipes out margin
  const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <section id="tools" className="border-y border-line bg-panel/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">See your exposure before you trade</h2>
          <p className="mt-5 max-w-md text-mute">
            Leverage multiplies gains and losses. Move the sliders to see how much market exposure your margin controls and how small a move against you can be.
          </p>
        </div>
        <div className="rounded-lg border border-line bg-ink p-6">
          <label className="block text-sm" htmlFor="margin">Margin: <span className="tabular font-medium">{usd(margin)}</span></label>
          <input id="margin" type="range" min={100} max={10000} step={100} value={margin} onChange={(e) => setMargin(+e.target.value)} className="mt-2 w-full accent-[#E3B04B]" />
          <label className="mt-6 block text-sm" htmlFor="lev">Leverage: <span className="tabular font-medium">{lev}x</span></label>
          <input id="lev" type="range" min={1} max={site.maxLeverage} value={lev} onChange={(e) => setLev(+e.target.value)} className="mt-2 w-full accent-[#E3B04B]" />
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-line">
            <div className="bg-ink p-4">
              <dt className="text-xs text-mute">Market exposure</dt>
              <dd className="tabular mt-1 text-xl font-medium">{usd(exposure)}</dd>
            </div>
            <div className="bg-ink p-4">
              <dt className="text-xs text-mute">Move that wipes out margin</dt>
              <dd className="tabular mt-1 text-xl font-medium text-down">{(move * 100).toFixed(1)}%</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
