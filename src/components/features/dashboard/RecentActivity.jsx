import { Clock, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import Card from '../../ui/Card';
import { useWorkout } from '../../../contexts/WorkoutContext';
import { calculateWorkoutVolume } from '../../../utils/calculations';

export default function RecentActivity() {
    const { workouts } = useWorkout();
    const recentWorkouts = [...workouts]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    if (recentWorkouts.length === 0) {
        return null;
    }

    return (
        <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-4">RECENT ACTIVITY</h3>
            <div className="space-y-3">
                {recentWorkouts.map((workout) => {
                    const volume = calculateWorkoutVolume(workout);
                    const exerciseCount = workout.exercises?.length || 0;

                    return (
                        <Card key={workout.id} className="hover:border-white/20 transition-colors cursor-pointer">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock size={16} className="text-gray-400" />
                                        <span className="text-sm text-gray-400">
                                            {format(new Date(workout.date), 'MMM d, yyyy · h:mm a')}
                                        </span>
                                    </div>
                                    <p className="text-white font-medium mb-1">
                                        {exerciseCount} exercise{exerciseCount !== 1 ? 's' : ''}
                                    </p>
                                    <div className="flex items-center gap-2 text-sm text-gray-400">
                                        <TrendingUp size={14} className="text-electric-blue" />
                                        <span>{Math.round(volume).toLocaleString()} kg total</span>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
