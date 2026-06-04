import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Profile from './pages/Profile';
import Schedule from './pages/Schedule';
import StudentsList from './pages/StudentsList';
import StudentDetail from './pages/StudentDetail';
import GroupsList from './pages/GroupsList';
import GroupDetail from './pages/GroupDetail';
import Questions from './pages/Questions';
import Materials from './pages/Materials';
import KPIStats from './pages/KPIStats';
import LessonReport from './pages/LessonReport';

// Placeholder components for pages

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppShell />}>
          <Route index element={<Navigate to="/schedule" replace />} />
          <Route path="profile" element={<Profile />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="students" element={<StudentsList />} />
          <Route path="students/:id" element={<StudentDetail />} />
          <Route path="groups" element={<GroupsList />} />
          <Route path="groups/:id" element={<GroupDetail />} />
          <Route path="kpi" element={<KPIStats />} />
          <Route path="questions" element={<Questions />} />
          <Route path="materials" element={<Materials />} />
          <Route path="report/:lessonId" element={<LessonReport />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
