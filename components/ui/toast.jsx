'use client';

import { Toast } from '@base-ui/react/toast';
import { CircleCheck, Info, TriangleAlert, OctagonX, Loader2, X } from 'lucide-react';
import styles from './toast.module.css';

export const toast = Toast.createToastManager();
const icons = { success: CircleCheck, info: Info, warning: TriangleAlert, error: OctagonX, loading: Loader2 };

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((item) => {
    const Icon = icons[item.type];
    return (
      <Toast.Root key={item.id} toast={item} data-slot="toast" className={styles.toast}>
        <Toast.Content className={styles.content}>
          {Icon && <Icon size={16} aria-hidden="true" className={styles.icon} />}
          <div className={styles.text}>
            <Toast.Title className={styles.title} />
            <Toast.Description className={styles.description} />
          </div>
          <Toast.Action className={styles.action} />
          <Toast.Close aria-label="關閉通知" className={styles.close}>
            <X size={16} aria-hidden="true" />
          </Toast.Close>
        </Toast.Content>
      </Toast.Root>
    );
  });
}

export function Toaster() {
  return (
    <Toast.Provider toastManager={toast}>
      <Toast.Portal>
        <Toast.Viewport className={styles.viewport}>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
