import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF } from '../config';
import Icon from './Icons';

export default function CtaBand() {
  return (
    <section className="bg-brand text-white">
      <div className="container-x flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl text-white md:text-4xl">Ready to move better?</h2>
          <p className="mt-3 text-lg text-white/85">Book an appointment or call to ask about our classes.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-light">
            Book an appointment
          </a>
          <a href={PHONE_HREF} className="btn-outline-light">
            <Icon name="phone" className="h-5 w-5" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
