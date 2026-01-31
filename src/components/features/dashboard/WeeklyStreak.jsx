import { useWorkout } from '../../../contexts/WorkoutContext';
import { getWeekWorkoutDays } from '../../../utils/calculations';
import { cn } from '../../../utils/cn';
import Card from '../../ui/Card';

export default function WeeklyStreak() {
    const { workouts } = useWorkout();
    const weekDays = getWeekWorkoutDays(workouts);

    return (
        <Card className="mb-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-4">THIS WEEK</h3>
            <div className="flex justify-between gap-2">
                {weekDays.map(({ date, dayName, hasWorkout }) => (
                    <div
                        key={date.toString()}
                        className="flex flex-col items-center gap-2 flex-1"
                    >
                        <div className={cn(
                            'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all',
                            hasWorkout
                                ? 'bg-electric-blue text-white shadow-lg shadow-blue-500/30'
                                : 'bg-zinc-800 text-gray-500'
                        )}>
                            {dayName}
                        </div>
                        {hasWorkout && (
                            <div className="w-1.5 h-1.5 rounded-full bg-electric-blue" />
                        )}
                    </div>
                ))}
            </div>
        </Card>
    );
}
