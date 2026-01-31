import Header from '../components/layout/Header';
import Card from '../components/ui/Card';
import { useWorkout } from '../contexts/WorkoutContext';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { getVolumeData, findPersonalRecords } from '../utils/calculations';
import { Trophy, TrendingUp } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';

export default function Analytics() {
    const { workouts } = useWorkout();

    // Volume chart data
    const volumeData = getVolumeData(workouts, 30);

    // Major lifts for PR tracking
    const majorLifts = ['squat', 'bench_press', 'deadlift', 'ohp'];

    // Calendar data
    const today = new Date();
    const monthStart = startOfMonth(today);
    const monthEnd = endOfMonth(today);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const workoutDays = new Set(
        workouts.map(w => format(new Date(w.date), 'yyyy-MM-dd'))
    );

    return (
        <div className="min-h-screen pb-20">
            <Header title="Analytics" />

            <main className="max-w-2xl mx-auto px-6 py-6">
                {/* Volume Chart */}
                <Card className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-400 mb-4">MONTHLY VOLUME</h3>
                    {volumeData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={volumeData}>
                                <XAxis
                                    dataKey="formattedDate"
                                    stroke="#666"
                                    style={{ fontSize: '12px' }}
                                />
                                <YAxis
                                    stroke="#666"
                                    style={{ fontSize: '12px' }}
                                    tickFormatter={(value) => `${Math.round(value / 1000)}k`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#121212',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '8px'
                                    }}
                                    formatter={(value) => [`${Math.round(value).toLocaleString()} kg`, 'Volume']}
                                />
                                <Bar dataKey="volume" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-40 flex items-center justify-center text-gray-500">
                            No workout data yet
                        </div>
                    )}
                </Card>

                {/* Calendar View */}
                <Card className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-400 mb-4">
                        {format(today, 'MMMM yyyy').toUpperCase()}
                    </h3>
                    <div className="grid grid-cols-7 gap-2">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                            <div key={idx} className="text-center text-sm font-semibold text-gray-500 py-2">
                                {day}
                            </div>
                        ))}
                        {daysInMonth.map((day, idx) => {
                            const dateKey = format(day, 'yyyy-MM-dd');
                            const hasWorkout = workoutDays.has(dateKey);
                            const isToday = isSameDay(day, today);

                            return (
                                <div
                                    key={idx}
                                    className={`
                    aspect-square flex items-center justify-center rounded-lg text-sm
                    ${hasWorkout ? 'bg-electric-blue text-white font-semibold' : 'text-gray-500'}
                    ${isToday && !hasWorkout ? 'border-2 border-electric-blue' : ''}
                  `}
                                >
                                    {format(day, 'd')}
                                </div>
                            );
                        })}
                    </div>
                </Card>

                {/* Personal Records */}
                <Card className="mb-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Trophy size={20} className="text-yellow-500" />
                        <h3 className="text-sm font-semibold text-gray-400">PERSONAL RECORDS</h3>
                    </div>

                    <div className="space-y-3">
                        {majorLifts.map(liftId => {
                            const prs = findPersonalRecords(workouts, liftId);

                            if (prs.maxWeight === 0) return null;

                            const liftNames = {
                                squat: 'Squat',
                                bench_press: 'Bench Press',
                                deadlift: 'Deadlift',
                                ohp: 'Overhead Press'
                            };

                            return (
                                <div key={liftId} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                                    <div>
                                        <h4 className="font-semibold text-white">{liftNames[liftId]}</h4>
                                        <p className="text-sm text-gray-400">Max Weight</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-electric-blue">{prs.maxWeight}</p>
                                        <p className="text-xs text-gray-500">kg</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {workouts.length === 0 && (
                        <p className="text-center text-gray-500 py-8">
                            Complete workouts to track PRs
                        </p>
                    )}
                </Card>

                {/* Stats Summary */}
                <div className="grid grid-cols-2 gap-4">
                    <Card>
                        <div className="flex items-center gap-2 mb-2">
                            <TrendingUp size={18} className="text-electric-blue" />
                            <h4 className="text-sm font-semibold text-gray-400">TOTAL WORKOUTS</h4>
                        </div>
                        <p className="text-3xl font-bold text-white">{workouts.length}</p>
                    </Card>

                    <Card>
                        <div className="flex items-center gap-2 mb-2">
                            <TrendingUp size={18} className="text-success-green" />
                            <h4 className="text-sm font-semibold text-gray-400">THIS MONTH</h4>
                        </div>
                        <p className="text-3xl font-bold text-white">
                            {workouts.filter(w => {
                                const workoutDate = new Date(w.date);
                                return workoutDate >= monthStart && workoutDate <= monthEnd;
                            }).length}
                        </p>
                    </Card>
                </div>
            </main>
        </div>
    );
}
