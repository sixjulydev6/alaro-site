const STORAGE_DETAILS = [
  {
    title: 'Clips saved to the cloud',
    description: 'Your camera’s clips are kept online in Alaro Cloud, so you can watch them back in the app.',
    icon: (
      <>
        <path d="M7.5 18.5h9a4 4 0 0 0 .4-8 5 5 0 0 0-9.6-1.1A3.5 3.5 0 0 0 7.5 18.5Z" />
      </>
    ),
  },
  {
    title: 'Event history in the cloud',
    description: '24 hours of snapshots on Free. Standard and Premium keep full event video, for longer on Premium. See the Home and Shop plans for details.',
    icon: (
      <>
        <path d="M3.5 12a8.5 8.5 0 1 0 2.2-5.7L3.5 8.5" />
        <path d="M3.5 4.5v4h4M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: 'Saved moments',
    description: '2 GB on Standard and 20 GB on Premium, for Sweet Memories at home or saved clips at a shop.',
    icon: (
      <>
        <path d="M20.2 8.8c0 4.2-8.2 9.5-8.2 9.5S3.8 13 3.8 8.8a4.2 4.2 0 0 1 8-1.8 4.2 4.2 0 0 1 8.4 1.8Z" />
      </>
    ),
  },
  {
    title: 'Stored in India',
    description: 'Your data is stored locally in India.',
    icon: (
      <>
        <path d="M12 3 19 6v5c0 4.7-3 7.9-7 10-4-2.1-7-5.3-7-10V6l7-3Z" />
        <rect x="9" y="10" width="6" height="5" rx="1" />
        <path d="M10.5 10V8.5a1.5 1.5 0 0 1 3 0V10" />
      </>
    ),
  },
];

export function CartStorage() {
  return (
    <section className="cart-storage" id="storage" aria-labelledby="cart-storage-title">
      <div className="cart-storage-copy">
        <p className="cart-storage-kicker">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.5 18.5h9a4 4 0 0 0 .4-8 5 5 0 0 0-9.6-1.1A3.5 3.5 0 0 0 7.5 18.5Z" />
          </svg>
          Storage
        </p>
        <h2 id="cart-storage-title">Your clips,<br />safe in the cloud.</h2>
        <p className="cart-storage-intro">Clips and memories from your camera are kept in Alaro Cloud, protected and ready to watch back in the app.</p>
      </div>
      <ul className="cart-storage-list">
        {STORAGE_DETAILS.map(({title, description, icon}) => (
          <li key={title}>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">{icon}</svg>
            </i>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
