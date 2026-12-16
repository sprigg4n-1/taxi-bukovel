"use client";

import type { SyntheticEvent } from "react";

import { GA_EVENT, trackEvent } from "@/lib/gtag";

interface Props {
  id: string;
  question: string;
  answer: string;
}

const FaqItem = ({ id, question, answer }: Props) => {
  // Track opens only (not closes) to see which questions people care about.
  const handleToggle = (e: SyntheticEvent<HTMLDetailsElement>) => {
    if (e.currentTarget.open) {
      trackEvent(GA_EVENT.faqOpen, { question: id });
    }
  };

  return (
    <details
      className="group rounded-2xl border border-border bg-card p-4"
      onToggle={handleToggle}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <h3 className="text-[14px] sm:text-[16px] lg:text-[20px] font-bold text-primary">
          {question}
        </h3>
        <span className="text-accent transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <p className="mt-3 text-[12px] sm:text-[14px] lg:text-[16px] text-muted-foreground">
        {answer}
      </p>
    </details>
  );
};

export default FaqItem;
