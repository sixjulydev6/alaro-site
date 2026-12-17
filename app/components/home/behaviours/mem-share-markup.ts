/* Alaro Memories: the section's markup, as on the reference site (alaro-home.vercel.app, #mem-share).
   Rendered once as static HTML; ./mem-share.ts brings it to life. */
export const MEM_SHARE_HTML = `
  <div class="ms-in">
    <div class="ms-copy">
      <p class="ms-eye">Alaro Memories</p>
      <h2 id="ms-h">Moments worth sharing, ready in a tap</h2>
      <p class="ms-lede">From first steps to a lazy afternoon with the dog, Alaro automatically saves the best parts of your day as clips. Send them to the family group, or post them on Instagram, and let everyone see what they missed.</p>
    </div>
    <div class="ms-stage" id="ms-stage">
      <figure class="ms-card" data-slot="0" data-k="family">
        <img src="/images/home-nursery.jpg" alt="A toddler pulling herself up at the side of her cot in a sunlit nursery" loading="lazy" decoding="async">
        <figcaption><b>Meera's first steps</b><small>Today · 9:12 AM</small></figcaption>
        <button type="button" class="ms-sh" aria-label="Share Meera's first steps"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M8 11H6.5A1.5 1.5 0 0 0 5 12.5v6A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5H16"/></svg></button>
      </figure>
      <figure class="ms-card" data-slot="1" data-k="grandpa">
        <img data-ms-wa-photo alt="A boy and a girl hugging their grandfather at home while the family looks on from the dining table" loading="lazy" decoding="async" src="/images/memories/grandpa-share.avif"><figcaption><b>A special moment with Grandpa</b><small>Yesterday · 6:40 PM</small></figcaption>
        <button type="button" class="ms-sh" aria-label="Share A special moment with Grandpa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M8 11H6.5A1.5 1.5 0 0 0 5 12.5v6A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5H16"/></svg></button>
      </figure>
      <figure class="ms-card" data-slot="2" data-k="pet">
        <video muted loop playsinline autoplay preload="metadata" src="/videos/pet-follow.mp4" aria-label="Milo playing in the living room"></video>
        <figcaption><b>Milo's afternoon adventures</b><small>Sat · 3:05 PM</small></figcaption>
        <button type="button" class="ms-sh" aria-label="Share Milo's afternoon adventures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M8 11H6.5A1.5 1.5 0 0 0 5 12.5v6A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5H16"/></svg></button>
      </figure>

      <!-- share options for the selected memory (a prototype: nothing is sent or posted anywhere) -->
      <div class="ms-pop" id="ms-pop" role="group" aria-label="Share this memory">
        <p aria-hidden="true">Share to</p>
        <button type="button" class="ms-po ig" data-go="ig"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none"/></svg></i>Instagram</button>
        <button type="button" class="ms-po wa" data-go="wa"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4a8.6 8.6 0 0 0-7.4 13l-1.1 4.2 4.3-1.1A8.6 8.6 0 1 0 12 3.4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.2 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.6.7c-.1.1-.2.3-.1.5.7 1.2 1.7 2.1 2.9 2.7.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.3.2.3.4 0 .5-.2 1.2-.7 1.6-.5.4-1.4.7-2.6.3-1.6-.5-3.3-1.7-4.5-3.3-.9-1.2-1.3-2.4-1.3-3.3 0-.9.5-1.6.5-1.6z" fill="currentColor"/></svg></i>WhatsApp</button>
      </div>
      <i class="ms-cur" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5.5 3.2v15.6c0 .5.6.8 1 .4l3.7-3.6 2.4 5.6c.2.4.6.5 1 .4l2-.9c.4-.2.5-.6.4-1l-2.4-5.5h5.2c.5 0 .8-.6.4-1L6.5 2.8c-.4-.4-1-.1-1 .4Z"/></svg><span></span></i>

      <!-- share flow: a prototype only; nothing is sent or posted anywhere -->
      <div class="ms-ov" id="ms-ov" data-v="" role="dialog" aria-modal="true" aria-label="Share this memory (demo)">
        <div class="ms-dim" data-close></div>
        <div class="ms-story" aria-label="Instagram Story preview (demo)">
          <div class="ms-frame">
            <span data-media="story"></span>
            <div class="ms-bars"><i><b></b></i><i><b></b></i></div>
            <div class="ms-who"><i><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3.2c.5 4.3 3.9 7.7 8.2 8.2-4.3.5-7.7 3.9-8.2 8.2-.5-4.3-3.9-7.7-8.2-8.2 4.3-.5 7.7-3.9 8.2-8.2Z"/></svg></i>Your story <small>Now</small></div>
            <div class="ms-stk"><span data-t="title">Meera's first steps</span><small>from alaro Memories</small></div>
            <svg class="ms-ring" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="ms-ig-g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEC85A"/><stop offset=".5" stop-color="#E3336E"/><stop offset="1" stop-color="#9A3AC8"/></linearGradient></defs><circle class="bg" cx="50" cy="50" r="46"/><circle class="fg" cx="50" cy="50" r="46"/></svg>
            <div class="ms-post"><button type="button" class="close" data-close aria-label="Close preview"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 2l8 8M10 2 2 10"/></svg></button><button type="button" class="yours" data-post="ig"><i></i>Your story</button></div>
          </div>
        </div>

        <div class="ms-wa" aria-label="WhatsApp share preview (demo)">
          <div class="ms-wa-top"><span class="av">F</span><div><b>Family</b><small>Mom, Papa, Priya, You</small></div></div>
          <div class="ms-wa-chat">
            <p class="in">Any new pictures today? 🙂<small>10:02 AM</small></p>
            <div class="ms-wa-msg"><div class="pic"><span data-media="wa"></span></div><p data-t="title">Meera's first steps</p><small>Now <svg viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6l3 3 6-7M6 8.5l.5.5 6-7"/></svg></small></div>
          </div>
          <div class="ms-wa-comp">
            <div class="pv"><span data-media="wacomp"></span><span>Sending to Family</span></div>
            <div class="ms-wa-bar"><button type="button" class="close" data-close aria-label="Close preview"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 2l8 8M10 2 2 10"/></svg></button><p data-t="title">Meera's first steps</p><button type="button" data-post="wa" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12 2-12 2z"/></svg></button></div>
          </div>
        </div>

        <p class="ms-toast" role="status" aria-live="polite"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span>Shared to Instagram</span><small class="ms-dm">Demo</small></p>
      </div>
    </div>
  </div>
`;
