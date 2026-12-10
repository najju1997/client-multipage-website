import Icon from '../components/Icons';
import CtaBand from '../components/CtaBand';
import Seo from '../components/Seo';
import useReveal from '../components/useReveal';
import { BOOKING_URL } from '../config';

const clinic = [
  ['Initial assessment', '45 mins', '£50'],
  ['Follow up', '30 mins', '£40'],
  ['Extended review', '1 hour', '£70'],
  ['Acupuncture', '30 mins', '£40'],
  ['Sports massage (including deep soft tissue)', '', '£40'],
  ['Hydrotherapy', '1 hour', '£80'],
  ['Home visit (Midlothian)', '', '£100'],
];

const classes = [
  ['Steady and Stable, single class', '£12'],
  ['Steady and Stable, block of 6 classes', '£60'],
  ['Tai Chi, one session', '£12'],
  ['Tai Chi, two sessions per week', '£20'],
  ['Tai Chi, unlimited sessions per week', '£25'],
];

function Table({ title, rows, note }) {
  return (
    <div className="reveal overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <div className="border-b border-line bg-paper px-7 py-5">
        <h2 className="font-sans text-xl font-bold text-navy">{title}</h2>
        {note && <p className="text-sm text-slate2">{note}</p>}
      </div>
      <dl className="divide-y divide-line">
        {rows.map(([name, detail, price]) => (
          <div key={name} className="flex items-center justify-between gap-4 px-7 py-5">
            <dt>
              <span className="text-lg">{name}</span>
              {detail && <span className="ml-2 text-slate2">({detail})</span>}
            </dt>
            <dd className="font-display text-2xl text-navy">{price}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Pricing() {
  useReveal();
  return (
    <>
      <Seo title="Physiotherapy and Class Pricing" description="Clear fees for physiotherapy assessments, follow-ups, acupuncture, sports massage, hydrotherapy, home visits, Steady and Stable and Tai Chi classes." path="/pricing" />
      <section className="bg-navy py-20 text-white lg:py-24">
        <div className="container-x max-w-4xl">
          <p className="eyebrow text-white/70">Pricing</p>
          <h1 className="mt-4 text-4xl text-white md:text-6xl">Clear, transparent fees.</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">Competitive pricing for exceptional quality of care, with no hidden charges.</p>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Table title="Clinical appointments" rows={clinic} />
          <Table title="Group classes" rows={classes.map(([n, p]) => [n, '', p])} />
        </div>
        <div className="container-x mt-10">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book an appointment <Icon name="arrow" className="h-5 w-5" />
          </a>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
