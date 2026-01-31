import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, BarChart3, ListChecks } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function BottomNav() {
    const navItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/workout', icon: Dumbbell, label: 'Workout' },
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
        { path: '/exercises', icon: ListChecks, label: 'Exercises' }
    ];

    return (
        <nav className="glass fixed bottom-0 left-0 right-0 z-30 border-t border-white/10">
            <div className="flex items-center justify-around px-4 py-2 max-w-2xl mx-auto">
                {navItems.map(({ path, icon: Icon, label }) => (
                    <NavLink
                        key={path}
                        to={path}
                        className={({ isActive }) => cn(
                            'flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all duration-200',
                            'touch-target',
                            isActive
                                ? 'text-electric-blue'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                                <span className={cn(
                                    'text-xs font-medium',
                                    isActive && 'font-semibold'
                                )}>
                                    {label}
                                </span>
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
}
