// types/form.types.ts
import { ReactNode } from 'react'
import { FieldPath, FieldValues, Control } from 'react-hook-form'

export interface SelectOption {
  value: string
  label: string
}

export type InputType = 
  | 'text' 
  | 'email' 
  | 'password' 
  | 'number' 
  | 'textarea' 
  | 'select' 
  | 'checkbox'

export interface BaseInputProps<TFieldValues extends FieldValues = FieldValues> {
  name: FieldPath<TFieldValues>
  control: Control<TFieldValues>
  label?: string
  placeholder?: string
  description?: string
  disabled?: boolean
  className?: string
}

export interface TextInputProps<TFieldValues extends FieldValues = FieldValues> 
  extends BaseInputProps<TFieldValues> {
  type: 'text' | 'email' | 'password' | 'number'
}

export interface TextareaProps<TFieldValues extends FieldValues = FieldValues> 
  extends BaseInputProps<TFieldValues> {
  type: 'textarea'
  rows?: number
}

export interface SelectProps<TFieldValues extends FieldValues = FieldValues> 
  extends BaseInputProps<TFieldValues> {
  type: 'select'
  options: SelectOption[]
}

export interface CheckboxProps<TFieldValues extends FieldValues = FieldValues> 
  extends BaseInputProps<TFieldValues> {
  type: 'checkbox'
}

export type RHFInputProps<TFieldValues extends FieldValues = FieldValues> = 
  | TextInputProps<TFieldValues>
  | TextareaProps<TFieldValues>
  | SelectProps<TFieldValues>
  | CheckboxProps<TFieldValues>
