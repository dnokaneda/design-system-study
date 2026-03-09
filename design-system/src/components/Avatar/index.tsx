import { Avatar as AvatarBase } from '@base-ui/react/avatar';
import styles from './styles.module.css'

export function Avatar() {
  return (
    <div style={{ display: 'flex', gap: 20 }}>
      <AvatarBase.Root className={styles.Root}>
        <AvatarBase.Image
          src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
          width="48"
          height="48"
          className={styles.Image}
        />
        <AvatarBase.Fallback className={styles.Fallback}>LT</AvatarBase.Fallback>
      </AvatarBase.Root>
      <AvatarBase.Root className={styles.Root}>LT</AvatarBase.Root>
    </div>
  );
}
