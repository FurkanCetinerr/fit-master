import { cn } from '../../utils/cn';

export default function Header({ title, children, sticky = true, className }) {
    return (
        <header className={cn(
            'glass border-b border-white/10 px-6 py-4 z-20',
            sticky && 'sticky top-0',
            className
        )}>
            <div className="flex items-center justify-between max-w-2xl mx-auto">
                {title && <h1 className="text-2xl font-bold text-white">{title}</h1>}
                {children}
            </div>
        </header>
    );
}
