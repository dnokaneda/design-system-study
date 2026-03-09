
import * as React from 'react';
import { Radio as RadioBase } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import styles from './styles.module.css'

export function Radio() {
  const id = React.useId();
  return (
    <RadioGroup aria-labelledby={id} defaultValue="fuji-apple" className={styles.RadioGroup}>
      <div className={styles.Caption} id={id}>
        Best apple
      </div>

      <label className={styles.Item}>
        <RadioBase.Root value="fuji-apple" className={styles.Radio}>
          <RadioBase.Indicator className={styles.Indicator} />
        </RadioBase.Root>
        Fuji
      </label>

      <label className={styles.Item}>
        <RadioBase.Root value="gala-apple" className={styles.Radio}>
          <RadioBase.Indicator className={styles.Indicator} />
        </RadioBase.Root>
        Gala
      </label>

      <label className={styles.Item}>
        <RadioBase.Root value="granny-smith-apple" className={styles.Radio}>
          <RadioBase.Indicator className={styles.Indicator} />
        </RadioBase.Root>
        Granny Smith
      </label>
    </RadioGroup>
  );
}
