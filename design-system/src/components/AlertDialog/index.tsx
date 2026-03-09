import { AlertDialog as AlertDialogBase } from '@base-ui/react/alert-dialog';
import { Button } from '../Button';
import styles from './styles.module.css'

export function AlertDialog() {
  return (
    <AlertDialogBase.Root>
      <AlertDialogBase.Trigger className={styles.Trigger}>
        <Button>Click me</Button>
      </AlertDialogBase.Trigger>
      
      <AlertDialogBase.Portal>
        <AlertDialogBase.Close className={styles.Trigger}>
          <AlertDialogBase.Backdrop className={styles.Backdrop} />
        </AlertDialogBase.Close>
        
        <AlertDialogBase.Popup className={styles.Popup}>
          <AlertDialogBase.Title className={styles.Title}>Discard draft?</AlertDialogBase.Title>
          <AlertDialogBase.Description className={styles.Description}>
            You can't undo this action.
          </AlertDialogBase.Description>

          <div className={styles.Actions}>
            <AlertDialogBase.Close className={styles.Trigger}>
              <Button size='small'>Cancel</Button>
            </AlertDialogBase.Close>
            <AlertDialogBase.Close className={styles.Trigger}>
              <Button size='small'>Confirm</Button>
            </AlertDialogBase.Close>
          </div>

        </AlertDialogBase.Popup>
      </AlertDialogBase.Portal>

    </AlertDialogBase.Root>
  );
}
