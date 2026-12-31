import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import PublicRoute from './PublicRoute'
import MainLayout from '../components/layout/MainLayout'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import ForgotPassword from '../pages/auth/ForgotPassword'
import Dashboard from '../pages/Dashboard'
import Tasks from '../pages/tasks/Tasks'
import Habits from '../pages/habits/Habits'
import Goals from '../pages/goals/Goals'
import Journal from '../pages/journal/Journal'
import Reports from '../pages/reports/Reports'
import DailyTrackingPage from '../pages/tracking/DailyTrackingPage'
import WeeklyTrackingPage from '../pages/tracking/WeeklyTrackingPage'
import MonthlyTrackingPage from '../pages/tracking/MonthlyTrackingPage'
import StreaksPage from '../pages/tracking/StreaksPage'
import MissedActivitiesPage from '../pages/tracking/MissedActivitiesPage'
import Settings from '../pages/settings/Settings'
import ReminderSettings from '../pages/settings/ReminderSettings'
import Profile from '../pages/Profile'

export default function AppRoutes() {
  return <Routes>
    <Route element={<PublicRoute />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Route>
    <Route element={<ProtectedRoute />}>
      <Route element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/tracking/daily" element={<DailyTrackingPage />} />
        <Route path="/tracking/weekly" element={<WeeklyTrackingPage />} />
        <Route path="/tracking/monthly" element={<MonthlyTrackingPage />} />
        <Route path="/tracking/streaks" element={<StreaksPage />} />
        <Route path="/tracking/missed" element={<MissedActivitiesPage />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/reminders" element={<ReminderSettings />} />
      </Route>
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}