import { Field as FieldBase } from '@base-ui/react/field';
import styles from './styles.module.css'

interface FieldProps {
  label: string;
  placeholder: string;
  required?: boolean;
  error?: string;
  description?: string;
}

export function Field({ label = "Field Label", placeholder = "Field Placeholder", required = false, error, description = "Field Description" }: FieldProps) {
  console.log(error);
  return (
    <FieldBase.Root className={styles.Field}>
      <FieldBase.Label className={styles.Label}>{label}</FieldBase.Label>
      <FieldBase.Control required={required} placeholder={placeholder} className={styles.Input} />

      <FieldBase.Error className={styles.Error} match={!!error}>
        {error}
      </FieldBase.Error>

      <FieldBase.Description className={styles.Description}>{description}</FieldBase.Description>
    </FieldBase.Root>
  );
}
