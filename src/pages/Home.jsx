import Hero from '../components/Hero';
import Credentials from '../components/Credentials';
import ScrollVideo from '../components/ScrollVideo';
import AboutSnippet from '../components/About';
import Services from '../components/Services';
import ClassesFeature from '../components/ClassesFeature';
import Reviews from '../components/Reviews';
import Map from '../components/Map';
import CtaBand from '../components/CtaBand';
import Seo from '../components/Seo';
import useReveal from '../components/useReveal';

const movementSteps = [
  { label: 'Assess', title: 'A thorough, unhurried assessment', text: 'We listen first, then examine movement, strength and flexibility to find the root of the problem.' },
  { label: 'Restore', title: 'A plan built around your goals', text: 'Evidence-based treatment and clear, practical exercises you can follow at home.' },
  { label: 'Strengthen', title: 'Lasting strength and mobility', text: 'Progressive rehabilitation that returns you to the activities you value, and helps keep you there.' },
];

const handsOnSteps = [
  { label: 'Guide', title: 'Hands-on, supportive care', text: 'Treatment is delivered in person, at a pace that suits you.' },
  { label: 'Support', title: 'Balance and confidence', text: 'Guided exercises that build stability and reduce the risk of falls.' },
  { label: 'Independence', title: 'Staying independent for longer', text: 'Practical advice, equipment and exercise to support life at home.' },
];

export default function Home() {
  useReveal();
  return (
    <>
      <Seo title="" description="Chartered, HCPC-registered physiotherapy in Pathhead, Midlothian. Musculoskeletal care, pain management, acupuncture, hydrotherapy, home visits, falls prevention and Tai Chi classes." path="/" />
      <Hero />
      <Credentials />
      <ScrollVideo
        src="/media/movement.mp4"
        poster="/media/movement.jpg"
        eyebrow="How we work"
        heading="A structured path back to movement."
        steps={movementSteps}
      />
      <AboutSnippet />
      <Services />
      <ScrollVideo
        src="/media/handson.mp4"
        poster="/media/handson.jpg"
        eyebrow="Our approach"
        heading="Care that is personal, practical and hands-on."
        steps={handsOnSteps}
      />
      <ClassesFeature />
      <Reviews />
      <Map />
      <CtaBand />
    </>
  );
}
