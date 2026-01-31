import { cn } from '../../utils/cn';

export default function Input({
    label,
    type = 'text',
    error,
    className,
    containerClassName,
    ...props
}) {
    return (
        <div className={cn('flex flex-col gap-1', containerClassName)}>
            {label && (
                <label className="text-sm font-medium text-gray-400">
                    {label}
                </label>
            )}
            <input
                type={type}
                className={cn(
                    'bg-zinc-900 border border-white/10 rounded-lg px-4 py-2.5',
                    'text-white placeholder-gray-500',
                    'focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20',
                    'transition-colors duration-200',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                    error && 'border-red-500',
                    className
                )}
                {...props}
            />
            {error && (
                <span className="text-xs text-red-500">{error}</span>
            )}
        </div>
    );
}
