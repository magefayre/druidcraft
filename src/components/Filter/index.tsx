import { classNames } from '@newhighsco/chipset'
import type {
  ComponentPropsWithoutRef,
  ElementType,
  FC,
  PropsWithChildren,
  ReactNode
} from 'react'

import Section from '~components/Section'

import styles from './Filter.module.scss'
import { getLabelId } from './utils'

export type FilterHandler = (id: string, value: string | string[]) => void

export type FilterFieldProps<T extends ElementType> = Omit<
  ComponentPropsWithoutRef<T>,
  'onChange'
> & { label: string; onChange?: FilterHandler }

export const FilterField: FC<
  PropsWithChildren & { id: string; label: ReactNode; className?: string }
> = ({ id, label, className, children, ...rest }) => (
  <div className={classNames(styles.field, className)} {...rest}>
    <label id={getLabelId(id)} htmlFor={id}>
      {label}
    </label>
    {children}
  </div>
)

type Props = PropsWithChildren

const Filter: FC<Props> = ({ children }) => (
  <Section theme={{ root: styles.root, content: styles.content }}>
    {children}
  </Section>
)

export default Filter
