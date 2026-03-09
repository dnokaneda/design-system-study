import { Switch as SwitchBase } from '@base-ui/react/switch';
import styles from './styles.module.css'

export function Switch() {
  return (
    <label className={styles.Label}>
      <SwitchBase.Root defaultChecked className={styles.Switch}>
        <SwitchBase.Thumb className={styles.Thumb} />
      </SwitchBase.Root>
      Notifications
    </label>
  );
}
