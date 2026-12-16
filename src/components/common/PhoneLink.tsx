"use client";

import { PHONE_NUMBER, PHONE_NUMBER_DISPLAY } from "@/constants/links";
import { GA_EVENT, trackEvent, type ContactPlacement } from "@/lib/gtag";

const PhoneLink = ({
  className,
  placement,
}: {
  className?: string;
  placement: ContactPlacement;
}) => {
  return (
    <a
      className={className}
      href={`tel:${PHONE_NUMBER}`}
      onClick={() => trackEvent(GA_EVENT.call, { placement })}
    >
      {PHONE_NUMBER_DISPLAY}
    </a>
  );
};

export default PhoneLink;
