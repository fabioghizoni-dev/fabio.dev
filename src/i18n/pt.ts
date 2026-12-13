import { calculateAge } from "../scripts/about-me";

export const pt = {
  name: "Português",
  actions: {
    email: {
      max: "E-mail muito longo",
      email: "Endereço de e-mail inválido",
    },
    name: {
      max: "Nome muito longo",
      min: "O nome deve ter pelo menos 2 caracteres",
    },
    message: {
      max: "Mensagem muito longa",
      min: "A mensagem deve ter pelo menos 10 caracteres",
    },
  },
  components: {
    aboutMe: {
      me: "mim",
      about: "Sobre",
      text: `Olá!! Meu nome é Fábio, tenho ${calculateAge("2005-05-30")} anos e moro em Manoel Ribas, Paraná – Brasil. Sou uma pessoa muito curiosa e adoro aprender como as coisas funcionam. Por isso sou apaixonado por tecnologia, uma área muito ampla e fascinante. Sou um desenvolvedor full-stack, criando interfaces intuitivas e dinâmicas com interatividade e acessibilidade. Minha principal experiência é no desenvolvimento web, mas também já construí aplicações desktop e mobile. Sou graduado em Análise e Desenvolvimento de Sistemas e agora estou buscando aprender mais sobre diversas tecnologias como Python, Kotlin, Swift, React Native e outras.`,
    },
    header: {
      openMenu: "Abrir menu",
      navigation: "Navegação principal",
      closeMenu: "Fechar menu",
      home: "Início",
      about: "Sobre",
      contact: "Contato",
      returnHome: "Voltar para página inicial",
      changeLanguage: "Mudar idioma",
      changeTheme: "Mudar tema",
    },
    hero: {
      greeting: "Olá, eu sou",
      badge: "Engenheiro Full Stack | Engenheiro de IA",
      available: "Disponível",
      cvDownload: "Baixar CV",
    },
    projects: {
      title: "Projetos",
      seeProject: "Ver projeto",
      viewCode: "Ver código",
      items: {
        renext: {
          title: "Renext",
          description:
            "Renext - Agência digital para criação de sites modernos, conteúdo que engaja e estratégias que convertem.",
        },
        jvmPortfolio: {
          title: "Portfólio JVM",
          description:
            "Portfólio moderno e responsivo para desenvolvedor, criado com React, animações, tema escuro e UI limpa.",
        },
        qrGenerator: {
          title: "Gerador de QR Code",
          description:
            "Ferramenta personalizável para gerar QR Codes com cores, formas, tamanhos e downloads em SVG ou canvas.",
        },
        gradientGenerator: {
          title: "Gerador de Gradientes",
          description:
            "Ferramenta interativa com ruído, múltiplas paradas de cor, visualização em tempo real e exportação.",
        },
        fabioDev: {
          title: "Fabio Dev",
          description:
            "Portfólio pessoal em Astro e React com i18n para 10 idiomas, tema escuro e renderização no servidor.",
        },
        restApi: {
          title: "API Tião Carreiro",
          description:
            "API RESTful em Laravel para uma plataforma de ranking musical, com Sanctum, integração com YouTube, moderação e Docker.",
        },
        dailyRoutines: {
          title: "Daily Routines",
          description:
            "Aplicativo pessoal de rotinas, tarefas e estudos para desktop, web/PWA e Android, com suporte offline e sincronização entre contas.",
        },
        brava: {
          title: "BRAVA",
          description:
            "Loja digital de cultura esportiva com vitrine, carrinho, checkout e painel administrativo de produtos, pedidos e estoque.",
        },
        astroSauce: {
          title: "astro-sauce",
          description:
            "Runtime open-source de CSS-in-JS para Astro: escreva CSS dentro do JavaScript, sem depender de SSR.",
        },
      },
    },
    contactMeActive: {
      title: "Entre em contato",
      subtitle:
        "Estou sempre aberto a novas oportunidades e colaborações. Sinta-se à vontade para entrar em contato comigo através de qualquer um dos canais abaixo.",
      form: {
        name: "Seu nome",
        namePlaceholder: "Seu nome aqui",
        email: "Seu e-mail",
        emailPlaceholder: "seu.email@exemplo.com",
        message: "Sua mensagem",
        messagePlaceholder: "Escreva sua mensagem aqui...",
        submit: "Enviar mensagem",
      },
      social: {
        whatsapp: "Whatsapp",
        instagram: "Instagram",
        github: "Github",
        linkedin: "LinkedIn",
      },
      successTitle: "E-mail enviado com sucesso!",
      successMessage: "Obrigado pelo contato. Responderei em breve.",
      ok: "Ok",
    },
    footer: {
      copyright: "© 2025 Fábio Ghizoni. Todos os direitos reservados.",
      rights: "Todos os direitos reservados. Feito com",
    },
  },
  pages: {
    components: {
      title: "Componentes do Site",
      subtitle: "Página ainda em desenvolvimento",
      description:
        "Página listando os componentes que foram usados neste site e em alguns outros projetos.",
    },
    curriculum: {
      title: "Currículo",
      description:
        "Página de currículo contendo todas as informações profissionais e acadêmicas de Fábio Ghizoni",
    },
    gradients: {
      title: "Gradientes",
      description:
        "Página para gerar gradientes personalizados com várias cores e até efeito de ruído.",
    },
    qr: {
      title: "Gerador de QR Code",
      description: "Descrição / Valores",
      question: "Está em dúvida de como funciona?",
      clickHere: "Clique aqui",
      howWorksTitle: "Como funciona",
      howWorksDescription:
        "Gere QR Codes personalizados com base nos parâmetros fornecidos via URL. Você pode definir dados, cores, formas e até baixar o resultado automaticamente.",
      exampleTitle: "Exemplo de uso",
      resultTitle: "Resultado",
      resultDescription:
        "O QR Code será gerado com os parâmetros definidos e o arquivo meu-qr.png será baixado automaticamente.",
      aboutTitle: "Sobre",
      aboutDescription:
        "Esta aplicação usa a biblioteca qr-code-styling para gerar QR Codes com alta personalização.",
      parametersTitle: "Parâmetros disponíveis",
      parameter: "Parâmetro",
      type: "Tipo",
      data: "Texto ou URL codificada",
      size: "Largura e altura iguais",
      width: "Largura personalizada",
      height: "Altura personalizada",
      margin: "Margem externa (padrão: 10)",
      shape: "quadrado (square), arredondado (rounded)",
      typeFormat: "svg ou canvas",
    },
    routes: {
      title: "Rotas",
      description:
        "Página listando todas as rotas disponíveis no site para fácil navegação.",
    },
    home: {},
  },
  ui: {
    skipToContent: "Pular para o conteúdo",
    modal: {
      title: "Bem-vindo ao meu site",
      description:
        "Este site ainda está em desenvolvimento, então pode haver informações incompletas. Agradeço sua compreensão!",
      animations: "Você quer animações no site?",
      yes: "Sim",
      no: "Não",
      continue: "Continuar",
    },
    scrollTop: {
      title: "Rolar para o topo da página",
    },
    switchLang: {},
    switchTheme: {},
  },
};
