
import * as React from 'react';
import { Toast as ToastBase } from '@base-ui/react/toast';
import styles from './styles.module.css'

export function Toast() {
  return (
    <ToastBase.Provider>
      <ToastButton />
      <ToastBase.Portal>
        <ToastBase.Viewport className={styles.Viewport}>
          <ToastList />
        </ToastBase.Viewport>
      </ToastBase.Portal>
    </ToastBase.Provider>
  );
}

function ToastButton() {
  const toastManager = ToastBase.useToastManager();
  const [count, setCount] = React.useState(0);

  function createToast() {
    setCount((prev) => prev + 1);
    toastManager.add({
      title: `Toast ${count + 1} created`,
      description: 'This is a toast notification.',
    });
  }

  return (
    <button type="button" className={styles.Button} onClick={createToast}>
      Create toast
    </button>
  );
}

function ToastList() {
  const { toasts } = ToastBase.useToastManager();
  return toasts.map((toast) => (
    <ToastBase.Root key={toast.id} toast={toast} className={styles.Toast}>
      <ToastBase.Content className={styles.Content}>
        <ToastBase.Title className={styles.Title} />
        <ToastBase.Description className={styles.Description} />
        <ToastBase.Close className={styles.Close} aria-label="Close">
          <XIcon className={styles.Icon} />
        </ToastBase.Close>
      </ToastBase.Content>
    </ToastBase.Root>
  ));
}

function XIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
