import { ContextMenu as ContextMenuBase } from '@base-ui/react/context-menu';
import styles from './styles.module.css'

export function ContextMenu() {
  return (
    <ContextMenuBase.Root>
      <ContextMenuBase.Trigger className={styles.Trigger}>Right click here</ContextMenuBase.Trigger>
      <ContextMenuBase.Portal>
        <ContextMenuBase.Positioner className={styles.Positioner}>
          <ContextMenuBase.Popup className={styles.Popup}>
            <ContextMenuBase.Item className={styles.Item}>Add to Library</ContextMenuBase.Item>
            <ContextMenuBase.Item className={styles.Item}>Add to Playlist</ContextMenuBase.Item>
            <ContextMenuBase.Separator className={styles.Separator} />
            <ContextMenuBase.Item className={styles.Item}>Play Next</ContextMenuBase.Item>
            <ContextMenuBase.Item className={styles.Item}>Play Last</ContextMenuBase.Item>
            <ContextMenuBase.Separator className={styles.Separator} />
            <ContextMenuBase.Item className={styles.Item}>Favorite</ContextMenuBase.Item>
            <ContextMenuBase.Item className={styles.Item}>Share</ContextMenuBase.Item>
          </ContextMenuBase.Popup>
        </ContextMenuBase.Positioner>
      </ContextMenuBase.Portal>
    </ContextMenuBase.Root>
  );
}
