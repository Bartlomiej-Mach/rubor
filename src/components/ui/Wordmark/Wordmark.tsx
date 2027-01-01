import { letters } from './Wordmark.data';

export default function Wordmark() {
  return (
    <svg viewBox="0 0 1040 475" fill="currentColor" aria-hidden="true">
      {letters.map((letter, index) => (
        <path key={index} d={letter} />
      ))}
    </svg>
  );
}
