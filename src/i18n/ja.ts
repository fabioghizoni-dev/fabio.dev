import { calculateAge } from "../scripts/about-me";

export const ja = {
  name: "日本語",
  actions: {
    email: {
      max: "メールアドレスが長すぎます",
      email: "無効なメールアドレスです",
    },
    name: {
      max: "名前が長すぎます",
      min: "名前は2文字以上で入力してください",
    },
    message: {
      max: "メッセージが長すぎます",
      min: "メッセージは10文字以上で入力してください",
    },
  },
  components: {
    aboutMe: {
      me: "me",
      about: "About",
      text: `Hello!! My name is Fábio, I'm ${calculateAge("2005-05-30")} years old, and I live in Manoel Ribas, Paraná - Brazil. I'm a very curious guy who enjoys learning how everything works. That's why I'm passionate about technology, which is a very broad and interesting field. I'm a full-stack developer, creating intuitive and dynamic interfaces with interactivity and accessibility. My main experience is in the web, but I've also developed desktop and mobile applications. I graduated with a degree in Systems Analysis and Development and am now seeking to learn more about various technologies, such as Python, Kotlin, Swift, React Native, and more.`,
    },
    header: {
      openMenu: "メニューを開く",
      navigation: "メインナビゲーション",
      closeMenu: "メニューを閉じる",
      home: "ホーム",
      about: "私について",
      contact: "お問い合わせ",
      returnHome: "ホームへ戻る",
      changeLanguage: "言語を変更",
      changeTheme: "テーマを変更",
    },
    hero: {
      greeting: "私は",
      badge: "フルスタックエンジニア | AIエンジニア",
      available: "募集中",
      cvDownload: "履歴書をダウンロード",
    },
    projects: {
      title: "プロジェクト",
      seeProject: "プロジェクトを見る",
      viewCode: "コードを見る",
      items: {
        renext: {
          title: "Renext",
          description:
            "Renext - モダンなWebサイト、魅力的なコンテンツ、成果につながる戦略を提供するデジタルエージェンシー。",
        },
        jvmPortfolio: {
          title: "JVM Portfolio",
          description:
            "React、アニメーション、ダークテーマを備えたモダンな開発者ポートフォリオ。",
        },
        qrGenerator: {
          title: "QRコードジェネレーター",
          description:
            "色、形、サイズをカスタマイズし、SVGまたはcanvasで保存できるQRツール。",
        },
        gradientGenerator: {
          title: "グラデーションジェネレーター",
          description:
            "ノイズ、複数のカラーストップ、プレビューと書き出しに対応したツール。",
        },
        fabioDev: {
          title: "Fabio Dev",
          description:
            "10言語のi18n、ダークテーマ、SSRを備えたAstroとReactのポートフォリオ。",
        },
        restApi: {
          title: "Tião Carreiro API",
          description:
            "RESTful Laravel API for a music ranking platform, with Sanctum auth, YouTube integration, moderation and Docker.",
        },
        dailyRoutines: {
          title: "Daily Routines",
          description:
            "Personal routines, tasks and study app for desktop, web/PWA and Android, with offline support and account sync.",
        },
        brava: {
          title: "BRAVA",
          description:
            "Digital store for sports culture with catalog, cart, checkout and an admin dashboard for products, orders and stock.",
        },
        astroSauce: {
          title: "astro-sauce",
          description:
            "Open-source CSS-in-JS runtime for Astro: write CSS inside JavaScript, without an SSR dependency.",
        },
      },
    },
    contactMeActive: {
      title: "お問い合わせ",
      subtitle:
        "新しい機会やコラボレーションをいつでも歓迎しています。以下の方法でお気軽にご連絡ください。",
      form: {
        name: "お名前",
        namePlaceholder: "お名前を入力",
        email: "メールアドレス",
        emailPlaceholder: "your.email@example.com",
        message: "メッセージ",
        messagePlaceholder: "メッセージを入力してください...",
        submit: "メッセージを送信",
      },
      social: {
        whatsapp: "Whatsapp",
        instagram: "Instagram",
        github: "Github",
        linkedin: "LinkedIn",
      },
      successTitle: "メールを送信しました！",
      successMessage: "ご連絡ありがとうございます。近日中に返信します。",
      ok: "確認",
    },
    footer: {
      copyright: "© 2025 Fábio Ghizoni. All rights reserved.",
      rights: "All rights reserved. Made with",
    },
  },
  pages: {
    components: {
      title: "Site Components",
      subtitle: "Page still in development",
      description:
        "Page listing the components that were used on this website and in some other projects.",
    },
    curriculum: {
      title: "Curriculum",
      description:
        "Resume page containing all professional and academic information of Fábio Ghizoni",
    },
    gradients: {
      title: "Gradients",
      description:
        "Page for generating custom gradients with various colors and even a noise effect.",
    },
    qr: {
      title: "QR Code Generator",
      description: "Description / Values",
      question: "Are you unsure how it works?",
      clickHere: "Click here",
      howWorksTitle: "How it works",
      howWorksDescription:
        "Generate personalized QR Codes based on parameters provided via URL. You can set data, colors, shapes and even download the result automatically.",
      exampleTitle: "Usage example",
      resultTitle: "Result",
      resultDescription:
        "The QR Code will be generated with the defined parameters and the file meu-qr.png will be downloaded automatically.",
      aboutTitle: "About",
      aboutDescription:
        "This application uses the qr-code-styling library to generate QR Codes with high customization.",
      parametersTitle: "Available parameters",
      parameter: "Parameter",
      type: "Type",
      data: "Text or encoded URL",
      size: "Equal width and height",
      width: "Custom width",
      height: "Custom height",
      margin: "External margin (default: 10)",
      shape: "square, rounded",
      typeFormat: "svg or canvas",
    },
    routes: {
      title: "Routes",
      description:
        "Page listing all routes available on the website for easy navigation.",
    },
    home: {},
  },
  ui: {
    skipToContent: "コンテンツへスキップ",
    modal: {
      title: "Welcome to my website",
      description:
        "This website is still under development, so there may be incomplete information. I thank you for your understanding!",
      animations: "Do you want animations on the site?",
      yes: "Yes",
      no: "No",
      continue: "Continue",
    },
    scrollTop: {
      title: "Scroll to top of page",
    },
    switchLang: {},
    switchTheme: {},
  },
};
