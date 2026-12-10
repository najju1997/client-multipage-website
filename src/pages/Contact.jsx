import Icon from '../components/Icons';
import Map from '../components/Map';
import Seo from '../components/Seo';
import useReveal from '../components/useReveal';
import { ADDRESS_LINES, BOOKING_URL, EMAIL, PHONE_DISPLAY, PHONE_HREF } from '../config';

export default function Contact() {
  useReveal();
  const cards = [
    { icon: 'pin', title: 'Address', body: ADDRESS_LINES.join(', ') },
    { icon: 'phone', title: 'Phone', body: PHONE_DISPLAY, href: PHONE_HREF },
    { icon: 'mail', title: 'Email', body: EMAIL, href: `mailto:${EMAIL}` },
  ];
  return (
    <>
      <Seo title="Contact and Location" description="Contact Everest Physiotherapy at Cranstoun Hall, Pathhead, Midlothian EH37 5RF. Phone 07939 195465. Book an appointment or ask about classes." path="/contact" />
      <section className="bg-navy py-20 text-white lg:py-24">
        <div className="container-x max-w-4xl">
          <p className="eyebrow text-white/70">Contact</p>
          <h1 className="mt-4 text-4xl text-white md:text-6xl">Get in touch.</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">Book an appointment, ask about our classes, or discuss how we can help.</p>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-light mt-8">Book an appointment</a>
        </div>
      </section>
      <section className="bg-paper py-16 lg:py-20">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="reveal rounded-2xl border border-line bg-white p-7 shadow-card">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand"><Icon name={c.icon} /></span>
              <h2 className="mt-5 font-sans text-lg font-bold text-navy">{c.title}</h2>
              {c.href ? (
                <a href={c.href} className="mt-1 block break-all text-slate2 underline-offset-4 hover:text-brand hover:underline">{c.body}</a>
              ) : (
                <p className="mt-1 text-slate2">{c.body}</p>
              )}
            </div>
          ))}
        </div>
      </section>
      <Map />
    </>
  );
}
