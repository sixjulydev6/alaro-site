import {forwardRef, useEffect, useImperativeHandle, useRef, type VideoHTMLAttributes} from 'react';

type Source = {src: string; type?: string};

export type AutoplayVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src' | 'autoPlay'> & {
  /** An HLS stream (.m3u8, e.g. a Bunny Stream playlist URL) or a plain file URL. */
  src?: string;
  /** Plain file sources, tried in order (used when there is no HLS URL, or as the fallback). */
  sources?: Source[];
  poster?: string;
  /** How much of the video must be on screen before it plays (0..1). */
  threshold?: number;
  rootMargin?: string;
};

const isHls = (url?: string) => !!url && /\.m3u8(\?|$)/i.test(url);

/**
 * A muted, looping, inline video that only plays while it is on screen.
 * - preload="none" and a poster: nothing downloads until it scrolls into view.
 * - HLS: Safari plays .m3u8 natively; other browsers load hls.js on demand.
 * - Respects prefers-reduced-motion (stays on the poster).
 */
export const AutoplayVideo = forwardRef<HTMLVideoElement, AutoplayVideoProps>(function AutoplayVideo(
  {src, sources = [], poster, threshold = 0.15, rootMargin = '120px 0px', ...rest},
  forwarded,
) {
  const ref = useRef<HTMLVideoElement>(null);
  useImperativeHandle(forwarded, () => ref.current as HTMLVideoElement);

  const sourcesKey = sources.map((s) => s.src).join("|");
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let hls: {destroy(): void} | null = null;
    let attached = false;
    let cancelled = false;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const attach = async () => {
      if (attached) return;
      attached = true;
      if (isHls(src)) {
        if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = src!;
        } else {
          const {default: Hls} = await import('hls.js');
          if (cancelled) return;
          if (Hls.isSupported()) {
            const h = new Hls({capLevelToPlayerSize: true, startLevel: -1});
            h.loadSource(src!);
            h.attachMedia(video);
            hls = h;
          } else if (sources[0]) {
            video.src = sources[0].src;
          }
        }
      } else if (src) {
        video.src = src;
      } else {
        video.load(); // <source> children
      }
    };

    const play = async () => {
      if (reduce.matches) return;
      await attach();
      if (cancelled) return;
      video.play().catch(() => {});
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play();
        else video.pause();
      },
      {threshold, rootMargin},
    );
    io.observe(video);
    return () => {
      cancelled = true;
      io.disconnect();
      video.pause();
      hls?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, sourcesKey, threshold, rootMargin]);

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={poster} {...rest}>
      {!src && sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
    </video>
  );
});
