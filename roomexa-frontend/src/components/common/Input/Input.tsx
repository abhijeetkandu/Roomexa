import { forwardRef, useId, type InputHTMLAttributes, type TextareaHTMLAttributes, type ReactNode } from 'react';
import './Input.css';

type InputSize = 'sm' | 'md' | 'lg';

interface InputBaseProps {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  inputSize?: InputSize;
  as?: 'input' | 'textarea';
  wrapperClassName?: string;
}

type InputProps = InputBaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>;
type TextareaProps = InputBaseProps & { as: 'textarea' } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>;

type Props = InputProps | TextareaProps;

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, Props>(
  (
    {
      label,
      error,
      hint,
      required,
      leftIcon,
      rightIcon,
      inputSize = 'md',
      as: Tag = 'input',
      wrapperClassName = '',
      className = '',
      id: externalId,
      ...rest
    },
    ref
  ) => {
    const internalId = useId();
    const id = externalId ?? internalId;

    const controlClasses = [
      'field__control',
      Tag === 'textarea' ? 'field__control--textarea' : '',
      inputSize !== 'md' ? `field__control--${inputSize}` : '',
      leftIcon ? 'field__control--icon-left' : '',
      rightIcon ? 'field__control--icon-right' : '',
      error ? 'field__control--error' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={`field ${wrapperClassName}`}>
        {label && (
          <label htmlFor={id} className="field__label">
            {label}
            {required && <span className="field__required" aria-hidden="true"> *</span>}
          </label>
        )}

        <div className="field__wrapper">
          {leftIcon && (
            <span className="field__icon-left" aria-hidden="true">
              {leftIcon}
            </span>
          )}

          {Tag === 'textarea' ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              id={id}
              className={controlClasses}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
              required={required}
              {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              id={id}
              className={controlClasses}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
              required={required}
              {...(rest as InputHTMLAttributes<HTMLInputElement>)}
            />
          )}

          {rightIcon && (
            <span className="field__icon-right" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </div>

        {error && (
          <p id={`${id}-error`} className="field__error" role="alert">
            {error}
          </p>
        )}
        {!error && hint && (
          <p id={`${id}-hint`} className="field__hint">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
