import { ShieldCheck, Zap, AlertTriangle, Code2, RefreshCw, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const TermsOfUse = () => {
  const { lang } = useLanguage();

  const title = { pt: "Termos de", en: "Terms of", es: "Términos de" };
  const titleAccent = { pt: "Uso", en: "Use", es: "Uso" };
  const updated = { pt: "Atualizado em 21 de Fevereiro de 2026", en: "Updated on February 21, 2026", es: "Actualizado el 21 de Febrero de 2026" };
  const backLabel = { pt: "Voltar para a Página Principal", en: "Back to Homepage", es: "Volver a la Página Principal" };

  const sections = [
    {
      icon: ShieldCheck,
      title: { pt: "1. Aceitação dos Termos", en: "1. Acceptance of Terms", es: "1. Aceptación de los Términos" },
      content: {
        pt: "Ao aceder e utilizar o Sparta Hub, você concorda em cumprir e estar vinculado aos seguintes termos e condições. Se você não concordar com qualquer parte destes termos, não deverá utilizar a nossa plataforma.",
        en: "By accessing and using Sparta Hub, you agree to comply with and be bound by the following terms and conditions. If you do not agree with any part of these terms, you should not use our platform.",
        es: "Al acceder y utilizar Sparta Hub, usted acepta cumplir y estar vinculado a los siguientes términos y condiciones. Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestra plataforma.",
      },
    },
    {
      icon: Zap,
      title: { pt: "2. Uso das Ferramentas", en: "2. Use of Tools", es: "2. Uso de las Herramientas" },
      content: {
        pt: "O Sparta Hub concede aos seus utilizadores o direito de utilizar todas as ferramentas e infraestruturas disponíveis de forma livre e sem limites artificiais de tokens, desde que o uso seja feito de forma ética e não abusiva para fins de sobrecarga deliberada dos nossos sistemas.",
        en: "Sparta Hub grants its users the right to use all available tools and infrastructure freely and without artificial token limits, provided that usage is ethical and not abusive for deliberate system overload purposes.",
        es: "Sparta Hub otorga a sus usuarios el derecho de utilizar todas las herramientas e infraestructuras disponibles de forma libre y sin límites artificiales de tokens, siempre que el uso sea ético y no abusivo para fines de sobrecarga deliberada de nuestros sistemas.",
      },
      highlight: {
        pt: "A liberdade de criação é o pilar fundamental do nosso arsenal. Utilize os recursos para construir, iterar e escalar os seus projetos sem barreiras.",
        en: "Creative freedom is the fundamental pillar of our arsenal. Use the resources to build, iterate and scale your projects without barriers.",
        es: "La libertad de creación es el pilar fundamental de nuestro arsenal. Utilice los recursos para construir, iterar y escalar sus proyectos sin barreras.",
      },
    },
    {
      icon: AlertTriangle,
      title: { pt: "3. Isenção de Vínculo Legal", en: "3. Legal Disclaimer", es: "3. Exención de Vínculo Legal" },
      content: {
        pt: "O Sparta Hub é um ecossistema independente de otimização e infraestrutura para desenvolvedores.",
        en: "Sparta Hub is an independent optimization and infrastructure ecosystem for developers.",
        es: "Sparta Hub es un ecosistema independiente de optimización e infraestructura para desarrolladores.",
      },
      highlight: {
        pt: "Esclarecemos explicitamente que o Sparta Hub não possui qualquer vínculo legal, parceria oficial, afiliação ou endosso da plataforma Lovable ou de seus desenvolvedores originais.",
        en: "We explicitly clarify that Sparta Hub has no legal ties, official partnership, affiliation or endorsement from the Lovable platform or its original developers.",
        es: "Aclaramos explícitamente que Sparta Hub no tiene ningún vínculo legal, asociación oficial, afiliación o respaldo de la plataforma Lovable o de sus desarrolladores originales.",
      },
      extra: {
        pt: "Nomes de terceiros e marcas mencionadas são propriedade dos seus respectivos detentores e são utilizados aqui apenas para fins de referência e compatibilidade técnica.",
        en: "Third-party names and trademarks mentioned are property of their respective holders and are used here only for reference and technical compatibility purposes.",
        es: "Los nombres de terceros y marcas mencionadas son propiedad de sus respectivos titulares y se utilizan aquí solo con fines de referencia y compatibilidad técnica.",
      },
    },
    {
      icon: Code2,
      title: { pt: "4. Responsabilidade do Conteúdo", en: "4. Content Responsibility", es: "4. Responsabilidad del Contenido" },
      content: {
        pt: "Todo o código gerado, aplicações construídas e dados processados através do Sparta Hub são de inteira responsabilidade do utilizador final. Não reivindicamos propriedade sobre as suas criações nem nos responsabilizamos por perdas resultantes do uso indevido das ferramentas.",
        en: "All generated code, built applications and data processed through Sparta Hub are the sole responsibility of the end user. We do not claim ownership of your creations nor are we responsible for losses resulting from misuse of the tools.",
        es: "Todo el código generado, aplicaciones construidas y datos procesados a través de Sparta Hub son responsabilidad exclusiva del usuario final. No reclamamos la propiedad de sus creaciones ni nos responsabilizamos por pérdidas resultantes del uso indebido de las herramientas.",
      },
    },
    {
      icon: RefreshCw,
      title: { pt: "5. Modificações", en: "5. Modifications", es: "5. Modificaciones" },
      content: {
        pt: "Reservamo-nos o direito de atualizar ou modificar estes termos a qualquer momento, visando a melhoria do ecossistema. O uso continuado da plataforma após tais alterações constitui a sua aceitação dos novos termos.",
        en: "We reserve the right to update or modify these terms at any time, aiming to improve the ecosystem. Continued use of the platform after such changes constitutes your acceptance of the new terms.",
        es: "Nos reservamos el derecho de actualizar o modificar estos términos en cualquier momento, con el objetivo de mejorar el ecosistema. El uso continuado de la plataforma después de dichos cambios constituye su aceptación de los nuevos términos.",
      },
    },
  ];

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: "#010101", color: "#fff" }}>
      {/* Noise */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      {/* Ambient light */}
      <div
        className="fixed pointer-events-none z-0"
        style={{
          top: "-10%", right: "-10%", width: "60vw", height: "60vh",
          background: "radial-gradient(circle at center, rgba(255,94,0,0.05) 0%, transparent 70%)",
        }}
      />

      <main className="relative z-10 max-w-[800px] mx-auto px-6 py-24">
        <header className="mb-14">
          <div className="text-[0.85rem] font-bold uppercase tracking-wider mb-3" style={{ color: "#ff5e00" }}>
            {updated[lang]}
          </div>
          <h1 className="text-[clamp(2.5rem,5vw,3.5rem)] font-black tracking-[-3px] leading-none">
            {title[lang]} <span style={{ color: "#ff5e00" }}>{titleAccent[lang]}</span>
          </h1>
        </header>

        <article
          className="rounded-[32px] p-12 max-sm:p-8 backdrop-blur-[20px]"
          style={{
            background: "rgba(20,20,25,0.6)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
          }}
        >
          {sections.map((s, i) => (
            <section key={i} className={i < sections.length - 1 ? "mb-10" : ""}>
              <h2 className="text-[1.5rem] font-extrabold mb-5 flex items-center gap-3">
                <s.icon size={22} style={{ color: "#ff5e00" }} />
                {s.title[lang]}
              </h2>
              <p className="text-[1.05rem] mb-4" style={{ color: "#a0a0a5" }}>{s.content[lang]}</p>
              {s.highlight && (
                <div
                  className="rounded-r-2xl py-6 px-6 my-5"
                  style={{
                    background: "rgba(255,94,0,0.05)",
                    borderLeft: "4px solid #ff5e00",
                  }}
                >
                  <p className="text-[1.05rem] font-medium m-0" style={{ color: "#fff" }}>{s.highlight[lang]}</p>
                </div>
              )}
              {s.extra && (
                <p className="text-[1.05rem]" style={{ color: "#a0a0a5" }}>{s.extra[lang]}</p>
              )}
            </section>
          ))}

          <div className="mt-14 pt-10 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-bold text-[0.9rem] uppercase tracking-wider no-underline transition-all duration-300 hover:gap-3 hover:text-white"
              style={{ color: "#ff5e00" }}
            >
              <ArrowLeft size={18} />
              {backLabel[lang]}
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
};

export default TermsOfUse;
