"use client";

import { useTranslations } from "next-intl";

import { PHONE_NUMBER } from "@/constants/links";
import { GA_EVENT, trackEvent, type ContactPlacement } from "@/lib/gtag";

const CallButton = ({ placement }: { placement: ContactPlacement }) => {
  const t = useTranslations("button");

  return (
    <a
      className="w-full block sm:hidden bg-accent/70 text-white text-center py-2 rounded-2xl text-[16px] uppercase font-bold"
      href={`tel:${PHONE_NUMBER}`}
      onClick={() => trackEvent(GA_EVENT.call, { placement })}
    >
      {t("call")}
    </a>
  );
};

export default CallButton;
