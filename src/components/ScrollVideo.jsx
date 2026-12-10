import { useEffect, useRef, useState } from 'react';

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

/**
 * Pinned section whose video is scrubbed by scroll position.
 * steps: [{ label, title, text }] shown in turn as the video progresses.
 */
export default function ScrollVideo({
  src,
  poster,
  eyebrow,
  heading,
  steps,
  tone = 'navy',
  height = 260,
}) {
  const wrap = useRef(null);
  const video = useRef(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = (e) => setReduced(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    if (reduced) return undefined;
    const el = wrap.current;
    const vid = video.current;
    let target = 0;
    let current = 0;
    let raf = 0;
    let active = false;

    const measure = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      target = clamp(-r.top / span, 0, 1);
    };
    const tick = () => {
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) current = target;
      if (vid.duration) {
        const t = current * (vid.duration - 0.05);
        if (Math.abs(vid.currentTime - t) > 0.02) vid.currentTime = t;
      }
      setProgress(current);
      if (active) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (active) {
        measure();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [reduced]);

  const overlay =
    tone === 'sage'
      ? 'from-[#10281c]/85 via-[#10281c]/45 to-[#10281c]/20'
      : 'from-[#071a2e]/90 via-[#071a2e]/50 to-[#071a2e]/20';
  const activeIdx = clamp(Math.floor(progress * steps.length), 0, steps.length - 1);

  if (reduced) {
    return (
      <section className="bg-navy py-20 text-white">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <img src={poster} alt="" className="aspect-video w-full rounded-2xl object-cover" />
          <div>
            <p className="eyebrow text-white/70">{eyebrow}</p>
            <h2 className="mt-3 text-3xl text-white md:text-4xl">{heading}</h2>
            <ol className="mt-8 space-y-6">
              {steps.map((s) => (
                <li key={s.title}>
                  <h3 className="text-xl text-white">{s.title}</h3>
                  <p className="mt-1 text-white/80">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={wrap} style={{ height: `${height}vh` }} className="relative bg-ink" aria-label={heading}>
      <div className="sticky top-0 flex h-screen min-h-[560px] items-end overflow-hidden">
        <video
          ref={video}
          src={src}
          poster={poster}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r ${overlay}`} />

        <div className="container-x relative z-10 pb-14 pt-28 text-white md:pb-20">
          <div className="max-w-xl">
            <p className="eyebrow text-white/75">{eyebrow}</p>
            <h2 className="mt-3 text-3xl text-white md:text-5xl">{heading}</h2>

            <div className="relative mt-8 min-h-[170px]">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  aria-hidden={i !== activeIdx}
                  className={`absolute inset-x-0 top-0 transition-all duration-500 ${
                    i === activeIdx ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
                  }`}
                >
                  <p className="text-sm font-bold uppercase tracking-widest text-white/70">
                    {String(i + 1).padStart(2, '0')} / {s.label}
                  </p>
                  <h3 className="mt-2 text-2xl text-white md:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-md text-lg text-white/85">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 h-[3px] w-full max-w-xs overflow-hidden rounded-full bg-white/25" aria-hidden="true">
              <div className="h-full origin-left rounded-full bg-white" style={{ transform: `scaleX(${progress})` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
