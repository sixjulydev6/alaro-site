/* Alaro Memories: the moments you love, ready to share.
   Text on the left; a fanned stack of three memory cards on the right that spreads out when it scrolls into view.
   Photos: public/images/memories/. */
import {useEffect, useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';

const CARDS = [
  {k: 'l', img: '/images/memories/afternoon-nap.jpg', pos: '50% 50%', title: 'Milo’s afternoon nap', when: 'Sat · 3:05 PM'},
  {k: 'r', img: '/images/memories/grandpa-hug.jpg', pos: '50% 40%', title: 'Hugs with Dadaji', when: 'Fri · 8:40 PM'},
  {k: 'c', img: '/images/memories/first-steps.jpg', pos: '50% 50%', title: 'Meera’s first steps', when: 'Today · 9:12 AM'},
];

export function Memories() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      {threshold: 0.3},
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="memories" aria-labelledby="mem-h">
      <div className="mem-text">
        <p className="mem-eyebrow">Alaro Memories</p>
        <h2 id="mem-h">
          Moments
          <br />
          worth sharing,
          <br />
          ready in a tap
        </h2>
        <p className="mem-body">
          From first steps to a lazy afternoon with the
          <br className="mem-body-break" />
          dog, Alaro automatically saves the best
          <br className="mem-body-break" />
          parts of your day as clips. Send them to the
          <br className="mem-body-break" />
          family group, or post them on Instagram, and
          <br className="mem-body-break" />
          let everyone see what they missed.
        </p>
      </div>
      <div className="mem-stack" aria-hidden="true">
        {CARDS.map((c) => (
          <figure key={c.k} className={`mem-card mem-${c.k}`}>
            <SiteImage src={c.img} alt="" loading="lazy" decoding="async" style={{objectPosition: c.pos}} />
            <figcaption>
              <b>{c.title}</b>
              <small>{c.when}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
