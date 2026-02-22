import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

interface ReviewBase {
  initials: string;
  name: string;
  role: string;
  color?: string;
}

const reviewsRow1Base: ReviewBase[] = [
  { initials: "JD", name: "João Duarte", role: "Agência Webflow" },
  { initials: "MA", name: "Marco Aurélio", role: "SaaS Founder" },
  { initials: "SL", name: "Sara Lopes", role: "Fullstack Dev" },
];

const reviewsRow2Base: ReviewBase[] = [
  { initials: "RB", name: "Ricardo Brito", role: "CTO @ TechFlow", color: "#0096ff" },
  { initials: "PA", name: "Pedro Alves", role: "Indie Hacker", color: "#27c93f" },
  { initials: "CC", name: "Catarina Cruz", role: "Python Expert", color: "#ffaa00" },
];

const ReviewCard = ({ review }: { review: ReviewBase & { text: string } }) => (
  <motion.div
    className="flex-shrink-0 w-[380px] rounded-[30px] p-[35px] backdrop-blur-[30px] relative"
    style={{
      background: "linear-gradient(180deg, rgba(15, 15, 18, 0.95) 0%, rgba(255, 94, 0, 0.2) 100%)",
      border: "1px solid rgba(255, 255, 255, 0.12)",
      transformStyle: "preserve-3d",
    }}
    whileHover={{
      rotateY: -12, rotateX: 2, y: -10,
      borderColor: "rgba(255, 94, 0, 0.5)",
      boxShadow: "20px 20px 40px rgba(0,0,0,0.5)",
      transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
    }}
  >
    <div className="absolute inset-0 z-[-1] rounded-[30px] overflow-hidden" style={{ backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.1) 0.5px, transparent 0.5px)", backgroundSize: "15px 15px" }} />
    <div className="flex items-center gap-4 mb-5">
      <div className="w-[50px] h-[50px] rounded-full flex items-center justify-center font-black text-sm flex-shrink-0" style={{ background: "#1a1a1a", border: "1px solid rgba(255, 255, 255, 0.12)", color: review.color || "#ff5e00" }}>
        {review.initials}
      </div>
      <div className="min-w-0">
        <h5 className="m-0 text-[1.1rem] font-extrabold truncate">{review.name}</h5>
        <span className="text-[0.85rem]" style={{ color: "#a0a0a5" }}>{review.role}</span>
      </div>
    </div>
    <p className="text-[0.9rem] leading-relaxed m-0 whitespace-normal break-words" style={{ color: "#efefef" }}>{review.text}</p>
    <div className="flex gap-1 mt-4 text-[#ffaa00] tracking-[2px]">★★★★★</div>
  </motion.div>
);

const MarqueeRow = ({ reviews, direction }: { reviews: (ReviewBase & { text: string })[]; direction: "left" | "right" }) => {
  const doubled = [...reviews, ...reviews];
  return (
    <div className="w-full flex overflow-hidden marquee-row" style={{ maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)" }}>
      <div className="flex gap-[30px] py-5 marquee-track-inner" style={{ animation: `scroll-${direction} 60s linear infinite`, whiteSpace: "nowrap" }}>
        {doubled.map((r, i) => (
          <ReviewCard key={i} review={r} />
        ))}
      </div>
    </div>
  );
};

const ReviewsSection = () => {
  const { lang, t } = useLanguage();

  const row1 = reviewsRow1Base.map((r, i) => ({ ...r, text: t.reviews.row1[i].text[lang] }));
  const row2 = reviewsRow2Base.map((r, i) => ({ ...r, text: t.reviews.row2[i].text[lang] }));

  return (
    <section className="w-full flex flex-col items-center" style={{ backgroundColor: "#050200" }}>
      <h3 className="text-center font-[950] tracking-[-3px] text-white" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", margin: "100px 0 60px" }}>
        {t.reviews.title[lang]}
      </h3>
      <div className="w-full pb-[150px] flex flex-col gap-10 overflow-hidden" style={{ perspective: "2000px" }}>
        <MarqueeRow reviews={row1} direction="left" />
        <MarqueeRow reviews={row2} direction="right" />
      </div>
    </section>
  );
};

export default ReviewsSection;
