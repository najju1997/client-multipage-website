import mapimage from '../assets/location.png';
import Icon from './Icons';
import { ADDRESS_LINES, MAP_URL } from '../config';

export default function Map() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="reveal">
          <p className="eyebrow">Find the clinic</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Conveniently located in Pathhead.</h2>
          <p className="mt-5 text-lg text-slate2">
            Visit us at Cranstoun House, Ford, Pathhead. Home visits are also available across Midlothian.
          </p>
          <p className="mt-5 flex items-start gap-3 font-bold text-navy">
            <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <span>{ADDRESS_LINES.join(', ')}</span>
          </p>
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
            View on Google Maps
          </a>
        </div>
        <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="reveal block overflow-hidden rounded-2xl shadow-lift" aria-label="Open the clinic location in Google Maps">
          <img src={mapimage} alt="Map showing the clinic location" className="h-full w-full object-cover" />
        </a>
      </div>
    </section>
  );
}
