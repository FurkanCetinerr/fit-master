import { cn } from '../../utils/cn';

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className,
    disabled,
    ...props
}) {
    const baseStyles = 'touch-target rounded-lg font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-electric-blue text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30',
        secondary: 'bg-dark-zinc border border-white/10 text-white hover:bg-zinc-800',
        ghost: 'text-white hover:bg-white/10',
        success: 'bg-success-green text-white hover:bg-green-600 shadow-lg shadow-green-500/20',
        danger: 'bg-red-500 text-white hover:bg-red-600'
    };

    const sizes = {
        sm: 'px-3 py-2 text-sm',
        md: 'px-5 py-3 text-base',
        lg: 'px-6 py-4 text-lg'
    };

    return (
        <button
            className={cn(
                baseStyles,
                variants[variant],
                sizes[size],
                className
            )}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
