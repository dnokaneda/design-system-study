import { Field as FieldBase } from '../Field';
import { Fieldset as FieldsetBase } from '@base-ui/react/fieldset';
import styles from './styles.module.css'

export function FieldSet() {
  return (
    <FieldsetBase.Root className={styles.Fieldset}>
      <FieldsetBase.Legend className={styles.Legend}>Billing details</FieldsetBase.Legend>

      <FieldBase label="Company" placeholder="Enter company name" />
      <FieldBase label="Tax ID" placeholder="Enter Tax ID value" />

    </FieldsetBase.Root>
  );
}
