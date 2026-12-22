"use client";

import { useId } from "react";
import { ACCOUNTS, usd } from "@/data/site";

type Props = {
  value: number;
  onChange: (index: number) => void;
  labelledBy: string;
};

export default function SizeRail({ value, onChange, labelledBy }: Props) {
  const name = useId();

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      className="rail relative grid grid-cols-4 lg:grid-cols-8"
      style={{ "--i": value, "--c": value % 4, "--r": Math.floor(value / 4) }}
    >
      <span
        aria-hidden="true"
        className="rail-thumb rounded-2xl bg-yellow shadow-[0_10px_30px_-10px_rgb(252_204_40/0.7)]"
      />
      {ACCOUNTS.map((account, i) => (
        <label key={account.size} className="group relative z-10 cursor-pointer">
          <input
            type="radio"
            name={name}
            value={account.size}
            checked={i === value}
            onChange={() => onChange(i)}
            className="peer sr-only"
          />
          <span className="flex h-12 items-center justify-center rounded-2xl font-mono text-sm font-semibold text-lilac-200 ring-1 ring-inset ring-white/12 transition-colors duration-300 group-hover:text-white peer-checked:text-ink peer-checked:ring-transparent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-yellow sm:text-[15px]">
            {usd(account.size)}
          </span>
        </label>
      ))}
    </div>
  );
}
