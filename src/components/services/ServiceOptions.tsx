import { DIVISIONS } from '@/data/services';

export const ServiceOptions = () =>
  DIVISIONS.map((d) => (
    <optgroup key={d.id} label={d.name}>
      {[...d.services.map((s) => s.name), ...d.more].map((name) => (
        <option key={name}>{name}</option>
      ))}
    </optgroup>
  ));
