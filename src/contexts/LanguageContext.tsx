import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "pt" | "en" | "es";

const translations = {
  // Header nav
  nav: {
    home: { pt: "Home", en: "Home", es: "Inicio" },
    presentation: { pt: "Apresentação", en: "Presentation", es: "Presentación" },
    pricing: { pt: "Preços", en: "Pricing", es: "Precios" },
    howItWorks: { pt: "Como funciona", en: "How it works", es: "Cómo funciona" },
  },
  langLabel: { pt: "BR", en: "EN", es: "ES" },
  langModalTitle: { pt: "Selecionar Idioma", en: "Select Language", es: "Seleccionar Idioma" },

  // Hero
  hero: {
    badge: { pt: "Acesso vitalício liberado", en: "Lifetime access unlocked", es: "Acceso vitalicio desbloqueado" },
    heading1: { pt: "Use o Lovable", en: "Use Lovable", es: "Usa Lovable" },
    heading2: { pt: "Infinitamente.", en: "Infinitely.", es: "Infinitamente." },
    subtitle: {
      pt: "Liberte sua criatividade sem barreiras. Nunca mais se preocupe em comprar créditos e desenvolva seus projetos na velocidade da luz.",
      en: "Unleash your creativity without barriers. Never worry about buying credits again and develop your projects at the speed of light.",
      es: "Libera tu creatividad sin barreras. Nunca más te preocupes por comprar créditos y desarrolla tus proyectos a la velocidad de la luz.",
    },
    cta: { pt: "quero lovable infinito", en: "I want unlimited lovable", es: "quiero lovable infinito" },
    social: { pt: "Usado por +2.000 desenvolvedores", en: "Used by +2,000 developers", es: "Usado por +2.000 desarrolladores" },
  },

  // Pricing
  pricing: {
    urgency: {
      pt: "Preço Promocional de Lançamento - Aumentará em breve!",
      en: "Launch Promotional Price - Will increase soon!",
      es: "Precio Promocional de Lanzamiento - ¡Aumentará pronto!",
    },
    title: { pt: "Tudo o que recebes...", en: "Everything you get...", es: "Todo lo que recibes..." },
    subtitle: {
      pt: "Domina o desenvolvimento com IA sem limites e nunca mais gaste créditos.",
      en: "Master AI development without limits and never spend credits again.",
      es: "Domina el desarrollo con IA sin límites y nunca más gastes créditos.",
    },
    bestSeller: { pt: "Mais Vendido", en: "Best Seller", es: "Más Vendido" },
    free: { pt: "Grátis", en: "Free", es: "Gratis" },
    bonus: { pt: "Bónus", en: "Bonus", es: "Bonus" },
    planNames: {
      tester: { pt: "Tester", en: "Tester", es: "Tester" },
      espartano: { pt: "Espartano", en: "Spartan", es: "Espartano" },
      soldado: { pt: "Soldado", en: "Soldier", es: "Soldado" },
    },
    plans: {
      tester: {
        duration: { pt: "Ideal para o teu primeiro MVP", en: "Ideal for your first MVP", es: "Ideal para tu primer MVP" },
        cta: { pt: "Quero testar agora", en: "I want to test now", es: "Quiero probar ahora" },
        benefits: {
          pt: ["Créditos ilimitados (24h)", "IA Prompt Master", "Projetos Infinitos", "Suporte 24h"],
          en: ["Unlimited credits (24h)", "AI Prompt Master", "Infinite Projects", "24h Support"],
          es: ["Créditos ilimitados (24h)", "IA Prompt Master", "Proyectos Infinitos", "Soporte 24h"],
        },
      },
      espartano: {
        duration: { pt: "Acesso Vitalício Sparta Hub", en: "Sparta Hub Lifetime Access", es: "Acceso Vitalicio Sparta Hub" },
        anchor: { pt: "Valor de Mercado: USD 1.500", en: "Market Value: USD 1,500", es: "Valor de Mercado: USD 1.500" },
        cashInfo: { pt: "ou USD 500 à vista", en: "or USD 500 one-time", es: "o USD 500 al contado" },
        cta: { pt: "Garantir Vitalício", en: "Get Lifetime", es: "Obtener Vitalicio" },
        licenseWarning: { pt: "Apenas 100 licenças vitalícias disponíveis", en: "Only 100 Lifetime licenses available", es: "Solo 100 licencias vitalicias disponibles" },
        benefits: {
          pt: ["Sparta Hub Vitalício", "Créditos Ilimitados (24h)", "IA Prompt Master", "Projetos Infinitos", "Acesso a comunidade de desenvolvedores", "Suporte Prioritário"],
          en: ["Sparta Hub Lifetime", "Unlimited Credits (24h)", "AI Prompt Master", "Infinite Projects", "Developer community access", "Priority Support"],
          es: ["Sparta Hub Vitalicio", "Créditos Ilimitados (24h)", "IA Prompt Master", "Proyectos Infinitos", "Acceso a comunidad de desarrolladores", "Soporte Prioritario"],
        },
      },
      soldado: {
        duration: { pt: "Assinatura Mensal Recorrente", en: "Monthly Recurring Subscription", es: "Suscripción Mensual Recurrente" },
        cta: { pt: "Assinar Mensal", en: "Subscribe Monthly", es: "Suscribirse Mensual" },
        benefits: {
          pt: ["Créditos Ilimitados (30 dias)", "IA Prompt Master", "Projetos Infinitos", "Acesso a comunidade de desenvolvedores", "Suporte 24h"],
          en: ["Unlimited Credits (30 days)", "AI Prompt Master", "Infinite Projects", "Developer community access", "24h Support"],
          es: ["Créditos Ilimitados (30 días)", "IA Prompt Master", "Proyectos Infinitos", "Acceso a comunidad de desarrolladores", "Soporte 24h"],
        },
      },
    },
  },

  // Arsenal
  arsenal: {
    title: { pt: "Inicie o seu Arsenal", en: "Start your Arsenal", es: "Inicia tu Arsenal" },
    steps: [
      {
        title: { pt: "Escolha o seu nível", en: "Choose your level", es: "Elige tu nivel" },
        description: {
          pt: "Selecione entre o acesso temporário para testes rápidos ou o domínio vitalício do ecossistema Sparta Hub.",
          en: "Choose between temporary access for quick tests or lifetime dominion of the Sparta Hub ecosystem.",
          es: "Selecciona entre el acceso temporal para pruebas rápidas o el dominio vitalicio del ecosistema Sparta Hub.",
        },
      },
      {
        title: { pt: "Ativação Segura", en: "Secure Activation", es: "Activación Segura" },
        description: {
          pt: "Processamento criptografado instantâneo. Em poucos segundos, a sua chave de elite é gerada e enviada.",
          en: "Instant encrypted processing. In seconds, your elite key is generated and sent.",
          es: "Procesamiento encriptado instantáneo. En segundos, tu clave élite es generada y enviada.",
        },
      },
      {
        title: { pt: "Instalação da Frota", en: "Fleet Installation", es: "Instalación de la Flota" },
        description: {
          pt: "Baixe a nossa extensão proprietária e conecte-se à nossa infraestrutura ilimitada de tokens em um clique.",
          en: "Download our proprietary extension and connect to our unlimited token infrastructure in one click.",
          es: "Descarga nuestra extensión propietaria y conéctate a nuestra infraestructura ilimitada de tokens en un clic.",
        },
      },
      {
        title: { pt: "Domínio Total", en: "Total Dominion", es: "Dominio Total" },
        description: {
          pt: "Desenvolva, teste e publique aplicações complexas sem nunca mais olhar para contadores de créditos.",
          en: "Develop, test and publish complex applications without ever looking at credit counters again.",
          es: "Desarrolla, prueba y publica aplicaciones complejas sin volver a mirar contadores de créditos.",
        },
      },
    ],
  },

  // Reviews
  reviews: {
    title: { pt: "Comunidade de Elite", en: "Elite Community", es: "Comunidad de Élite" },
    row1: [
      {
        text: {
          pt: "\"O Sparta Hub é a única solução que realmente aguenta o tranco de projetos enterprise sem limites falsos.\"",
          en: "\"Sparta Hub is the only solution that truly handles enterprise projects without fake limits.\"",
          es: "\"Sparta Hub es la única solución que realmente aguanta proyectos enterprise sin límites falsos.\"",
        },
      },
      {
        text: {
          pt: "\"O ROI foi instantâneo. Parei de pagar APIs caríssimas e centralizei tudo aqui. A velocidade é absurda.\"",
          en: "\"The ROI was instant. I stopped paying expensive APIs and centralized everything here. The speed is insane.\"",
          es: "\"El ROI fue instantáneo. Dejé de pagar APIs carísimas y lo centralicé todo aquí. La velocidad es absurda.\"",
        },
      },
      {
        text: {
          pt: "\"A liberdade de errar e iterar sem medo de gastar tokens mudou completamente a qualidade do meu código.\"",
          en: "\"The freedom to fail and iterate without fear of spending tokens completely changed my code quality.\"",
          es: "\"La libertad de equivocarse e iterar sin miedo a gastar tokens cambió completamente la calidad de mi código.\"",
        },
      },
    ],
    row2: [
      {
        text: {
          pt: "\"Já testei de tudo, mas a estabilidade dessa infraestrutura militar é o que nos mantém aqui. Recomendado.\"",
          en: "\"I've tested everything, but the stability of this military infrastructure is what keeps us here. Recommended.\"",
          es: "\"Ya probé de todo, pero la estabilidad de esta infraestructura militar es lo que nos mantiene aquí. Recomendado.\"",
        },
      },
      {
        text: {
          pt: "\"Lançar MVPs ficou ridiculamente barato. O plano vitalício é, sem dúvida, o melhor negócio do ano.\"",
          en: "\"Launching MVPs became ridiculously cheap. The lifetime plan is, without a doubt, the best deal of the year.\"",
          es: "\"Lanzar MVPs se volvió ridículamente barato. El plan vitalicio es, sin duda, el mejor negocio del año.\"",
        },
      },
      {
        text: {
          pt: "\"A comunidade secreta no Discord vale tanto quanto a ferramenta. Networking com quem realmente constrói.\"",
          en: "\"The secret Discord community is worth as much as the tool itself. Networking with people who actually build.\"",
          es: "\"La comunidad secreta en Discord vale tanto como la herramienta. Networking con quienes realmente construyen.\"",
        },
      },
    ],
  },

  // WhySparta
  whySparta: {
    title1: { pt: "Porquê o", en: "Why", es: "¿Por qué" },
    title2: { pt: "?", en: "?", es: "?" },
    subtitle: {
      pt: "Toda a potência de IA condensada numa única infraestrutura de elite.",
      en: "All AI power condensed into a single elite infrastructure.",
      es: "Todo el poder de IA condensado en una única infraestructura de élite.",
    },
    modules: {
      unlimitedTokens: {
        title: { pt: "Tokens Ilimitados", en: "Unlimited Tokens", es: "Tokens Ilimitados" },
        description: {
          pt: "A primeira arquitetura proprietária que remove completamente os contadores. Desenvolva software complexo sem interrupções, sem limites de API e sem taxas extras.",
          en: "The first proprietary architecture that completely removes counters. Develop complex software without interruptions, API limits or extra fees.",
          es: "La primera arquitectura propietaria que elimina completamente los contadores. Desarrolla software complejo sin interrupciones, sin límites de API y sin tarifas extras.",
        },
      },
      exclusiveSystem: {
        title: { pt: "Sistema Exclusivo", en: "Exclusive System", es: "Sistema Exclusivo" },
        description: {
          pt: "Camada inteligente de processamento que garante estabilidade militar e latência zero para os seus projetos.",
          en: "Intelligent processing layer that guarantees military stability and zero latency for your projects.",
          es: "Capa inteligente de procesamiento que garantiza estabilidad militar y latencia cero para tus proyectos.",
        },
      },
      uniquePrice: {
        title: { pt: "Preço Único", en: "One-Time Price", es: "Precio Único" },
        description: {
          pt: "Esqueça as assinaturas. Pague uma vez, domine para sempre. ROI garantido no primeiro mês de uso intenso.",
          en: "Forget subscriptions. Pay once, dominate forever. Guaranteed ROI in the first month of intensive use.",
          es: "Olvídate de las suscripciones. Paga una vez, domina para siempre. ROI garantizado en el primer mes de uso intenso.",
        },
      },
      eliteCommunity: {
        title: { pt: "Comunidade de Elite", en: "Elite Community", es: "Comunidad de Élite" },
        description: {
          pt: "Networking direto com os 1% que estão a moldar o futuro do desenvolvimento com IA.",
          en: "Direct networking with the 1% who are shaping the future of AI development.",
          es: "Networking directo con el 1% que está moldeando el futuro del desarrollo con IA.",
        },
      },
      promptEngine: {
        title: { pt: "Prompt Engine", en: "Prompt Engine", es: "Prompt Engine" },
        description: {
          pt: "Ferramentas integradas para refinar, automatizar e escalar a sua produtividade criativa.",
          en: "Integrated tools to refine, automate and scale your creative productivity.",
          es: "Herramientas integradas para refinar, automatizar y escalar tu productividad creativa.",
        },
      },
    },
    liveInfra: { pt: "Live Infrastructure", en: "Live Infrastructure", es: "Live Infrastructure" },
  },

  // FAQ
  faq: {
    label: { pt: "FAQ", en: "FAQ", es: "FAQ" },
    title1: { pt: "Dúvidas", en: "Common", es: "Preguntas" },
    title2: { pt: "comuns", en: "Questions", es: "frecuentes" },
    items: [
      {
        question: { pt: "A extensão Chat PRO é segura?", en: "Is the Chat PRO extension safe?", es: "¿Es segura la extensión Chat PRO?" },
        answer: {
          pt: "Sim! Nossa extensão é 100% segura e não viola nenhum termo de uso. Ela funciona como uma camada adicional que otimiza o uso do chat sem afetar sua conta.",
          en: "Yes! Our extension is 100% safe and does not violate any terms of use. It works as an additional layer that optimizes chat usage without affecting your account.",
          es: "¡Sí! Nuestra extensión es 100% segura y no viola ningún término de uso. Funciona como una capa adicional que optimiza el uso del chat sin afectar tu cuenta.",
        },
      },
      {
        question: { pt: "Posso parcelar a compra?", en: "Can I pay in installments?", es: "¿Puedo pagar en cuotas?" },
        answer: {
          pt: "Sim! Aceitamos cartão de crédito em até 12x e também Pix à vista com desconto adicional.",
          en: "Yes! We accept credit cards in up to 12 installments and also instant payment with additional discount.",
          es: "¡Sí! Aceptamos tarjeta de crédito en hasta 12 cuotas y también pago instantáneo con descuento adicional.",
        },
      },
      {
        question: { pt: "Qual a garantia oferecida?", en: "What guarantee is offered?", es: "¿Qué garantía se ofrece?" },
        answer: {
          pt: "Oferecemos garantia de 7 dias para todos os produtos. Se não ficar satisfeito, devolvemos 100% do seu dinheiro sem burocracia.",
          en: "We offer a 7-day guarantee for all products. If you're not satisfied, we refund 100% of your money with no hassle.",
          es: "Ofrecemos garantía de 7 días para todos los productos. Si no estás satisfecho, devolvemos el 100% de tu dinero sin burocracia.",
        },
      },
      {
        question: { pt: "Como ativo a extensão PRO?", en: "How do I activate the PRO extension?", es: "¿Cómo activo la extensión PRO?" },
        answer: {
          pt: "Após a compra, você recebe um link de download e um código de ativação. A instalação leva menos de 2 minutos e funciona em Chrome, Edge e Firefox.",
          en: "After purchase, you receive a download link and an activation code. Installation takes less than 2 minutes and works on Chrome, Edge and Firefox.",
          es: "Después de la compra, recibes un enlace de descarga y un código de activación. La instalación toma menos de 2 minutos y funciona en Chrome, Edge y Firefox.",
        },
      },
    ],
  },
} as const;

type Translations = typeof translations;

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("pt");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
