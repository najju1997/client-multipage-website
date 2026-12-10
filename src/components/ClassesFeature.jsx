import { Link } from 'react-router-dom';
import Icon from './Icons';

export default function ClassesFeature() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Community classes</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Two ways to build strength, balance and confidence.</h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <article className="reveal flex flex-col rounded-3xl bg-navy p-8 text-white shadow-lift md:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Icon name="balance" className="h-6 w-6" />
            </span>
            <p className="eyebrow mt-6 text-white/70">Physiotherapist-led</p>
            <h3 className="mt-2 text-3xl text-white">Steady and Stable Class</h3>
            <p className="mt-4 text-lg text-white/80">
              Evidence-based exercise to prevent falls and enhance function. Improve balance and strength, build
              confidence and stay independent for longer.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-sm">
              <div><dt className="text-white/60">Venue</dt><dd className="font-bold">Pencaitland Bowling Club</dd></div>
              <div><dt className="text-white/60">When</dt><dd className="font-bold">Every Tuesday, 12pm</dd></div>
              <div><dt className="text-white/60">Price</dt><dd className="font-bold">£12 per class</dd></div>
              <div><dt className="text-white/60">Block of 6</dt><dd className="font-bold">£60</dd></div>
            </dl>
            <Link to="/classes#steady-and-stable" className="btn-light mt-8 self-start">
              Class details <Icon name="arrow" className="h-5 w-5" />
            </Link>
          </article>

          <article className="reveal flex flex-col rounded-3xl bg-sage-light p-8 shadow-card md:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage text-white">
              <Icon name="leaf" className="h-6 w-6" />
            </span>
            <p className="eyebrow mt-6 text-sage">Calm, flowing movement</p>
            <h3 className="mt-2 text-3xl text-sage-dark">Tai Chi Classes</h3>
            <p className="mt-4 text-lg text-slate2">
              Gentle, controlled movement that improves balance, calms the mind and supports healthy ageing. Spaces
              are available across three local venues.
            </p>
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-sage/20 pt-6 text-sm sm:grid-cols-3">
              <div><dt className="text-slate2">Monday</dt><dd className="font-bold text-sage-dark">Humbie Hall</dd></div>
              <div><dt className="text-slate2">Wednesday</dt><dd className="font-bold text-sage-dark">Pencaitland Bowling Club</dd></div>
              <div><dt className="text-slate2">Friday</dt><dd className="font-bold text-sage-dark">Cousland Village Hall</dd></div>
            </dl>
            <Link to="/classes#tai-chi" className="btn mt-8 self-start bg-sage text-white hover:bg-sage-dark">
              Times and pricing <Icon name="arrow" className="h-5 w-5" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
