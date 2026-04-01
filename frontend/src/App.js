import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';
import StaffPage from './pages/StaffPage';
import StudentPage from './pages/StudentPage';
import DonorPage from './pages/DonorPage';
import FinanceIncomePage from './pages/FinanceIncomePage';
import FinanceExpensePage from './pages/FinanceExpensePage';
import FinanceReportsPage from './pages/FinanceReportsPage';
import DonationsPage from './pages/DonationsPage';
import ChatPage from './pages/ChatPage';
import ComplaintsPage from './pages/ComplaintsPage';
import FilesPage from './pages/FilesPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
      <Route path="/staff" element={<Layout><StaffPage /></Layout>} />
      <Route path="/students" element={<Layout><StudentPage /></Layout>} />
      <Route path="/donors" element={<Layout><DonorPage /></Layout>} />
      <Route path="/finance/income" element={<Layout><FinanceIncomePage /></Layout>} />
      <Route path="/finance/expense" element={<Layout><FinanceExpensePage /></Layout>} />
      <Route path="/finance/reports" element={<Layout><FinanceReportsPage /></Layout>} />
      <Route path="/donations" element={<Layout><DonationsPage /></Layout>} />
      <Route path="/chat" element={<Layout><ChatPage /></Layout>} />
      <Route path="/complaints" element={<Layout><ComplaintsPage /></Layout>} />
      <Route path="/files" element={<Layout><FilesPage /></Layout>} />
      <Route path="/settings" element={<Layout><SettingsPage /></Layout>} />
      <Route path="/*" element={<Layout><Dashboard /></Layout>} />
    </Routes>
  );
}

export default App;
