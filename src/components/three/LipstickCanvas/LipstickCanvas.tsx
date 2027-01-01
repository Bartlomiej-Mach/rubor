import Lipstick from '~/components/three/Lipstick/Lipstick';
import Studio from '~/components/three/Studio/Studio';
import type { Shade } from '~/utils/shade';

interface Props {
  shades: Shade[];
}

export default function LipstickCanvas({ shades }: Props) {
  return (
    <Studio>
      <Lipstick shades={shades} />
    </Studio>
  );
}
