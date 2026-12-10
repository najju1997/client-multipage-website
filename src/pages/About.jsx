import profileimg from '../assets/profile.png';
import Icon from '../components/Icons';
import CtaBand from '../components/CtaBand';
import Seo from '../components/Seo';
import useReveal from '../components/useReveal';

const points = [
  ['Specialisation', 'A wealth of knowledge in pain management, rehabilitation techniques and hydrotherapy.'],
  ['Patient-centred approach', 'Your goals are the priority. We work together to understand your needs and create a plan that empowers you to achieve them.'],
  ['Flexible treatment settings', 'In-home care, a community centre or a hydrotherapy pool: care is delivered where you are most comfortable.'],
  ['Continuous improvement', 'Certified in acupuncture for pain relief, with active membership of the Chartered Society of Physiotherapy and the Health and Care Professions Council.'],
];

export default function About() {
  useReveal();
  return (
    <>
      <Seo title="About Rada Prajapati, Chartered Physiotherapist" description="Meet Rada Prajapati, a Chartered Physiotherapist (MCSP, HCPC registered) with over 17 years of experience in musculoskeletal, neurological and sports rehabilitation." path="/about" />
      <section className="bg-navy py-20 text-white lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-white/70">About</p>
            <h1 className="mt-4 text-4xl text-white md:text-6xl">Rada Prajapati</h1>
            <p className="mt-3 text-xl text-white/85">Chartered Physiotherapist &middot; MCSP &middot; HCPC registered</p>
            <p className="mt-8 max-w-2xl text-lg text-white/85">
              A Chartered Physiotherapist with over 17 years of experience treating a wide range of musculoskeletal,
              neurological and sports injuries. Using the latest evidence-based practice and extensive clinical
              experience, each person receives a personalised treatment plan that gets them back to doing what they
              love.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img src={profileimg} alt="Rada Prajapati, Chartered Physiotherapist" className="mx-auto aspect-square w-72 rounded-full border-4 border-white/20 object-cover shadow-lift lg:w-96" />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">What sets us apart</p>
            <h2 className="mt-3 text-3xl md:text-4xl">Clinical expertise, delivered with care.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {points.map(([t, d]) => (
              <article key={t} className="reveal flex gap-5 rounded-2xl border border-line bg-white p-7 shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-sans text-xl font-bold text-navy">{t}</h3>
                  <p className="mt-2 text-slate2">{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
