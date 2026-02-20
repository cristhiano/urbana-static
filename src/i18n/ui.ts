export const languages = {
  pt: "Português",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "pt";

export const routes: Record<Lang, Record<string, string>> = {
  pt: {
    sobre: "sobre",
    contato: "contato",
    privacidade: "privacidade",
  },
  en: {
    sobre: "about",
    contato: "contact",
    privacidade: "privacy",
  },
};

export const ui = {
  pt: {
    // Nav
    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.contact": "Contato",
    "nav.privacy": "Privacidade",
    "nav.menu": "Menu",

    // Hero
    "hero.title": "Soluções Digitais para o Mundo Real",
    "hero.subtitle":
      "Desenvolvemos aplicativos móveis e soluções web que transformam ideias em produtos digitais de alto impacto.",
    "hero.cta": "Fale Conosco",

    // Services
    "services.title": "Nossos Serviços",
    "services.subtitle":
      "Oferecemos soluções completas em desenvolvimento digital, do conceito à publicação.",
    "services.mobile.title": "Desenvolvimento Mobile",
    "services.mobile.description":
      "Aplicativos nativos e multiplataforma para iOS e Android, com foco em performance e experiência do usuário.",
    "services.web.title": "Desenvolvimento Web",
    "services.web.description":
      "Sites institucionais, sistemas web e landing pages otimizadas para conversão e velocidade.",
    "services.api.title": "APIs & Integrações",
    "services.api.description":
      "Desenvolvimento de APIs RESTful e integrações com serviços de terceiros para conectar seus sistemas.",
    "services.consulting.title": "Consultoria Técnica",
    "services.consulting.description":
      "Análise de arquitetura, revisão de código e orientação estratégica para projetos de tecnologia.",

    // Company Overview
    "company.title": "Quem Somos",
    "company.description":
      "A Urbana Web Serviços Digitais LTDA é uma empresa brasileira especializada em desenvolvimento de software e soluções digitais. Atuamos com foco em aplicativos móveis, plataformas web e integrações de sistemas, entregando produtos de alta qualidade para clientes de diversos segmentos.",
    "company.description2":
      "Nossa equipe combina experiência técnica com visão de negócios para criar soluções que realmente fazem a diferença. Desde o planejamento até a publicação, acompanhamos cada etapa do projeto para garantir resultados excepcionais.",

    // CTA
    "cta.title": "Pronto para Transformar sua Ideia em Realidade?",
    "cta.subtitle":
      "Entre em contato e descubra como podemos ajudar a desenvolver seu próximo projeto digital.",
    "cta.button": "Entrar em Contato",

    // About Page
    "about.title": "Sobre Nós",
    "about.intro":
      "Conheça a Urbana Web Serviços Digitais LTDA — nossa história, missão e valores.",
    "about.history.title": "Nossa História",
    "about.history.text":
      "A Urbana nasceu da visão de criar soluções digitais que realmente impactam a vida das pessoas. Fundada no Brasil, nossa empresa combina a agilidade de uma startup com a solidez de processos bem definidos para entregar projetos de software com excelência.",
    "about.history.text2":
      "Desde o início, nos dedicamos a entender profundamente as necessidades de cada cliente, oferecendo soluções personalizadas que vão além do código — entregamos valor real de negócio.",
    "about.mission.title": "Missão",
    "about.mission.text":
      "Desenvolver soluções digitais inovadoras que transformem ideias em produtos de alto impacto, promovendo a transformação digital de empresas e empreendedores.",
    "about.values.title": "Valores",
    "about.values.quality": "Qualidade",
    "about.values.quality.text":
      "Código limpo, testes rigorosos e atenção aos detalhes em cada entrega.",
    "about.values.transparency": "Transparência",
    "about.values.transparency.text":
      "Comunicação clara e honesta em todas as etapas do projeto.",
    "about.values.innovation": "Inovação",
    "about.values.innovation.text":
      "Busca constante por tecnologias e abordagens que gerem vantagem competitiva.",
    "about.values.commitment": "Compromisso",
    "about.values.commitment.text":
      "Dedicação total aos prazos, objetivos e sucesso de cada projeto.",

    // Contact Page
    "contact.title": "Contato",
    "contact.subtitle":
      "Entre em contato conosco para discutir seu próximo projeto.",
    "contact.email.label": "E-mail",
    "contact.address.label": "Endereço",
    "contact.address.value": "São Paulo, SP — Brasil",
    "contact.cta": "Enviar E-mail",
    "contact.info": "Informações de Contato",
    "contact.hours.label": "Horário de Atendimento",
    "contact.hours.value": "Segunda a Sexta, 9h às 18h (Horário de Brasília)",

    // Contact Form
    "form.name": "Nome",
    "form.email": "E-mail",
    "form.message": "Mensagem",
    "form.submit": "Enviar Mensagem",
    "form.success": "Mensagem enviada com sucesso! Retornaremos em breve.",
    "form.error": "Erro ao enviar mensagem. Tente novamente.",
    "form.name.placeholder": "Seu nome",
    "form.email.placeholder": "seu@email.com",
    "form.message.placeholder": "Descreva seu projeto ou dúvida...",

    // Footer
    "footer.rights": "Todos os direitos reservados.",
    "footer.company": "Urbana Web Serviços Digitais LTDA",

    // SEO
    "seo.home.title": "Urbana — Soluções Digitais",
    "seo.home.description":
      "Desenvolvemos aplicativos móveis e soluções web que transformam ideias em produtos digitais de alto impacto.",
    "seo.about.title": "Sobre — Urbana",
    "seo.about.description":
      "Conheça a Urbana Web Serviços Digitais LTDA — nossa história, missão e valores.",
    "seo.contact.title": "Contato — Urbana",
    "seo.contact.description":
      "Entre em contato com a Urbana Web Serviços Digitais para discutir seu projeto.",
    "seo.privacy.title": "Política de Privacidade — Urbana",
    "seo.privacy.description":
      "Política de privacidade da Urbana Web Serviços Digitais LTDA.",

    // Language
    "lang.switch": "English",
  },

  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy",
    "nav.menu": "Menu",

    // Hero
    "hero.title": "Digital Solutions for the Real World",
    "hero.subtitle":
      "We develop mobile apps and web solutions that turn ideas into high-impact digital products.",
    "hero.cta": "Get in Touch",

    // Services
    "services.title": "Our Services",
    "services.subtitle":
      "We offer end-to-end digital development solutions, from concept to launch.",
    "services.mobile.title": "Mobile Development",
    "services.mobile.description":
      "Native and cross-platform apps for iOS and Android, focused on performance and user experience.",
    "services.web.title": "Web Development",
    "services.web.description":
      "Institutional websites, web systems, and landing pages optimized for conversion and speed.",
    "services.api.title": "APIs & Integrations",
    "services.api.description":
      "RESTful API development and third-party integrations to connect your systems seamlessly.",
    "services.consulting.title": "Technical Consulting",
    "services.consulting.description":
      "Architecture analysis, code review, and strategic guidance for technology projects.",

    // Company Overview
    "company.title": "Who We Are",
    "company.description":
      "Urbana Web Serviços Digitais LTDA is a Brazilian company specializing in software development and digital solutions. We focus on mobile apps, web platforms, and system integrations, delivering high-quality products for clients across various industries.",
    "company.description2":
      "Our team combines technical expertise with business insight to create solutions that truly make a difference. From planning to launch, we guide every step of the project to ensure exceptional results.",

    // CTA
    "cta.title": "Ready to Turn Your Idea into Reality?",
    "cta.subtitle":
      "Get in touch and discover how we can help develop your next digital project.",
    "cta.button": "Contact Us",

    // About Page
    "about.title": "About Us",
    "about.intro":
      "Learn about Urbana Web Serviços Digitais LTDA — our history, mission, and values.",
    "about.history.title": "Our Story",
    "about.history.text":
      "Urbana was born from the vision of creating digital solutions that truly impact people's lives. Founded in Brazil, our company combines startup agility with well-defined processes to deliver software projects with excellence.",
    "about.history.text2":
      "From the beginning, we have been dedicated to deeply understanding each client's needs, offering customized solutions that go beyond code — we deliver real business value.",
    "about.mission.title": "Mission",
    "about.mission.text":
      "To develop innovative digital solutions that transform ideas into high-impact products, promoting the digital transformation of businesses and entrepreneurs.",
    "about.values.title": "Values",
    "about.values.quality": "Quality",
    "about.values.quality.text":
      "Clean code, rigorous testing, and attention to detail in every delivery.",
    "about.values.transparency": "Transparency",
    "about.values.transparency.text":
      "Clear and honest communication at every stage of the project.",
    "about.values.innovation": "Innovation",
    "about.values.innovation.text":
      "Constant pursuit of technologies and approaches that generate competitive advantage.",
    "about.values.commitment": "Commitment",
    "about.values.commitment.text":
      "Total dedication to deadlines, goals, and the success of every project.",

    // Contact Page
    "contact.title": "Contact",
    "contact.subtitle":
      "Get in touch to discuss your next project.",
    "contact.email.label": "Email",
    "contact.address.label": "Address",
    "contact.address.value": "São Paulo, SP — Brazil",
    "contact.cta": "Send Email",
    "contact.info": "Contact Information",
    "contact.hours.label": "Business Hours",
    "contact.hours.value": "Monday to Friday, 9 AM to 6 PM (Brasília Time)",

    // Contact Form
    "form.name": "Name",
    "form.email": "Email",
    "form.message": "Message",
    "form.submit": "Send Message",
    "form.success": "Message sent successfully! We'll get back to you soon.",
    "form.error": "Failed to send message. Please try again.",
    "form.name.placeholder": "Your name",
    "form.email.placeholder": "you@example.com",
    "form.message.placeholder": "Describe your project or question...",

    // Footer
    "footer.rights": "All rights reserved.",
    "footer.company": "Urbana Web Serviços Digitais LTDA",

    // SEO
    "seo.home.title": "Urbana — Digital Solutions",
    "seo.home.description":
      "We develop mobile apps and web solutions that turn ideas into high-impact digital products.",
    "seo.about.title": "About — Urbana",
    "seo.about.description":
      "Learn about Urbana Web Serviços Digitais LTDA — our history, mission, and values.",
    "seo.contact.title": "Contact — Urbana",
    "seo.contact.description":
      "Get in touch with Urbana Web Serviços Digitais to discuss your project.",
    "seo.privacy.title": "Privacy Policy — Urbana",
    "seo.privacy.description":
      "Privacy policy of Urbana Web Serviços Digitais LTDA.",

    // Language
    "lang.switch": "Português",
  },
} as const;
