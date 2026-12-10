import Icon from './Icons';

const services = [
  { icon: 'bone', title: 'Musculoskeletal conditions', text: 'Assessment and treatment of joint, muscle and spinal problems.' },
  { icon: 'pulse', title: 'Pain management', text: 'Practical strategies to manage and reduce acute and persistent pain.' },
  { icon: 'trophy', title: 'Sports injuries', text: 'Specialist rehabilitation for athletes and active people.' },
  { icon: 'hand', title: 'Hand injuries', text: 'Treatment for hand and wrist conditions, from sprains to post-surgery care.' },
  { icon: 'needle', title: 'Acupuncture', text: 'A complementary approach to pain relief and recovery.' },
  { icon: 'balance', title: 'Falls and balance assessment', text: 'Evaluation and treatment to improve stability and confidence.' },
  { icon: 'water', title: 'Hydrotherapy assessment', text: 'Aquatic therapy for improved mobility and reduced pain.' },
  { icon: 'bed', title: '24-hour postural care', text: 'Management plans that support healthy posture day and night.' },
  { icon: 'support', title: 'Aids and appliances for home', text: 'Assistive equipment advice to support independent living.' },
];

export default function Services() {
  return (
    <section className="bg-paper py-20 lg:py-28" id="services">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow">Clinical services</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Comprehensive physiotherapy, under one roof.</h2>
          <p className="mt-4 text-lg text-slate2">From first assessment to long-term rehabilitation, each plan is built around your goals.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="reveal group rounded-2xl border border-line bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-sans text-xl font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-slate2">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
