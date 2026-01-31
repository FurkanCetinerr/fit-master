import { useState } from 'react';
import { Search, Plus, Dumbbell } from 'lucide-react';
import Header from '../components/layout/Header';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useWorkout } from '../contexts/WorkoutContext';
import { useToast } from '../components/ui/Toast';
import { cn } from '../utils/cn';
import { MUSCLE_GROUPS, EQUIPMENT } from '../utils/exerciseDatabase';

export default function ExerciseManager() {
    const { allExercises, addCustomExercise } = useWorkout();
    const { addToast } = useToast();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMuscle, setSelectedMuscle] = useState('All');
    const [showAddModal, setShowAddModal] = useState(false);
    const [newExercise, setNewExercise] = useState({
        name: '',
        primaryMuscle: '',
        equipment: ''
    });

    const muscles = ['All', ...Object.values(MUSCLE_GROUPS)];

    // Filter exercises
    const filtered = allExercises.filter(ex => {
        const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesMuscle = selectedMuscle === 'All' || ex.primaryMuscle === selectedMuscle;
        return matchesSearch && matchesMuscle;
    });

    const handleAddCustom = () => {
        if (!newExercise.name || !newExercise.primaryMuscle || !newExercise.equipment) {
            addToast('Please fill all fields', 'error');
            return;
        }

        addCustomExercise(newExercise);
        addToast('Custom exercise added!', 'success');
        setShowAddModal(false);
        setNewExercise({ name: '', primaryMuscle: '', equipment: '' });
    };

    return (
        <div className="min-h-screen pb-20">
            <Header title="Exercises">
                <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setShowAddModal(true)}
                >
                    <div className="flex items-center gap-2">
                        <Plus size={18} />
                        <span>Custom</span>
                    </div>
                </Button>
            </Header>

            <main className="max-w-2xl mx-auto px-6 py-6">
                {/* Search */}
                <div className="relative mb-4">
                    <Input
                        placeholder="Search exercises..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                {/* Muscle filter */}
                <div className="flex gap-2 overflow-x-auto mb-6 pb-2">
                    {muscles.map(muscle => (
                        <button
                            key={muscle}
                            onClick={() => setSelectedMuscle(muscle)}
                            className={cn(
                                'px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap',
                                selectedMuscle === muscle
                                    ? 'bg-electric-blue text-white'
                                    : 'bg-dark-zinc border border-white/10 text-gray-400 hover:bg-zinc-800'
                            )}
                        >
                            {muscle}
                        </button>
                    ))}
                </div>

                {/* Exercise count */}
                <p className="text-sm text-gray-400 mb-4">
                    Showing {filtered.length} exercise{filtered.length !== 1 ? 's' : ''}
                </p>

                {/* Exercise list */}
                <div className="space-y-3">
                    {filtered.map(exercise => (
                        <Card key={exercise.id} className="hover:border-white/20 transition-colors">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-electric-blue/10 rounded-lg">
                                    <Dumbbell size={24} className="text-electric-blue" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-white mb-1">
                                        {exercise.name}
                                        {exercise.isCustom && (
                                            <span className="ml-2 text-xs bg-electric-blue/20 text-electric-blue px-2 py-0.5 rounded">
                                                Custom
                                            </span>
                                        )}
                                    </h4>
                                    <p className="text-sm text-gray-400">
                                        {exercise.primaryMuscle} · {exercise.equipment}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No exercises found</p>
                    </div>
                )}
            </main>

            {/* Add Custom Exercise Modal */}
            <Modal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                title="Add Custom Exercise"
            >
                <div className="space-y-4">
                    <Input
                        label="Exercise Name"
                        placeholder="e.g., Cable Fly"
                        value={newExercise.name}
                        onChange={(e) => setNewExercise({ ...newExercise, name: e.target.value })}
                    />

                    <div>
                        <label className="text-sm font-medium text-gray-400 mb-2 block">
                            Primary Muscle
                        </label>
                        <select
                            value={newExercise.primaryMuscle}
                            onChange={(e) => setNewExercise({ ...newExercise, primaryMuscle: e.target.value })}
                            className="w-full bg-zinc-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-electric-blue focus:outline-none"
                        >
                            <option value="">Select muscle group</option>
                            {Object.values(MUSCLE_GROUPS).map(muscle => (
                                <option key={muscle} value={muscle}>{muscle}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-400 mb-2 block">
                            Equipment
                        </label>
                        <select
                            value={newExercise.equipment}
                            onChange={(e) => setNewExercise({ ...newExercise, equipment: e.target.value })}
                            className="w-full bg-zinc-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-electric-blue focus:outline-none"
                        >
                            <option value="">Select equipment</option>
                            {Object.values(EQUIPMENT).map(equip => (
                                <option key={equip} value={equip}>{equip}</option>
                            ))}
                        </select>
                    </div>

                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full"
                        onClick={handleAddCustom}
                    >
                        Add Exercise
                    </Button>
                </div>
            </Modal>
        </div>
    );
}
