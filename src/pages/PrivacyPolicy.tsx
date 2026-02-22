import { ShieldCheck, Lock, Ghost, Cpu, HardDrive, EyeOff, KeyRound, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const PrivacyPolicy = () => {
  const { lang } = useLanguage();

  const title = { pt: "Política de", en: "Privacy", es: "Política de" };
  const titleAccent = { pt: "Privacidade", en: "Policy", es: "Privacidad" };
  const status = { pt: "Sistema 100% Privado e Seguro", en: "100% Private and Secure System", es: "Sistema 100% Privado y Seguro" };
  const backLabel = { pt: "Voltar para a Página Principal", en: "Back to Homepage", es: "Volver a la Página Principal" };

  const sections = [
    {
      icon: Lock,
      title: { pt: "1. Compromisso Sparta Hub", en: "1. Sparta Hub Commitment", es: "1. Compromiso Sparta Hub" },
      content: {
        pt: "A privacidade não é apenas uma funcionalidade, é a nossa arquitetura base. O Sparta Hub foi construído para operar de forma totalmente isolada, garantindo que a sua atividade e dados permaneçam exclusivamente sob o seu controlo.",
        en: "Privacy is not just a feature, it's our base architecture. Sparta Hub was built to operate in a fully isolated manner, ensuring that your activity and data remain exclusively under your control.",
        es: "La privacidad no es solo una funcionalidad, es nuestra arquitectura base. Sparta Hub fue construido para operar de forma totalmente aislada, garantizando que su actividad y datos permanezcan exclusivamente bajo su control.",
      },
    },
    {
      icon: Ghost,
      title: { pt: "2. Coleta Zero de Dados", en: "2. Zero Data Collection", es: "2. Recolección Cero de Datos" },
      content: {
        pt: "Operamos sob uma política rigorosa de Zero Logs. Não temos acesso, não armazenamos e não processamos qualquer informação pessoal identificável dos nossos utilizadores.",
        en: "We operate under a strict Zero Logs policy. We do not access, store or process any personally identifiable information from our users.",
        es: "Operamos bajo una política rigurosa de Zero Logs. No tenemos acceso, no almacenamos ni procesamos ninguna información personal identificable de nuestros usuarios.",
      },
      safe: {
        pt: "O Sparta Hub não solicita, armazena ou tem acesso ao seu nome, endereço de e-mail, senhas ou qualquer dado de perfil.",
        en: "Sparta Hub does not request, store or have access to your name, email address, passwords or any profile data.",
        es: "Sparta Hub no solicita, almacena ni tiene acceso a su nombre, dirección de correo electrónico, contraseñas o cualquier dato de perfil.",
      },
    },
    {
      icon: Cpu,
      title: { pt: "3. Funcionamento Técnico", en: "3. Technical Operation", es: "3. Funcionamiento Técnico" },
      content: {
        pt: "O nosso sistema funciona como uma ponte de infraestrutura privada. A conexão é realizada exclusivamente entre a nossa extensão e os nossos sistemas internos para possibilitar o uso ilimitado das ferramentas.",
        en: "Our system works as a private infrastructure bridge. The connection is made exclusively between our extension and our internal systems to enable unlimited use of the tools.",
        es: "Nuestro sistema funciona como un puente de infraestructura privada. La conexión se realiza exclusivamente entre nuestra extensión y nuestros sistemas internos para posibilitar el uso ilimitado de las herramientas.",
      },
      extra: {
        pt: "Esta arquitetura assegura que não existam intermediários ou monitorização de terceiros durante o seu processo criativo.",
        en: "This architecture ensures that there are no intermediaries or third-party monitoring during your creative process.",
        es: "Esta arquitectura asegura que no existan intermediarios o monitorización de terceros durante su proceso creativo.",
      },
    },
    {
      icon: HardDrive,
      title: { pt: "4. Segurança da Infraestrutura", en: "4. Infrastructure Security", es: "4. Seguridad de la Infraestructura" },
      content: {
        pt: "Toda a comunicação entre a sua extensão e a nossa rede é criptografada. Como não recolhemos dados, o risco de exposição de informações é nulo por design. O Sparta Hub limita-se a fornecer a potência necessária para que a sua ferramenta de desenvolvimento opere sem restrições.",
        en: "All communication between your extension and our network is encrypted. Since we do not collect data, the risk of information exposure is zero by design. Sparta Hub is limited to providing the necessary power for your development tool to operate without restrictions.",
        es: "Toda la comunicación entre su extensión y nuestra red está encriptada. Como no recopilamos datos, el riesgo de exposición de información es nulo por diseño. Sparta Hub se limita a proporcionar la potencia necesaria para que su herramienta de desarrollo opere sin restricciones.",
      },
    },
    {
      icon: EyeOff,
      title: { pt: "5. Anonimato Total", en: "5. Total Anonymity", es: "5. Anonimato Total" },
      content: {
        pt: "Diferente de sistemas convencionais, no Sparta Hub você é um utilizador anónimo no nosso arsenal. A nossa única métrica é a estabilidade da infraestrutura que lhe entregamos.",
        en: "Unlike conventional systems, in Sparta Hub you are an anonymous user in our arsenal. Our only metric is the stability of the infrastructure we deliver to you.",
        es: "A diferencia de sistemas convencionales, en Sparta Hub usted es un usuario anónimo en nuestro arsenal. Nuestra única métrica es la estabilidad de la infraestructura que le entregamos.",
      },
    },
    {
      icon: KeyRound,
      title: { pt: "6. Código de Acesso", en: "6. Access Code", es: "6. Código de Acceso" },
      content: {
        pt: "O acesso à nossa infraestrutura é realizado através de um código de autenticação gerado exclusivamente pelo Sparta Hub.",
        en: "Access to our infrastructure is done through an authentication code generated exclusively by Sparta Hub.",
        es: "El acceso a nuestra infraestructura se realiza a través de un código de autenticación generado exclusivamente por Sparta Hub.",
      },
      safe: {
        pt: "Ao adicionar este código na ferramenta, você garante uma entrada segura e anónima, sem a necessidade de fornecer qualquer informação de nome, e-mail ou identidade pessoal.",
        en: "By adding this code to the tool, you ensure a secure and anonymous entry, without the need to provide any name, email or personal identity information.",
        es: "Al agregar este código en la herramienta, usted garantiza una entrada segura y anónima, sin la necesidad de proporcionar ninguna información de nombre, correo electrónico o identidad personal.",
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
          top: "-10%", left: "-10%", width: "60vw", height: "60vh",
          background: "radial-gradient(circle at center, rgba(255,94,0,0.05) 0%, transparent 70%)",
        }}
      />

      <main className="relative z-10 max-w-[800px] mx-auto px-6 py-24">
        <header className="mb-14">
          <div className="flex items-center gap-2 text-[0.85rem] font-bold uppercase tracking-wider mb-3" style={{ color: "#27c93f" }}>
            <ShieldCheck size={16} />
            {status[lang]}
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
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              opacity: 0.1,
              mixBlendMode: "overlay" as const,
              zIndex: -1,
            }}
          />

          {sections.map((s, i) => (
            <section key={i} className={i < sections.length - 1 ? "mb-10" : ""}>
              <h2 className="text-[1.5rem] font-extrabold mb-5 flex items-center gap-3">
                <s.icon size={22} style={{ color: "#ff5e00" }} />
                {s.title[lang]}
              </h2>
              <p className="text-[1.05rem] mb-4" style={{ color: "#a0a0a5" }}>{s.content[lang]}</p>
              {s.safe && (
                <div className="rounded-r-2xl py-6 px-6 my-5" style={{ background: "rgba(39,201,63,0.05)", borderLeft: "4px solid #27c93f" }}>
                  <p className="text-[1.05rem] font-medium m-0" style={{ color: "#fff" }}>{s.safe[lang]}</p>
                </div>
              )}
              {s.extra && <p className="text-[1.05rem]" style={{ color: "#a0a0a5" }}>{s.extra[lang]}</p>}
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

export default PrivacyPolicy;
