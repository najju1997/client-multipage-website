import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <section className="bg-paper py-28">
      <Seo title="Page not found" description="The page you are looking for could not be found." path="/404" noindex />
      <div className="container-x max-w-2xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-4xl md:text-5xl">This page could not be found.</h1>
        <p className="mt-5 text-lg text-slate2">It may have moved or the address may be mistyped.</p>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </section>
  );
}
