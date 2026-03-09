import { DrawerPreview as DrawerBase } from '@base-ui/react/drawer';
import styles from './styles.module.css'

export function Drawer() {
  return (
    <DrawerBase.Root swipeDirection="right">
      <DrawerBase.Trigger className={styles.Button}>Open drawer</DrawerBase.Trigger>
      <DrawerBase.Portal>
        <DrawerBase.Backdrop className={styles.Backdrop} />
        <DrawerBase.Viewport className={styles.Viewport}>
          <DrawerBase.Popup className={styles.Popup}>
            <DrawerBase.Content className={styles.Content}>
              <DrawerBase.Title className={styles.Title}>Drawer</DrawerBase.Title>
              <DrawerBase.Description className={styles.Description}>
                This is a drawer that slides in from the side. You can swipe to dismiss it.
              </DrawerBase.Description>
              <div className={styles.Actions}>
                <DrawerBase.Close className={styles.Button}>Close</DrawerBase.Close>
              </div>
            </DrawerBase.Content>
          </DrawerBase.Popup>
        </DrawerBase.Viewport>
      </DrawerBase.Portal>
    </DrawerBase.Root>
  );
}
