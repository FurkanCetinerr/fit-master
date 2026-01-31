import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Button from '../../ui/Button';
import { useWorkout } from '../../../contexts/WorkoutContext';
import { useToast } from '../../ui/Toast';

export default function QuickStart() {
    const navigate = useNavigate();
    const { startWorkout } = useWorkout();
    const { addToast } = useToast();

    const handleStartWorkout = () => {
        startWorkout([]);
        addToast('Workout started!', 'success');
        navigate('/workout');
    };

    return (
        <Button
            variant="primary"
            size="lg"
            className="w-full mb-6"
            onClick={handleStartWorkout}
        >
            <div className="flex items-center justify-center gap-3">
                <Plus size={24} />
                <span>Start Empty Workout</span>
            </div>
        </Button>
    );
}
