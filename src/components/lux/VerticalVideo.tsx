import { useState } from "react";
import { Play } from "lucide-react";
/** Player vertical 9:16 com capa sempre visível antes do play:
 * YouTube usa a thumbnail vertical; vídeo local usa imagem de capa
 * do repositório (poster) e um frame do próprio vídeo (#t=1.5).
 * Área de clique inteira, título fora do vídeo, toca na própria página. */
export function VerticalVideo({ youtubeId, src, poster, title }: { youtubeId?: string; src?: string; poster?: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const capa = (
    <>
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-2xl transition-transform group-hover:scale-105"><Play className="ml-1 h-9 w-9 fill-current" aria-hidden /></span>
      <span className="absolute inset-x-0 bottom-0 p-4 text-center font-display text-sm font-bold uppercase tracking-wide text-white">Toque para assistir</span>
    </>
  );
  return (
    <figure className="mx-auto w-full max-w-[340px] sm:max-w-[380px]">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-accent/50 bg-black shadow-2xl">
        {youtubeId && playing ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`} title={title} allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : youtubeId ? (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Assistir: ${title}`} className="group absolute inset-0 h-full w-full cursor-pointer">
            <img src={`https://i.ytimg.com/vi/${youtubeId}/oardefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" onError={(e) => { e.currentTarget.src = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`; }} />
            {capa}
          </button>
        ) : src && playing ? (
          <video className="absolute inset-0 h-full w-full object-cover" src={src} poster={poster} title={title} controls autoPlay playsInline />
        ) : src ? (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Assistir: ${title}`} className="group absolute inset-0 h-full w-full cursor-pointer">
            {poster ? (<img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />) : null}
            <video className="absolute inset-0 h-full w-full object-cover" src={`${src}#t=1.5`} poster={poster} muted playsInline preload="metadata" aria-hidden tabIndex={-1} />
            {capa}
          </button>
        ) : null}
      </div>
      <figcaption className="mt-3 text-center font-display text-base font-bold text-bone">{title}</figcaption>
    </figure>
  );
}
