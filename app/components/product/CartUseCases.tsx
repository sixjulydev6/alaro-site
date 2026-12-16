import {useState} from 'react';

const USE_CASES = [
  {
    id: 'pets',
    label: 'Pet Care',
    caption: 'Your pets, looked after even when you’re away.',
    image: '/fhp/32-ddedf5fa65.jpg',
    alt: 'A dog relaxing at home with its family',
  },
  {
    id: 'baby',
    label: 'Baby Care',
    caption: 'You’ll hear the cry, even three rooms away.',
    image: '/images/k5-cry.jpg',
    alt: 'A baby resting in a cot',
  },
  {
    id: 'elder',
    label: 'Elder Care',
    caption: 'The moment someone falls, the right people know.',
    image: '/images/k5-fall.jpg',
    alt: 'An older adult at home',
  },
  {
    id: 'kids',
    label: 'Kids',
    caption: 'Know your kids are safe, even with the nanny.',
    image: '/videos/kids-play.jpg',
    alt: 'Children playing together at home',
  },
];

const BUSINESS_CASES = [
  {
    id: 'attendance',
    label: 'Attendance',
    caption: 'Track your staff’s attendance.',
    image: '/images/uc-staff-cafe-2.png',
    alt: 'Staff working in a cafe',
  },
  {
    id: 'customers',
    label: 'Customers',
    caption: 'Your regular customer walks in, and you know.',
    image: '/images/uc-regular-salon.webp',
    alt: 'A regular customer visiting a salon',
  },
  {
    id: 'night-alarm',
    label: 'Night Alarm',
    caption: 'Shop closed. Night alarm on.',
    image: '/images/uc-breakin-jewellery.webp',
    alt: 'A shop monitored after closing',
  },
  {
    id: 'blocklist',
    label: 'Blocklist',
    caption: 'Know when a blocklisted person walks in.',
    image: '/images/uc-entry.webp',
    alt: 'A customer entering a shop',
  },
];

export function CartUseCases() {
  const [audience, setAudience] = useState<'family' | 'business'>('family');
  const useCases = audience === 'family' ? USE_CASES : BUSINESS_CASES;

  return (
    <section className="cart-use-cases" id="use-cases" aria-labelledby="cart-use-cases-title">
      <div className="cart-use-cases-header">
        <h2 id="cart-use-cases-title">For the people and places you love.</h2>
        <div className="cart-use-cases-toggle" role="group" aria-label="Choose who Alaro is for">
          <button type="button" aria-pressed={audience === 'family'} className={audience === 'family' ? 'on' : undefined} onClick={() => setAudience('family')}>
            For Family
          </button>
          <button type="button" aria-pressed={audience === 'business'} className={audience === 'business' ? 'on' : undefined} onClick={() => setAudience('business')}>
            For Business
          </button>
        </div>
      </div>
      <div className={`cart-use-cases-grid ${audience === 'business' ? 'is-business' : ''}`}>
        {useCases.map(({id, label, caption, image, alt}) => (
            <article className={`cart-use-case cart-use-case-${id}`} key={id}>
              <img src={image} alt={alt} loading="lazy" decoding="async" />
              <span className="cart-use-case-label">{label}</span>
              <p>{caption}</p>
            </article>
          ))}
      </div>
    </section>
  );
}
