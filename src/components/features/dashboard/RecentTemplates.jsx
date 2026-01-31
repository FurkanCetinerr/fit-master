import { useNavigate } from 'react-router-dom';
import { Play, ChevronRight } from 'lucide-react';
import Card from '../../ui/Card';
import Button from '../../ui/Button';
import { useWorkout } from '../../../contexts/WorkoutContext';
import { useToast } from '../../ui/Toast';

export default function RecentTemplates() {
    const navigate = useNavigate();
    const { routines, startWorkout } = useWorkout();
    const { addToast } = useToast();

    const handleStartRoutine = (routine) => {
        startWorkout(routine.exercises);
        addToast(`Started ${routine.name}`, 'success');
        navigate('/workout');
    };

    if (routines.length === 0) {
        return null;
    }

    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-400">MY ROUTINES</h3>
                <button className="text-electric-blue text-sm font-medium hover:underline">
                    See All
                </button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
                {routines.slice(0, 5).map((routine) => (
                    <Card
                        key={routine.id}
                        className="min-w-[280px] flex-shrink-0 hover:border-electric-blue/40 transition-all cursor-pointer"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                                <h4 className="font-semibold text-white mb-1">{routine.name}</h4>
                                <p className="text-sm text-gray-400">
                                    {routine.exercises?.length || 0} exercises
                                </p>
                            </div>
                            <ChevronRight size={20} className="text-gray-400" />
                        </div>

                        <Button
                            variant="primary"
                            size="sm"
                            className="w-full"
                            onClick={() => handleStartRoutine(routine)}
                        >
                            <div className="flex items-center justify-center gap-2">
                                <Play size={16} />
                                <span>Start</span>
                            </div>
                        </Button>
                    </Card>
                ))}
            </div>
        </div>
    );
}
