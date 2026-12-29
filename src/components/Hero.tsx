import { PhotoHero } from '@/components/PhotoHero';

export const Hero = ({ whatsappUrl }: { whatsappUrl: string }) => (
  <PhotoHero
    image="/products/zee_team_sofa.jpg"
    alt="Zee Services team member vacuuming a sofa"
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
