import { motion } from "framer-motion";
import { CheckCircle2, Zap, Info } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Benefit {
  text: string;
  bold?: boolean;
  tag?: "free" | "bonus";
}

interface Plan {
  name: string;
  duration: string;
  anchor?: string;
  installments?: string;
  currency: string;
  price: string;
  cashInfo?: string;
  benefits: Benefit[];
  cta: string;
  featured?: boolean;
  licenseWarning?: string;
}

const Tag = ({ type, lang }: { type: "free" | "bonus"; lang: string }) => {
  const { t } = useLanguage();
  return (
    <span
      className="text-[0.65rem] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md"
      style={
        type === "free"
          ? { background: "rgba(39, 201, 63, 0.12)", color: "#27c93f" }
          : { background: "rgba(0, 150, 255, 0.12)", color: "#0096ff" }
      }
    >
      {type === "free" ? t.pricing.free[lang as keyof typeof t.pricing.free] : t.pricing.bonus[lang as keyof typeof t.pricing.bonus]}
    </span>
  );
};

const StandardButton = ({ text }: { text: string }) => (
  <button className="w-full relative bg-transparent border-none rounded-xl cursor-pointer text-[#ff5e00] font-inherit isolate p-0 transition-all duration-300 hover:text-white hover:shadow-[0_0_20px_rgba(255,94,0,0.4)] group">
    <div className="relative flex items-center justify-center py-4 text-[0.9rem] font-extrabold uppercase tracking-wider rounded-xl overflow-hidden z-[2]">
      {text}
    </div>
    <div
      className="absolute inset-0 rounded-xl z-[-1]"
      style={{
        padding: "2px",
        background: "linear-gradient(90deg, #ff0000, #ff8800, #ff0000, #ff8800)",
        backgroundSize: "200% 100%",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        animation: "move-gradient 3s linear infinite",
      }}
    />
    <div
      className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-400 z-[-1] group-hover:opacity-100"
      style={{
        background: "linear-gradient(90deg, #ff0000, #ff8800, #ff0000, #ff8800)",
        backgroundSize: "200% 100%",
        animation: "move-gradient 3s linear infinite",
      }}
    />
  </button>
);

const PremiumButton = ({ text }: { text: string }) => (
  <button className="btn-premium w-full">
    <span className="btn-premium-shimmer" />
    <div className="btn-premium-inner">
      <span className="btn-premium-text">{text}</span>
    </div>
  </button>
);

const PlanCard = ({ plan, index, lang }: { plan: Plan; index: number; lang: string }) => {
  const { t } = useLanguage();
  return (
    <motion.article
      className={`relative flex flex-col rounded-[32px] p-12 backdrop-blur-[10px] ${plan.featured ? "z-[11] lg:scale-105" : ""}`}
      style={{
        background: plan.featured
          ? "linear-gradient(180deg, rgba(255, 94, 0, 0.1) 0%, rgba(15, 15, 20, 0.95) 100%)"
          : "rgba(15, 15, 20, 0.8)",
        border: plan.featured ? "1px solid rgba(255, 94, 0, 0.4)" : "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow: plan.featured ? "0 0 60px rgba(255, 94, 0, 0.15)" : "none",
        transformStyle: "preserve-3d" as const,
        perspective: "2000px",
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{
        rotateY: -12, rotateX: 2, y: -15,
        boxShadow: plan.featured ? "25px 25px 50px rgba(255, 94, 0, 0.1)" : "20px 20px 40px rgba(0,0,0,0.5)",
        scale: plan.featured ? 1.07 : 1,
        transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
      }}
    >
      {plan.featured && (
        <div
          className="absolute inset-[-1px] rounded-[33px] pointer-events-none z-[-1]"
          style={{
            padding: "2px",
            background: "conic-gradient(from var(--shimmer-angle, 0deg), transparent, #ff5e00, transparent)",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            animation: "shimmer-rotate 4s linear infinite",
          }}
        />
      )}

      {plan.featured && (
        <div
          className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full text-[0.75rem] font-black uppercase tracking-[1.5px] z-[2] text-white"
          style={{ background: "#ff5e00" }}
        >
          {t.pricing.bestSeller[lang as keyof typeof t.pricing.bestSeller]}
        </div>
      )}

      <h3 className="text-[1.6rem] font-black uppercase tracking-[-1px] mb-2">{plan.name}</h3>
      <p className="text-[0.95rem] mb-9" style={{ color: "#a0a0a5" }}>{plan.duration}</p>

      <div className="mb-10 min-h-[120px] flex flex-col justify-end">
        {plan.anchor && (
          <span className="text-[0.9rem] line-through mb-2 block opacity-70" style={{ color: "#a0a0a5" }}>{plan.anchor}</span>
        )}
        <div className="flex items-baseline gap-1.5">
          {plan.installments && <span className="text-[1.8rem] font-bold">{plan.installments}</span>}
          <span className="text-[1.4rem] font-bold ml-1">{plan.currency}</span>
          <span className="text-[4.8rem] font-[950] leading-[0.8] tracking-[-4px]">{plan.price}</span>
        </div>
        {plan.cashInfo && (
          <span className="text-[0.95rem] mt-3" style={{ color: "#a0a0a5" }}>{plan.cashInfo}</span>
        )}
      </div>

      <ul className="list-none p-0 m-0 mb-11 flex flex-col gap-4 flex-grow">
        {plan.benefits.map((b, i) => (
          <li key={i} className="flex items-center justify-between text-[0.95rem]">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-[#27c93f] flex-shrink-0" />
              {b.bold ? <strong>{b.text}</strong> : b.text}
            </div>
            {b.tag && <Tag type={b.tag} lang={lang} />}
          </li>
        ))}
      </ul>

      {plan.featured ? <PremiumButton text={plan.cta} /> : <StandardButton text={plan.cta} />}

      {plan.licenseWarning && (
        <div
          className="mt-6 px-4 py-2.5 rounded-xl flex items-center gap-2.5 text-[0.8rem] font-semibold animate-[pulse-soft_2s_infinite]"
          style={{ background: "rgba(255, 94, 0, 0.05)", border: "1px dashed rgba(255, 94, 0, 0.3)", color: "#ffaa00" }}
        >
          <Info size={16} />
          {plan.licenseWarning}
        </div>
      )}
    </motion.article>
  );
};

const PricingSection = () => {
  const { lang, t } = useLanguage();

  const testerBenefits = t.pricing.plans.tester.benefits[lang];
  const espartanoBenefits = t.pricing.plans.espartano.benefits[lang];
  const soldadoBenefits = t.pricing.plans.soldado.benefits[lang];

  const plans: Plan[] = [
    {
      name: t.pricing.planNames.tester[lang],
      duration: t.pricing.plans.tester.duration[lang],
      currency: "USD",
      price: "9",
      cta: t.pricing.plans.tester.cta[lang],
      benefits: [
        { text: testerBenefits[0] },
        { text: testerBenefits[1], tag: "free" },
        { text: testerBenefits[2], tag: "free" },
        { text: testerBenefits[3], tag: "free" },
      ],
    },
    {
      name: t.pricing.planNames.espartano[lang],
      duration: t.pricing.plans.espartano.duration[lang],
      anchor: t.pricing.plans.espartano.anchor[lang],
      installments: "12x",
      currency: "USD",
      price: "45",
      cashInfo: t.pricing.plans.espartano.cashInfo[lang],
      cta: t.pricing.plans.espartano.cta[lang],
      featured: true,
      licenseWarning: t.pricing.plans.espartano.licenseWarning[lang],
      benefits: [
        { text: espartanoBenefits[0], bold: true, tag: "bonus" },
        { text: espartanoBenefits[1], tag: "free" },
        { text: espartanoBenefits[2], tag: "free" },
        { text: espartanoBenefits[3], tag: "free" },
        { text: espartanoBenefits[4], tag: "bonus" },
        { text: espartanoBenefits[5], tag: "bonus" },
      ],
    },
    {
      name: t.pricing.planNames.soldado[lang],
      duration: t.pricing.plans.soldado.duration[lang],
      currency: "USD",
      price: "47",
      cta: t.pricing.plans.soldado.cta[lang],
      benefits: [
        { text: soldadoBenefits[0], tag: "free" },
        { text: soldadoBenefits[1], tag: "free" },
        { text: soldadoBenefits[2], tag: "free" },
        { text: soldadoBenefits[3], tag: "bonus" },
        { text: soldadoBenefits[4], tag: "free" },
      ],
    },
  ];

  return (
    <section className="relative z-10 flex flex-col items-center w-full" style={{ backgroundColor: "#050200" }}>
      <div
        className="w-full text-center py-3 font-extrabold text-[0.85rem] uppercase tracking-wider flex items-center justify-center gap-3 sticky top-0 z-[100]"
        style={{ background: "linear-gradient(90deg, #ffaa00, #ff5e00)", color: "#000", boxShadow: "0 4px 20px rgba(255, 94, 0, 0.3)" }}
      >
        <Zap size={16} fill="black" stroke="black" />
        {t.pricing.urgency[lang]}
        <Zap size={16} fill="black" stroke="black" />
      </div>

      <div className="h-12" />
      <motion.div
        className="mt-20 mb-12 text-center px-5 max-w-[800px]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-black tracking-[-3px] leading-[0.9] mb-4">
          {t.pricing.title[lang]}
        </h2>
        <p className="text-lg" style={{ color: "#a0a0a5" }}>
          {t.pricing.subtitle[lang]}
        </p>
      </motion.div>

      <div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[1200px] w-full px-10 pb-0 items-stretch"
        style={{ perspective: "2000px" }}
      >
        {plans.map((plan, i) => (
          <PlanCard key={plan.name} plan={plan} index={i} lang={lang} />
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
