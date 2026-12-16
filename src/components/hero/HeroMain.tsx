import { useTranslations } from "next-intl";
import { Phone } from "lucide-react";

import BaseContainer from "../common/BaseContainer";
import CallButton from "../common/CallButton";
import PhoneLink from "../common/PhoneLink";
import LinkToTelegramButton from "../common/LinkToTelegramButton";

const HeroMain = () => {
  const t = useTranslations("hero");

  return (
    <BaseContainer>
      <div className="text-primary flex flex-col items-center text-center h-full py-10 sm:py-14 md:py-16 lg:py-20 justify-none gap-40 sm:gap-none sm:justify-between">
        <div>
          <h1 className="text-white font-extrabold text-[24px] sm:text-[28px] md:text-[32px] lg:text-[34px] mb-4">
            {t("title")}
          </h1>
          <p className="text-white/80 font-medium text-[16px] sm:max-w-210 text-center sm:text-[18px] md:text-[20px] lg:text-[22px]">
            {t("subtitle")}
          </p>
        </div>

        <div className="hidden sm:flex flex-col items-center sm:gap-8 lg:gap-10 text-white">
          <p className="flex items-center gap-2 text-accent">
            <Phone className="size-8" />
            <PhoneLink className="text-[16px] md:text-[18px] lg:text-[20px] font-bold" placement="hero" />
          </p>
          <LinkToTelegramButton placement="hero" />
        </div>

        <CallButton placement="hero" />
      </div>
    </BaseContainer>
  );
};

export default HeroMain;
