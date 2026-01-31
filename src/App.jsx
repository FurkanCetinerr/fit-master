import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { WorkoutProvider } from './contexts/WorkoutContext';
import { ToastProvider } from './components/ui/Toast';
import BottomNav from './components/layout/BottomNav';
import Dashboard from './pages/Dashboard';
import ActiveWorkout from './pages/ActiveWorkout';
import Analytics from './pages/Analytics';
import ExerciseManager from './pages/ExerciseManager';

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route
                    path="/"
                    element={
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Dashboard />
                        </motion.div>
                    }
                />
                <Route
                    path="/workout"
                    element={
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ActiveWorkout />
                        </motion.div>
                    }
                />
                <Route
                    path="/analytics"
                    element={
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Analytics />
                        </motion.div>
                    }
                />
                <Route
                    path="/exercises"
                    element={
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ExerciseManager />
                        </motion.div>
                    }
                />
            </Routes>
        </AnimatePresence>
    );
}

function App() {
    return (
        <Router>
            <WorkoutProvider>
                <ToastProvider>
                    <div className="bg-oled-black min-h-screen">
                        <AnimatedRoutes />
                        <BottomNav />
                    </div>
                </ToastProvider>
            </WorkoutProvider>
        </Router>
    );
}

export default App;
