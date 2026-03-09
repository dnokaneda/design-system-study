import * as React from 'react';
import { Form as FormBase } from '@base-ui/react/form';

import styles from './styles.module.css';

import { Button } from '../Button';
import { Field } from '../Field';

export function Form() {
  const [errors, setErrors] = React.useState<{ url?: string }>({});
  const [loading, setLoading] = React.useState(false);

  return (
    <FormBase
      className={styles.Form}
      errors={errors}
      onSubmit={async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const value = formData.get('url') as string;

        setLoading(true);
        const response = await submitForm(value);
        const serverErrors = {
          url: response.error,
        };

        console.log(serverErrors);
        setErrors(serverErrors);
        setLoading(false);
      }}
    >
      <Field 
        label="Homepage" 
        placeholder="https://example.com" 
        error={errors.url}
      />
      <Button type="submit" disabled={loading}>
        Submit
      </Button>
    </FormBase>
  );
}

async function submitForm(value: string) {
  // Mimic a server response
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  try {
    const url = new URL(value);

    if (url.hostname.endsWith('.com')) {
      return { error: 'The  domain is not allowed' };
    }
  } catch {
    return { error: 'This is not a valid URL' };
  }

  return { success: true };
}
