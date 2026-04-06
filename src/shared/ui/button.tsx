import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/lib/utils';

const buttonVariants = cva(
  // Base classes applied to All buttons
  'flex items-center justify-center whitespace-nowrap rounded-md px-5 py-1 gap-2.5 text-sm font-normal transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 overflow-hidden relative', // <-- added relative for overlay
  {
    variants: {
      variant: {
        default:
          ' bg-[var(--color-black)] text-[var(--color-white)] hover:bg-primary/90 cursor-pointer ',
        outline:
          'bg-[var(--color-white)] text-[var(--color-primary)] border border-2 border-[var(--color-primary)] hover:bg-gray-200/50 cursor-pointer ',
        link: 'bg-transparent text-[var(--color-white)] hover:bg-gray-200/50 cursor-pointer ',
        secondary: 'bg-secondary text-white hover:bg-secondary/90 cursor-pointer ',
        success: 'bg-success text-white hover:bg-success/90 cursor-pointer ',
        danger: 'bg-danger text-white hover:bg-danger/90 cursor-pointer ',
        blue: 'bg-primaryBlue text-white hover:bg-primaryBlue/90 cursor-pointer ',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const Spinner = () => (
  <span className="inline-block w-5 h-5 align-middle" aria-hidden="true">
    <svg
      className="animate-spin"
      viewBox="0 0 20 20"
      fill="none"
      width="20"
      height="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle className="opacity-20" cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-70"
        d="M18 10a8 8 0 01-8 8"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, isLoading = false, disabled, children, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';
    // disables button if loading
    const effectiveDisabled = isLoading || disabled;

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }), 'relative')}
        ref={ref}
        disabled={effectiveDisabled}
        aria-disabled={effectiveDisabled}
        {...props}
      >
        {children}
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 backdrop-blur-2xl">
            <Spinner />
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
