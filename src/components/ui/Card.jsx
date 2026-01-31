import { cn } from '../../utils/cn';

export default function Card({
    children,
    className,
    glass = false,
    ...props
}) {
    const baseStyles = 'rounded-xl p-4 card-shadow';
    const cardStyle = glass
        ? 'glass'
        : 'bg-dark-zinc border border-white/10';

    return (
        <div
            className={cn(baseStyles, cardStyle, className)}
            {...props}
        >
            {children}
        </div>
    );
}
