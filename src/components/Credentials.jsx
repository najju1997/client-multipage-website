import Icon from './Icons';
import acc1 from '../assets/accredition1.png';
import acc2 from '../assets/accredition2.png';

const items = [
  { icon: 'shield', title: 'HCPC registered', text: 'Regulated by the Health and Care Professions Council.' },
  { icon: 'award', title: 'Chartered (MCSP)', text: 'Member of the Chartered Society of Physiotherapy.' },
  { icon: 'pulse', title: '17+ years', text: 'Musculoskeletal, neurological and sports rehabilitation.' },
  { icon: 'home', title: 'Flexible settings', text: 'Clinic, home visits, community halls and hydrotherapy.' },
];

export default function Credentials() {
  return (
    <section className="border-b border-line bg-paper" aria-label="Credentials">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-5 lg:items-center">
        {items.map((i) => (
          <div key={i.title} className="flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
              <Icon name={i.icon} className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-sans text-base font-bold text-navy">{i.title}</h2>
              <p className="text-sm text-slate2">{i.text}</p>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-start gap-5 lg:justify-end">
          {[acc1, acc2].map((src, n) => (
            <img key={src} src={src} alt={n ? 'Accreditation logo' : 'Accreditation logo'} className="h-12 w-auto object-contain grayscale" />
          ))}
        </div>
      </div>
    </section>
  );
}
