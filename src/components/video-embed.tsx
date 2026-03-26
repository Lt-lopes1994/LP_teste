"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  youtubeId: string;
  title: string;
};

export function VideoEmbed({ youtubeId, title }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showIframe, setShowIframe] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setShowIframe(true);
      },
      { rootMargin: "120px", threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const embedSrc = `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&playsinline=1`;

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden rounded-2xl bg-stone-900 shadow-xl ring-1 ring-stone-200"
    >
      {showIframe ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={embedSrc}
          title={title}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-stone-800 to-stone-950 px-6 text-center"
          aria-hidden
        >
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-3xl text-white backdrop-blur-sm motion-safe:animate-[pulse-soft_2.5s_ease-in-out_infinite] motion-reduce:animate-none">
            ▶
          </span>
          <p className="max-w-xs text-sm text-stone-400">
            O vídeo carrega ao rolar até aqui — carregamento otimizado.
          </p>
        </div>
      )}
    </div>
  );
}
