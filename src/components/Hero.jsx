import { Link } from 'react-router-dom';
import Icon from './Icons';
import { BOOKING_URL } from '../config';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <img
        src="/media/movement.jpg"
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center]"
        fetchpriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071a2e] via-[#0B2A4A]/85 to-[#0B2A4A]/35" />

      <div className="container-x grid min-h-[640px] items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <p className="eyebrow text-white/75">Chartered physiotherapy &middot; Midlothian</p>
          <h1 className="mt-5 text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Expert care that keeps you moving, at every stage of life.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
            Evidence-based assessment, treatment and community exercise classes from a chartered, HCPC-registered
            physiotherapist in Pathhead and across the Lothians.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-light">
              Book an appointment
            </a>
            <Link to="/classes" className="btn-outline-light">
              View group classes <Icon name="arrow" className="h-5 w-5" />
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold text-white/85">
            {['HCPC registered', 'Chartered Society of Physiotherapy', 'Clinic, home and hydrotherapy'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="check" className="h-5 w-5 text-white" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5" aria-label="Weekly group classes">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-md">
            <p className="eyebrow text-white/70">Weekly group classes</p>
            <ul className="mt-5 divide-y divide-white/15">
              <li className="flex items-start gap-4 py-4 first:pt-0">
                <Icon name="balance" className="mt-1 h-7 w-7 shrink-0 text-white" />
                <div>
                  <h2 className="font-sans text-lg font-bold text-white">Steady and Stable</h2>
                  <p className="text-white/80">Physiotherapist-led falls prevention. Tuesdays, 12pm.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 py-4 last:pb-0">
                <Icon name="leaf" className="mt-1 h-7 w-7 shrink-0 text-white" />
                <div>
                  <h2 className="font-sans text-lg font-bold text-white">Tai Chi</h2>
                  <p className="text-white/80">Three venues, Monday, Wednesday and Friday.</p>
                </div>
              </li>
            </ul>
            <Link to="/classes" className="mt-6 inline-flex items-center gap-2 font-bold text-white underline underline-offset-4">
              See times and venues <Icon name="arrow" className="h-5 w-5" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
