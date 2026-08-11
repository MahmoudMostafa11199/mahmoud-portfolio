import { cn } from '@/libs/utils';
import Link from 'next/link';
import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  if (props.to) {
    return (
      <Link
        href={props.to}
        className={cn(
          'font-semibold rounded-xl transition-all duration-200 flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50',

          variant === 'primary' &&
            'bg-primary text-white hover:bg-primary-800 shadow-md',
          variant === 'outline' &&
            'border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800',
          variant === 'danger' && 'bg-rose-600 text-white hover:bg-rose-700',

          size === 'sm' && 'px-3 py-1.5 text-sm',
          size === 'md' && 'px-4 py-2.5 text-base',
          size === 'lg' && 'px-5 py-2 md:px-6 md:py-3.5 md:text-lg',
          className,
        )}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        {...(props as any)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={cn(
        'font-semibold rounded-xl transition-all duration-200 flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50',

        variant === 'primary' &&
          'bg-primary text-white hover:bg-primary-800 shadow-md',
        variant === 'outline' &&
          'border border-slate-700 text-slate-400 hover:bg-slate-800',
        variant === 'danger' && 'bg-rose-600 text-white hover:bg-rose-700',

        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2.5 text-base',
        size === 'lg' && 'px-5 py-2 md:px-6 md:py-3.5 md:text-lg',

        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
