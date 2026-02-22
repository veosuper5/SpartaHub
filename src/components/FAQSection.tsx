import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/contexts/LanguageContext";

const FAQSection = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      className="w-full flex flex-col items-center px-5 pb-[120px]"
      style={{ backgroundColor: "#050200", contentVisibility: "auto", containIntrinsicSize: "0 800px" } as React.CSSProperties}
    >
      <span
        className="text-[0.85rem] font-bold uppercase tracking-[3px] mb-3"
        style={{ color: "#ff5e00" }}
      >
        {t.faq.label[lang]}
      </span>
      <h2 className="text-[clamp(2rem,5vw,3rem)] font-[950] tracking-[-2px] mb-12 text-center">
        {t.faq.title1[lang]} <span style={{ color: "#a0a0a5" }}>{t.faq.title2[lang]}</span>
      </h2>

      <Accordion type="single" collapsible className="w-full max-w-[700px]">
        {t.faq.items.map((faq, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-b border-white/10">
            <AccordionTrigger className="text-[1rem] font-semibold text-left hover:no-underline py-5 [&>svg]:text-white/50">
              {faq.question[lang]}
            </AccordionTrigger>
            <AccordionContent className="text-[0.95rem] leading-relaxed animate-fade-in" style={{ color: "#a0a0a5" }}>
              {faq.answer[lang]}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

export default FAQSection;
