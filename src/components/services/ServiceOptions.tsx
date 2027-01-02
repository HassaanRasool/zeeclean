import { DIVISIONS } from '@/data/services';

export const ServiceOptions = () =>
  DIVISIONS.map((d) => (
    <optgroup key={d.id} label={d.name}>
      {d.services.map((s) => (
        <option key={s.slug}>{s.name}</option>
      ))}
    </optgroup>
  ));
