import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/everestphysiologo.png';
import Icon from './Icons';
import { BOOKING_URL } from '../config';

const links = [
  { to: '/', label: 'Home' },
  { to: '/classes', label: 'Classes' },
  { to: '/about', label: 'About' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
];

const linkCls = ({ isActive }) =>
  `relative py-2 text-[15px] font-bold transition-colors ${
    isActive ? 'text-brand' : 'text-navy hover:text-brand'
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur transition-shadow ${
        scrolled ? 'shadow-card' : 'border-b border-line'
      }`}
    >
      <div className="container-x flex h-[76px] items-center justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label="Everest Physiotherapy home">
          <img src={logo} alt="" className="h-10 w-auto shrink-0 sm:h-12" />
          <span className="whitespace-nowrap font-display font-semibold leading-tight text-navy [font-size:clamp(0.95rem,4.6vw,1.2rem)]">
            Everest Physiotherapy
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary !min-h-[44px] !py-2">
            Book an appointment
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-navy hover:bg-paper md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>

      <div id="mobile-menu" className={`${open ? 'block' : 'hidden'} border-t border-line bg-white md:hidden`}>
        <nav className="container-x flex flex-col py-4" aria-label="Mobile">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `border-b border-line py-3.5 text-lg font-bold ${isActive ? 'text-brand' : 'text-navy'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
            Book an appointment
          </a>
        </nav>
      </div>
    </header>
  );
}
