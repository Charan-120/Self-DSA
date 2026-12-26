import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CustomQuestionPage } from './pages/CustomQuestionPage';
import { DashboardPage } from './pages/DashboardPage';
import { PlannerPage } from './pages/PlannerPage';
import { QuestionDetailPage } from './pages/QuestionDetailPage';
import { RevisionsPage } from './pages/RevisionsPage';
import { TopicsPage } from './pages/TopicsPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/topics" element={<TopicsPage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/revisions" element={<RevisionsPage />} />
        <Route path="/questions/new" element={<CustomQuestionPage />} />
        <Route path="/questions/:id/edit" element={<CustomQuestionPage />} />
        <Route path="/questions/:id" element={<QuestionDetailPage />} />
      </Routes>
    </Layout>
  );
}
