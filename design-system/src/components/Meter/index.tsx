import { Meter as MeterBase } from '@base-ui/react/meter';
import styles from './styles.module.css'

export function Meter() {
  return (
    <MeterBase.Root className={styles.Meter} value={24}>
      <MeterBase.Label className={styles.Label}>Storage Used</MeterBase.Label>
      <MeterBase.Value className={styles.Value} />
      <MeterBase.Track className={styles.Track}>
        <MeterBase.Indicator className={styles.Indicator} />
      </MeterBase.Track>
    </MeterBase.Root>
  );
}
