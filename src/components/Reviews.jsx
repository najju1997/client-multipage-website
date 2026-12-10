import Icon from './Icons';

const reviews = [
  { initials: 'SL', name: 'Sylv Lambie', text: 'Rada always gives us a warm welcome and has a very professional approach. He tailors his treatment to our individual issues with great results. My partner and I are so glad we found him!' },
  { initials: 'SJ', name: 'Shonagh Jackson', text: 'I highly recommend Rada at Everest Physiotherapy. Rada is very knowledgeable, professional, kind and provides excellent care in a pleasant and clean setting. He has successfully diagnosed and treated me, easing my aches, strains and pains thus allowing me to continue to be as fit as possible in my advancing years. He also diagnosed and treated my 12 year old granddaughter who was suffering from growth pains in her ankle and he is now treating my husband who has a rotator cuff injury.' },
  { initials: 'ES', name: 'Elma Smith', text: 'Had physiotherapy for a few weeks from Rada and delighted with the result. Rada is very caring. Helpful and gives good advice. I would certainly recommend him to my friends and seek his help in the future.' },
  { initials: 'JS', name: 'James Simpson', text: 'Excellent and professional service. Has helped get shoulder working again. Only suggestion would be paper instructions for exercises.' },
];

const REVIEW_URL =
  'https://www.google.com/search?q=the+everest+physiotherapy+pathhead#lrd=0x4887bd30443dce95:0xf4a9bf6e196871ca,1,,,,';

export default function Reviews() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="container-x">
        <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">Patient reviews</p>
            <h2 className="mt-3 text-3xl md:text-4xl">Trusted by our community.</h2>
          </div>
          <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Read all Google reviews
          </a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <figure key={r.name} className="reveal flex flex-col rounded-2xl border border-line bg-white p-8 shadow-card">
              <div className="flex gap-1 text-gold" role="img" aria-label="Rated 5 out of 5">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Icon key={n} name="star" className="h-5 w-5" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-slate2">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{r.initials}</span>
                <span className="font-bold text-navy">{r.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
