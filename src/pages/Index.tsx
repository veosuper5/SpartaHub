import { motion } from "framer-motion";
import Header from "@/components/Header";
import GridBackground from "@/components/GridBackground";
import VideoSection from "@/components/VideoSection";
import FreeTrialSection from "@/components/FreeTrialSection";
import PricingSection from "@/components/PricingSection";
import ArsenalSection from "@/components/ArsenalSection";
import ReviewsSection from "@/components/ReviewsSection";
import WhySpartaSection from "@/components/WhySpartaSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { lang, t } = useLanguage();

  return (
    <>
      <MouseGlow />
      <Header />
      <div
        id="home"
        className="relative overflow-hidden"
        style={{ backgroundColor: "#050200" }}
      >
        <GridBackground />

        {/* Hero Content */}
        <div className="relative z-20 min-h-screen flex items-center justify-center">
          <main className="max-w-[800px] flex flex-col items-center text-center px-6">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] backdrop-blur-[10px] text-[0.85rem] font-medium mb-6"
              style={{ color: "#ffaa00" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#ff5e00", boxShadow: "0 0 10px #ff5e00" }} />
              {t.hero.badge[lang]}
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="text-[clamp(2.5rem,7vw,5rem)] font-black leading-[1.1] tracking-[-2px] m-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t.hero.heading1[lang]} <br />
              <span
                className="bg-clip-text"
                style={{
                  background: "linear-gradient(135deg, #ffaa00, #ff3300)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t.hero.heading2[lang]}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-[clamp(1.1rem,2vw,1.4rem)] max-w-[580px] leading-relaxed mt-6 mb-10"
              style={{ color: "#a0a0a5" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t.hero.subtitle[lang]}
            </motion.p>

            {/* CTA */}
            <motion.div
              className="flex flex-col items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <button className="group relative border-none bg-transparent rounded-[50px] cursor-pointer text-[#ff5e00] font-inherit isolate p-0 transition-all duration-400 hover:text-white hover:shadow-[0_10px_40px_-10px_rgba(255,94,0,0.6)] active:scale-[0.96]">
                <div className="relative flex items-center justify-center px-14 py-[18px] text-[1.1rem] font-extrabold uppercase tracking-[1.5px] rounded-[50px] overflow-hidden z-[2]">
                  <span className="absolute left-[-40px] text-2xl text-white opacity-0 z-[1] transition-all duration-500 ease-out group-hover:left-[calc(100%-45px)] group-hover:opacity-100">➔</span>
                  <span className="relative z-[2] transition-transform duration-400 ease-out group-hover:-translate-x-2">{t.hero.cta[lang]}</span>
                </div>
                <div
                  className="absolute inset-0 rounded-[50px] p-[2px] bg-[length:200%_100%] animate-[move-gradient_3s_linear_infinite] z-[-1]"
                  style={{
                    background: "linear-gradient(90deg, #ff0000, #ff8800, #ff0000, #ff8800)",
                    backgroundSize: "200% 100%",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
                <div
                  className="absolute inset-0 rounded-[50px] bg-[length:200%_100%] opacity-0 transition-opacity duration-400 animate-[move-gradient_3s_linear_infinite] z-[-1] group-hover:opacity-100"
                  style={{
                    background: "linear-gradient(90deg, #ff0000, #ff8800, #ff0000, #ff8800)",
                    backgroundSize: "200% 100%",
                  }}
                />
              </button>

              <div className="flex items-center gap-3 text-[0.9rem]" style={{ color: "#a0a0a5" }}>
                <span className="tracking-[2px]" style={{ color: "#ffaa00" }}>★★★★★</span>
                <span>{t.hero.social[lang]}</span>
              </div>
            </motion.div>
          </main>
        </div>

        {/* Video player shares the same grid background */}
        <div id="video" className="relative z-20">
          <VideoSection />
          <FreeTrialSection />
        </div>
      </div>
      <div className="h-24 md:h-32" style={{ backgroundColor: "#050200" }} />
      <div id="pricing">
        <PricingSection />
      </div>
      <div id="arsenal">
        <ArsenalSection />
      </div>
      <ReviewsSection />
      <WhySpartaSection />
      <FAQSection />
      <Footer />
    </>
  );
};

export default Index;
