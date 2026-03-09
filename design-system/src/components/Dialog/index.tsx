import { Dialog as DialogBase } from '@base-ui/react/dialog';
import styles from './styles.module.css'

export function Dialog() {
  return (
    <DialogBase.Root>
      <DialogBase.Trigger className={styles.Button}>View notifications</DialogBase.Trigger>
      <DialogBase.Portal>
        <DialogBase.Backdrop className={styles.Backdrop} />
        <DialogBase.Popup className={styles.Popup}>
          <DialogBase.Title className={styles.Title}>Notifications</DialogBase.Title>
          <DialogBase.Description className={styles.Description}>
            You are all caught up. Good job!
          </DialogBase.Description>
          <div className={styles.Actions}>
            <DialogBase.Close className={styles.Button}>Close</DialogBase.Close>
          </div>
        </DialogBase.Popup>
      </DialogBase.Portal>
    </DialogBase.Root>
  );
}
