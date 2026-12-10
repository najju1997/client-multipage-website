import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../components/Icons';
import ScrollVideo from '../components/ScrollVideo';
import CtaBand from '../components/CtaBand';
import Seo from '../components/Seo';
import useReveal from '../components/useReveal';
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '../config';

const benefits = ['Improve balance and strength', 'Build confidence', 'Maintain independence', 'Stay active and independent for longer'];

const taiChiVenues = [
  { venue: 'Cousland Village Hall', day: 'Every Friday', times: ['9.15am', '10.20am'] },
  { venue: 'Humbie Hall', day: 'Every Monday', times: ['6.00pm', '7.00pm'] },
  { venue: 'Pencaitland Bowling Club', day: 'Every Wednesday', times: ['10.00am', '11.05am'] },
];

const taiChiSteps = [
  { label: 'Breathe', title: 'Slow, steady breathing', text: 'Movement is paced with the breath, which calms the nervous system.' },
  { label: 'Balance', title: 'Weight shifting and control', text: 'Gentle transfers of weight build leg strength and steadiness.' },
  { label: 'Restore', title: 'Calm body, clear mind', text: 'Suitable for all abilities, with every movement adapted to you.' },
];

function Fact({ icon, label, children }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
      <Icon name={icon} className="h-6 w-6 text-brand" />
      <p className="mt-3 text-sm font-bold uppercase tracking-wider text-slate2">{label}</p>
      <p className="mt-1 text-lg font-bold text-navy">{children}</p>
    </div>
  );
}

export default function Classes() {
  useReveal();
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }, [hash]);

  return (
    <>
      <Seo title="Falls Prevention and Tai Chi Classes" description="Physiotherapist-led Steady and Stable falls prevention class and Tai Chi classes in Pencaitland, Humbie and Cousland, Midlothian. Times, venues and prices." path="/classes" />
      <section className="bg-navy py-20 text-white lg:py-28">
        <div className="container-x max-w-4xl">
          <p className="eyebrow text-white/70">Group classes</p>
          <h1 className="mt-4 text-4xl text-white md:text-6xl">Move better. Feel stronger. Live independently.</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85 md:text-xl">
            Two community programmes in Midlothian, led by a chartered physiotherapist: falls prevention and Tai Chi.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#steady-and-stable" className="btn-light">Steady and Stable</a>
            <a href="#tai-chi" className="btn-outline-light">Tai Chi</a>
          </div>
        </div>
      </section>

      <section id="steady-and-stable" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="reveal lg:col-span-6">
            <p className="eyebrow">Physiotherapist-led</p>
            <h2 className="mt-3 text-3xl md:text-5xl">Steady and Stable Class</h2>
            <p className="mt-5 text-xl text-slate2">
              Evidence-based exercise to prevent falls and enhance function.
            </p>
            <ul className="mt-8 space-y-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-lg">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl bg-paper p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-slate2">Facilitator</p>
              <p className="mt-1 font-display text-2xl text-navy">Rada Prajapati</p>
              <p className="text-slate2">Advanced Physiotherapy Practitioner, MCSP and HCPC registered</p>
            </div>
          </div>

          <div className="reveal grid content-start gap-4 sm:grid-cols-2 lg:col-span-6">
            <Fact icon="pin" label="Venue">Pencaitland Bowling Club</Fact>
            <Fact icon="calendar" label="Day">Every Tuesday</Fact>
            <Fact icon="clock" label="Time">12pm</Fact>
            <div className="rounded-2xl bg-navy p-5 text-white shadow-lift">
              <p className="text-sm font-bold uppercase tracking-wider text-white/60">Price</p>
              <p className="mt-2 font-display text-3xl text-white">£12 <span className="font-sans text-base text-white/70">per class</span></p>
              <p className="mt-1 text-white/85">or £60 for 6 classes</p>
            </div>
            <a href={PHONE_HREF} className="btn-primary sm:col-span-2">
              <Icon name="phone" className="h-5 w-5" /> Reserve a place: {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <ScrollVideo
        src="/media/taichi.mp4"
        poster="/media/taichi.jpg"
        tone="sage"
        eyebrow="Tai Chi"
        heading="Slow movement. Steady balance. A calmer mind."
        steps={taiChiSteps}
        height={240}
      />

      <section id="tai-chi" className="scroll-mt-24 bg-sage-light py-20 lg:py-28">
        <div className="container-x">
          <div className="reveal max-w-2xl">
            <p className="eyebrow text-sage">Tai Chi classes</p>
            <h2 className="mt-3 text-3xl text-sage-dark md:text-5xl">Spaces available at three venues.</h2>
            <p className="mt-5 text-lg text-slate2">
              All practitioners are welcome. Please feel free to bring friends and family.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {taiChiVenues.map((v) => (
              <article key={v.venue} className="reveal rounded-2xl border border-sage/15 bg-white p-7 shadow-card">
                <Icon name="pin" className="h-6 w-6 text-sage" />
                <h3 className="mt-4 font-sans text-xl font-bold text-sage-dark">{v.venue}</h3>
                <p className="mt-1 text-slate2">{v.day}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {v.times.map((t) => (
                    <li key={t} className="rounded-full bg-sage-light px-4 py-1.5 font-bold text-sage-dark">{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="reveal mt-12 overflow-hidden rounded-2xl border border-sage/15 bg-white shadow-card">
            <h3 className="border-b border-line px-7 py-5 font-sans text-xl font-bold text-sage-dark">Tai Chi pricing</h3>
            <dl className="divide-y divide-line">
              {[
                ['One session', '£12', 'per session'],
                ['Two sessions, any class at any venue', '£20', 'per week'],
                ['Unlimited sessions at any venue', '£25', 'per week'],
              ].map(([k, p, u]) => (
                <div key={k} className="flex items-center justify-between gap-4 px-7 py-5">
                  <dt className="text-lg">{k}</dt>
                  <dd className="whitespace-nowrap text-right"><span className="font-display text-2xl text-navy">{p}</span> <span className="text-slate2">{u}</span></dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="reveal mt-8 text-slate2">
            To book, call <a className="font-bold text-navy underline" href={PHONE_HREF}>{PHONE_DISPLAY}</a> or email{' '}
            <a className="break-all font-bold text-navy underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
