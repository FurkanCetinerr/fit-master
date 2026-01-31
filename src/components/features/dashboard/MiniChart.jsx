import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../../ui/Card';
import { useWorkout } from '../../../contexts/WorkoutContext';
import { getVolumeData } from '../../../utils/calculations';

export default function MiniChart() {
    const { workouts } = useWorkout();
    const volumeData = getVolumeData(workouts, 7);

    // If no data, show placeholder
    if (volumeData.length === 0) {
        return (
            <Card className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 mb-4">VOLUME (LAST 7 DAYS)</h3>
                <div className="h-40 flex items-center justify-center text-gray-500">
                    <p>No workout data yet</p>
                </div>
            </Card>
        );
    }

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-dark-zinc border border-white/10 rounded-lg px-3 py-2">
                    <p className="text-sm font-medium text-white">
                        {payload[0].payload.formattedDate}
                    </p>
                    <p className="text-sm text-electric-blue">
                        {Math.round(payload[0].value).toLocaleString()} kg
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <Card className="mb-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-4">VOLUME (LAST 7 DAYS)</h3>
            <ResponsiveContainer width="100%" height={160}>
                <LineChart data={volumeData}>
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
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                        type="monotone"
                        dataKey="volume"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </Card>
    );
}
