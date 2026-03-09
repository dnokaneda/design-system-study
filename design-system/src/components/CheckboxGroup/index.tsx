
import * as React from 'react';
import { Checkbox } from '../Checkbox';
import { CheckboxGroup as CheckboxGroupBase } from '@base-ui/react/checkbox-group';
import styles from './styles.module.css'

export function CheckboxGroup() {
  const id = React.useId();
  return (
    <CheckboxGroupBase
      aria-labelledby={id}
      defaultValue={['fuji-apple']}
      className={styles.CheckboxGroup}
    >
      <div className={styles.Caption} id={id}>
        Apples
      </div>

      <Checkbox name="apple" value="fuji-apple" label="Fuji" />
      <Checkbox name="apple" value="gala-apple" label="Gala" />
      <Checkbox name="apple" value="granny-smith-apple" label="Granny Smith" />

    </CheckboxGroupBase>
  );
}

