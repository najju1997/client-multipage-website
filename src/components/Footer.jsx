import { Link } from 'react-router-dom';
import logo from '../assets/everestphysiologo.png';
import Icon from './Icons';
import { ADDRESS_LINES, EMAIL, PHONE_DISPLAY, PHONE_HREF, BOOKING_URL } from '../config';

const toTop = () => window.scrollTo({ top: 0, behavior: 'instant' });

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-white p-1.5">
              <img src={logo} alt="" className="h-10 w-auto" />
            </span>
            <span className="font-display text-xl font-semibold text-white">Everest Physiotherapy</span>
          </div>
          <p className="mt-5 max-w-sm text-white/75">
            Chartered, HCPC-registered physiotherapy and community movement classes across Midlothian and the Lothians.
          </p>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-light mt-7">
            Book an appointment
          </a>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-white/60">Explore</h2>
          <ul className="mt-5 space-y-3">
            {[
              ['/', 'Home'],
              ['/classes', 'Group classes'],
              ['/about', 'About'],
              ['/pricing', 'Pricing'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} onClick={toTop} className="text-white/85 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-white/60">Contact</h2>
          <ul className="mt-5 space-y-4 text-white/85">
            <li className="flex gap-3">
              <Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-white/60" />
              <span>
                {ADDRESS_LINES[0]}
                <br />
                {ADDRESS_LINES[1]}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-1 h-5 w-5 shrink-0 text-white/60" />
              <a href={PHONE_HREF} className="hover:text-white">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-1 h-5 w-5 shrink-0 text-white/60" />
              <a href={`mailto:${EMAIL}`} className="break-all hover:text-white">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-white/60 md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} Everest Physiotherapy. All rights reserved.</p>
          <p>
            Website by{' '}
            <a href="https://ujjan.info" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
              devujjan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
