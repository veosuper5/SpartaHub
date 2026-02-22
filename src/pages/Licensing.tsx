import { Shield, UserCheck, Sparkles, Ban, Key, Copyright, AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const Licensing = () => {
  const { lang } = useLanguage();

  const statusLabel = { pt: "Modelo de Licenciamento Individual e Único", en: "Individual and Unique Licensing Model", es: "Modelo de Licenciamiento Individual y Único" };
  const title = { pt: "Acordo de", en: "License", es: "Acuerdo de" };
  const titleAccent = { pt: "Licença", en: "Agreement", es: "Licencia" };
  const backLabel = { pt: "Voltar para a Página Principal", en: "Back to Homepage", es: "Volver a la Página Principal" };

  const sections = [
    {
      icon: UserCheck,
      title: { pt: "1. Concessão de Licença Individual", en: "1. Individual License Grant", es: "1. Concesión de Licencia Individual" },
      content: {
        pt: "Ao adquirir o acesso ao Sparta Hub, é concedida ao utilizador uma licença individual, pessoal e intransmissível para utilizar a extensão de navegador e a infraestrutura do ecossistema de acordo com o plano selecionado.",
        en: "Upon acquiring access to Sparta Hub, the user is granted an individual, personal and non-transferable license to use the browser extension and ecosystem infrastructure according to the selected plan.",
        es: "Al adquirir el acceso a Sparta Hub, se otorga al usuario una licencia individual, personal e intransferible para utilizar la extensión de navegador y la infraestructura del ecosistema de acuerdo con el plan seleccionado.",
      },
      infoBox: {
        pt: "Cada licença é gerada especificamente para um único recruta, garantindo que a sua extensão seja de uso exclusivo seu durante a vigência do contrato.",
        en: "Each license is generated specifically for a single recruit, ensuring that your extension is for your exclusive use during the contract period.",
        es: "Cada licencia se genera específicamente para un único recluta, garantizando que su extensión sea de uso exclusivo suyo durante la vigencia del contrato.",
      },
    },
    {
      icon: Sparkles,
      title: { pt: "2. Uso Comercial Profissional", en: "2. Professional Commercial Use", es: "2. Uso Comercial Profesional" },
      content: {
        pt: "A licença Sparta Hub permite que o utilizador utilize as ferramentas através da nossa extensão de navegador para gerar código e aplicações para fins comerciais e profissionais sem qualquer restrição de royalties.",
        en: "The Sparta Hub license allows the user to use the tools through our browser extension to generate code and applications for commercial and professional purposes without any royalty restrictions.",
        es: "La licencia Sparta Hub permite al usuario utilizar las herramientas a través de nuestra extensión de navegador para generar código y aplicaciones con fines comerciales y profesionales sin restricciones de regalías.",
      },
    },
    {
      icon: Ban,
      title: { pt: "3. Restrições e Proteção do Arsenal", en: "3. Restrictions and Arsenal Protection", es: "3. Restricciones y Protección del Arsenal" },
      content: {
        pt: "Para garantir a integridade do ecossistema, o licenciamento proíbe estritamente a partilha da licença individual, revenda ou tentativa de engenharia reversa da nossa extensão de navegador ou sistemas de ponte.",
        en: "To ensure ecosystem integrity, licensing strictly prohibits sharing the individual license, resale or reverse engineering attempts of our browser extension or bridge systems.",
        es: "Para garantizar la integridad del ecosistema, el licenciamiento prohíbe estrictamente compartir la licencia individual, reventa o intento de ingeniería inversa de nuestra extensión de navegador o sistemas puente.",
      },
      warningBox: {
        pt: "O descumprimento de qualquer uma destas regras resultará no revogamento imediato da licença de uso, sem qualquer direito a reembolso ou compensação.",
        en: "Non-compliance with any of these rules will result in immediate revocation of the license, without any right to refund or compensation.",
        es: "El incumplimiento de cualquiera de estas reglas resultará en la revocación inmediata de la licencia de uso, sin derecho a reembolso o compensación.",
      },
    },
    {
      icon: Key,
      title: { pt: "4. Identificador Único de Acesso", en: "4. Unique Access Identifier", es: "4. Identificador Único de Acceso" },
      content: {
        pt: "A licença é validada por um Identificador Único (Token) inserido na extensão. Este código é a representação digital da sua vaga no Sparta Hub. A tentativa de uso simultâneo do mesmo identificador em múltiplos locais poderá resultar na suspensão automática da licença por quebra de exclusividade individual.",
        en: "The license is validated by a Unique Identifier (Token) inserted in the extension. This code is the digital representation of your seat in Sparta Hub. Attempting simultaneous use of the same identifier in multiple locations may result in automatic license suspension for breach of individual exclusivity.",
        es: "La licencia es validada por un Identificador Único (Token) insertado en la extensión. Este código es la representación digital de su plaza en Sparta Hub. El intento de uso simultáneo del mismo identificador en múltiples ubicaciones podrá resultar en la suspensión automática de la licencia por violación de exclusividad individual.",
      },
    },
    {
      icon: Copyright,
      title: { pt: "5. Propriedade Intelectual", en: "5. Intellectual Property", es: "5. Propiedad Intelectual" },
      content: {
        pt: "O Sparta Hub detém todos os direitos de propriedade intelectual sobre o design da plataforma, tecnologias de otimização e a própria extensão de navegador. O utilizador detém a propriedade total sobre o que cria dentro do ecossistema.",
        en: "Sparta Hub holds all intellectual property rights over the platform design, optimization technologies and the browser extension itself. The user holds full ownership over what they create within the ecosystem.",
        es: "Sparta Hub posee todos los derechos de propiedad intelectual sobre el diseño de la plataforma, las tecnologías de optimización y la propia extensión de navegador. El usuario posee la propiedad total sobre lo que crea dentro del ecosistema.",
      },
    },
  ];

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: "#010101", color: "#fff" }}>
      <div
        className="fixed inset-0 z-[1] pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      <div
        className="fixed pointer-events-none z-0"
        style={{
          bottom: "-10%", right: "-10%", width: "60vw", height: "60vh",
          background: "radial-gradient(circle at center, rgba(255,94,0,0.05) 0%, transparent 70%)",
        }}
      />

      <main className="relative z-10 max-w-[800px] mx-auto px-6 py-24">
        <header className="mb-14">
          <div className="text-[0.85rem] font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: "#ff5e00" }}>
            <Shield size={16} />
            {statusLabel[lang]}
          </div>
          <h1 className="text-[clamp(2.5rem,5vw,3.5rem)] font-black tracking-[-3px] leading-none">
            {title[lang]} <span style={{ color: "#ff5e00" }}>{titleAccent[lang]}</span>
          </h1>
        </header>

        <article
          className="rounded-[32px] p-12 max-sm:p-8 backdrop-blur-[20px] relative overflow-hidden"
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
              {s.infoBox && (
                <div className="rounded-r-2xl py-6 px-6 my-5" style={{ background: "rgba(255,94,0,0.05)", borderLeft: "4px solid #ff5e00" }}>
                  <p className="text-[1.05rem] font-medium m-0" style={{ color: "#fff" }}>{s.infoBox[lang]}</p>
                </div>
              )}
              {s.warningBox && (
                <div className="rounded-r-2xl py-6 px-6 my-5" style={{ background: "rgba(255,0,0,0.05)", borderLeft: "4px solid #ff0000" }}>
                  <p className="text-[1.05rem] font-medium m-0 flex items-center gap-2" style={{ color: "#fff" }}>
                    <AlertCircle size={18} style={{ color: "#ff0000", flexShrink: 0 }} />
                    {s.warningBox[lang]}
                  </p>
                </div>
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

export default Licensing;
