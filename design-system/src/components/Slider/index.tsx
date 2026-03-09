import { Slider as SliderBase } from '@base-ui/react/slider';
import styles from './styles.module.css'

export function Slider() {
  return (
    <SliderBase.Root defaultValue={25}>
      <SliderBase.Control className={styles.Control}>
        <SliderBase.Track className={styles.Track}>
          <SliderBase.Indicator className={styles.Indicator} />
          <SliderBase.Thumb aria-label="Volume" className={styles.Thumb} />
        </SliderBase.Track>
      </SliderBase.Control>
    </SliderBase.Root>
  );
}
