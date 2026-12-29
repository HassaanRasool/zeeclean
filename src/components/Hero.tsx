import { PhotoHero } from '@/components/PhotoHero';

export const Hero = ({ whatsappUrl }: { whatsappUrl: string }) => (
  <PhotoHero
    image="/products/hero_clean.jpg"
    alt="Cleaner in gloves and a mask wiping a window"
    whatsappUrl={whatsappUrl}
    title={
      <>
        We clean.
        <span className="block text-sun">You relax.</span>
      </>
    }
  >
    <p>Sofa, carpet, mattress and full home cleaning at your door, anywhere in Lahore.</p>
  </PhotoHero>
);
