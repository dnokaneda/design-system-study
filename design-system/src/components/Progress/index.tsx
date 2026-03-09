
import * as React from 'react';
import { Progress as ProgressBase } from '@base-ui/react/progress';
import styles from './styles.module.css'

export function Progress() {
  const [value, setValue] = React.useState(20);

  // Simulate changes
  React.useEffect(() => {
    const interval = setInterval(() => {
      setValue((current) => Math.min(100, Math.round(current + Math.random() * 25)));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ProgressBase.Root className={styles.Progress} value={value}>
      <ProgressBase.Label className={styles.Label}>Export data</ProgressBase.Label>
      <ProgressBase.Value className={styles.Number} />
      <ProgressBase.Track className={styles.Track}>
        <ProgressBase.Indicator className={styles.Indicator} />
      </ProgressBase.Track>
    </ProgressBase.Root>
  );
}
