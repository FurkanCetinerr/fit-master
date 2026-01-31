import Header from '../components/layout/Header';
import WeeklyStreak from '../components/features/dashboard/WeeklyStreak';
import QuickStart from '../components/features/dashboard/QuickStart';
import RecentTemplates from '../components/features/dashboard/RecentTemplates';
import MiniChart from '../components/features/dashboard/MiniChart';
import RecentActivity from '../components/features/dashboard/RecentActivity';

export default function Dashboard() {
    return (
        <div className="min-h-screen pb-20">
            <Header title="Fit App" sticky={false} />

            <main className="max-w-2xl mx-auto px-6 py-6">
                <WeeklyStreak />
                <QuickStart />
                <RecentTemplates />
                <MiniChart />
                <RecentActivity />
            </main>
        </div>
    );
}
