import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import spartaLogo from "@/assets/sparta-logo.png";
import spartaFooterLogo from "@/assets/sparta-footer-logo.png";
import { Instagram, Youtube, ArrowUp } from "lucide-react";

const Footer = () => {
  const { lang } = useLanguage();

  const texts = {
    brand: {
      pt: "O ecossistema definitivo para desenvolvedores que operam no topo. Potência ilimitada, comunidade de elite.",
      en: "The ultimate ecosystem for developers who operate at the top. Unlimited power, elite community.",
      es: "El ecosistema definitivo para desarrolladores que operan en la cima. Potencia ilimitada, comunidad de élite.",
    },
    product: { pt: "Produto", en: "Product", es: "Producto" },
    productLinks: [
      { pt: "Planos Vitalícios", en: "Lifetime Plans", es: "Planes Vitalicios" },
      { pt: "Extensão Sparta", en: "Sparta Extension", es: "Extensión Sparta" },
      { pt: "Documentação", en: "Documentation", es: "Documentación" },
      { pt: "Atualizações", en: "Updates", es: "Actualizaciones" },
    ],
    community: { pt: "Comunidade", en: "Community", es: "Comunidad" },
    communityLinks: [
      { pt: "Discord Elite", en: "Elite Discord", es: "Discord Elite" },
      { pt: "Suporte 24h", en: "24h Support", es: "Soporte 24h" },
    ],
    legal: { pt: "Legal", en: "Legal", es: "Legal" },
    legalLinks: [
      { pt: "Termos de Uso", en: "Terms of Use", es: "Términos de Uso" },
      { pt: "Privacidade", en: "Privacy", es: "Privacidad" },
      { pt: "Licenciamento", en: "Licensing", es: "Licenciamiento" },
    ],
    rights: {
      pt: "TODOS OS DIREITOS RESERVADOS.",
      en: "ALL RIGHTS RESERVED.",
      es: "TODOS LOS DERECHOS RESERVADOS.",
    },
    backToTop: { pt: "Voltar ao Topo", en: "Back to Top", es: "Volver Arriba" },
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative w-full pt-24 pb-0 overflow-hidden border-t" style={{ background: "#000", borderColor: "rgba(255,255,255,0.08)" }}>
      {/* Dot grid background */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to top, black, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black, transparent)",
        }}
      />

      {/* Grid columns */}
      <div className="relative z-[5] max-w-[1200px] mx-auto px-5 pb-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
        {/* Brand */}
        <div className="flex flex-col items-center sm:items-start gap-5 text-center sm:text-left">
          <img src={spartaFooterLogo} alt="Sparta Hub" className="w-[50px] h-[50px] rounded-xl object-cover border" style={{ borderColor: "rgba(255,255,255,0.08)" }} />
          <p className="text-[0.95rem] leading-relaxed max-w-[300px]" style={{ color: "#808085" }}>
            {texts.brand[lang]}
          </p>
          <div className="flex gap-4">
            {[
              { Icon: Instagram, url: "https://www.instagram.com/spartanhubinfinity/" },
              { Icon: () => (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
                </svg>
              ), url: "https://api.whatsapp.com/send/?phone=5516996057211&text&type=phone_number&app_absent=0" },
              { Icon: Youtube, url: "https://www.youtube.com/@SpartanHubinfinity" },
            ].map(({ Icon, url }, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer transition-all duration-300 hover:-translate-y-1"
                style={{ color: "#808085" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#ff5e00")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#808085")}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Product */}
        <FooterColumn title={texts.product[lang]} links={texts.productLinks.map(l => l[lang])} hrefs={["/plano-vitalicio", "/extensao-sparta", "/documentacao", "/atualizacoes"]} />
        {/* Community */}
        <FooterColumn title={texts.community[lang]} links={texts.communityLinks.map(l => l[lang])} hrefs={["#", "/suporte"]} />
        {/* Legal */}
        <FooterColumn title={texts.legal[lang]} links={texts.legalLinks.map(l => l[lang])} hrefs={["/termos", "/privacidade", "/licenciamento"]} />
      </div>

      {/* Huge logo + horizon glow */}
      <div className="relative w-full h-[400px] flex justify-center items-end -mt-12 group">
        <div
          className="absolute -bottom-[150px] left-1/2 -translate-x-1/2 w-[140vw] h-[400px] z-[2]"
          style={{
            background: "radial-gradient(ellipse at center, rgba(255,94,0,0.4) 0%, rgba(255,40,0,0.1) 40%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <img
          src={spartaLogo}
          alt=""
          className="w-[600px] max-w-[90vw] z-[3] select-none pointer-events-none transition-all duration-700 ease-out group-hover:opacity-[0.4] group-hover:-translate-y-5 group-hover:scale-105"
          style={{
            opacity: 0.15,
            filter: "grayscale(1) brightness(2)",
            maskImage: "linear-gradient(to top, black 20%, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to top, black 20%, transparent 80%)",
          }}
          onMouseEnter={() => {}}
        />
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 py-10 border-t flex flex-col sm:flex-row justify-between items-center gap-5 text-[0.8rem]" style={{ borderColor: "rgba(255,255,255,0.05)", color: "#808085" }}>
        <span>© {new Date().getFullYear()} SPARTA HUB. {texts.rights[lang]}</span>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full font-extrabold text-xs uppercase cursor-pointer transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,94,0,0.4)]"
          style={{
            background: "rgba(255,94,0,0.1)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#ff5e00",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#ff5e00"; e.currentTarget.style.color = "#000"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,94,0,0.1)"; e.currentTarget.style.color = "#ff5e00"; }}
        >
          {texts.backToTop[lang]} <ArrowUp size={14} />
        </button>
      </div>

      {/* Legal disclaimer */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 pb-8 text-center text-[0.75rem] leading-relaxed" style={{ color: "#808085" }}>
        ⚠️ Aviso Legal: Não somos afiliados, patrocinados ou endossados pela Lovable. Este é um serviço independente que oferece créditos com desconto e ferramentas complementares. Todos os direitos das marcas mencionadas pertencem aos seus respectivos proprietários.
      </div>
    </footer>
  );
};

const FooterColumn = ({ title, links, hrefs }: { title: string; links: string[]; hrefs?: string[] }) => (
  <div className="flex flex-col gap-5 text-center sm:text-left">
    <h4 className="text-[0.9rem] font-extrabold uppercase tracking-[2px] m-0" style={{ color: "#ff5e00" }}>
      {title}
    </h4>
    <ul className="list-none p-0 m-0 flex flex-col gap-3">
      {links.map((link, i) => {
        const href = hrefs?.[i];
        const isInternal = href && href.startsWith("/") && href !== "#";
        const commonClass = "text-[0.95rem] no-underline w-fit transition-all duration-300 hover:text-white hover:translate-x-1 sm:hover:translate-x-[5px]";
        const handlers = {
          onMouseEnter: (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.textShadow = "0 0 10px #ff5e00"; },
          onMouseLeave: (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.color = "#808085"; e.currentTarget.style.textShadow = "none"; },
        };
        return (
          <li key={link}>
            {isInternal ? (
              <Link to={href} className={commonClass} style={{ color: "#808085" }} {...handlers}>
                {link}
              </Link>
            ) : (
              <a href={href || "#"} className={commonClass} style={{ color: "#808085" }} {...handlers}>
                {link}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  </div>
);

export default Footer;
