import { useTranslations } from "next-intl";

import BaseContainer from "../common/BaseContainer";
import MainTitle from "../common/MainTitle";
import { faqItems } from "@/constants/faq";
import FaqItem from "./FaqItem";

const FaqMain = () => {
  const t = useTranslations("faq");

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((id) => ({
      "@type": "Question",
      name: t(`items.${id}.q`),
      acceptedAnswer: { "@type": "Answer", text: t(`items.${id}.a`) },
    })),
  };

  return (
    <BaseContainer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="flex flex-col gap-5">
        <div className="mb-4 flex text-center items-center flex-col justify-center">
          <MainTitle title={t("title")} />
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-primary/80">
            {t("subtitle")}
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-220 flex-col gap-3">
          {faqItems.map((id) => (
            <FaqItem
              key={id}
              id={id}
              question={t(`items.${id}.q`)}
              answer={t(`items.${id}.a`)}
            />
          ))}
        </div>
      </div>
    </BaseContainer>
  );
};

export default FaqMain;
