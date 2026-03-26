/** Personalize: produto, VSL (YouTube) e domínio. */
export const site = {
  name: "Método Atlas",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://seudominio.com.br",
  title:
    "Assista à aula gratuita e descubra o método para [resultado] | Método Atlas",
  description:
    "Vídeo exclusivo: o passo a passo usado por quem saiu do zero e multiplicou resultados — sem complicar. Assista agora e veja se faz sentido para você.",
  locale: "pt_BR",
  /** ID do vídeo no YouTube (ex.: "abc123" em youtube.com/watch?v=abc123) */
  vsl: {
    /** Troque pelo ID do seu vídeo no YouTube */
    youtubeId: "ScMzIvxBSi4",
    /** Título acessível do iframe e SEO */
    title: "Apresentação do método — aula em vídeo",
  },
  ctaPrimary: {
    label: "Quero garantir minha vaga",
    href: "#contato",
  },
  ctaSecondary: {
    label: "Assistir ao vídeo",
    href: "#video",
  },
  contact: {
    email: "contato@seudominio.com.br",
    phone: "+55 11 99999-0000",
  },
} as const;
