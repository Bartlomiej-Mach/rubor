import ProductLipstick from '~/components/three/ProductLipstick/ProductLipstick';
import Studio from '~/components/three/Studio/Studio';
import type { Shade } from '~/utils/shade';

interface Props {
  shades: Shade[];
}

export default function ProductCanvas({ shades }: Props) {
  return (
    <Studio>
      <ProductLipstick shades={shades} />
    </Studio>
  );
}
