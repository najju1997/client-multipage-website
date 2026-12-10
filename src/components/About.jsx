import { Link } from 'react-router-dom';
import photo from '../assets/physiotherapy-1.jpg';
import Icon from './Icons';

export default function AboutSnippet() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal relative">
          <img src={photo} alt="Physiotherapy treatment at Everest Physiotherapy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift" />
          <div className="absolute -bottom-6 right-4 hidden rounded-xl bg-navy p-5 text-white shadow-lift sm:block">
            <p className="font-display text-3xl text-white">17+</p>
            <p className="text-sm text-white/75">years clinical experience</p>
          </div>
        </div>
        <div className="reveal">
          <p className="eyebrow">About the clinic</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Tailored, evidence-based care for every individual.</h2>
          <p className="mt-6 text-lg text-slate2">
            Our clinic is built on expertise, evidence-based techniques and a patient-centred approach. We provide
            tailored, innovative solutions that fit individual needs, in a supportive environment that empowers every
            person on their journey towards optimal health and recovery.
          </p>
          <ul className="mt-7 space-y-3">
            {['Personalised treatment plans', 'Pain management, rehabilitation and hydrotherapy', 'Acupuncture for pain relief'].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <Link to="/about" className="btn-outline mt-9">
            Meet your physiotherapist
          </Link>
        </div>
      </div>
    </section>
  );
}
