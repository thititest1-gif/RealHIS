import { useEffect, useState } from 'react';
import NavToggle from '../components/NavToggle.jsx';
import Topbar from '../components/Topbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Dashboard from './DashboardPage.jsx';
import PatientWorkspace from './PatientWorkspacePage.jsx';
import PatientActions from '../components/PatientActions.jsx';
import AssessmentForm from './AssessmentFormPage.jsx';
import PatientDocuments from './PatientDocumentsPage.jsx';
import NursingCarePage from './NursingCarePage.jsx';
import HealthAssessmentPage from './HealthAssessmentPage.jsx';
import PageSkeleton from '../components/PageSkeleton.jsx';
import '../styles/page-skeleton.css';

const PAGE_TITLES = {
  dashboard: 'หน้าหลัก',
  assessment: 'ฟอร์มประเมิน',
  documents: 'เอกสารผู้ป่วย',
  'nursing-care': 'การพยาบาล',
  'health-assessment': 'Health Assessment',
};

export default function DoctorStation() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [pageLoading, setPageLoading] = useState(true);

  const navigatePage = (page) => {
    if (page === currentPage) return;
    setPageLoading(true);
    setCurrentPage(page);
  };

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => setPageLoading(false), 450);
    return () => window.clearTimeout(loadingTimer);
  }, [currentPage]);

  useEffect(() => {
    const handleChoice = (event) => {
      const button = event.target.closest('button.choice');
      if (!button) return;
      const row = button.closest('.history-row, .history-choice-group');
      if (!row) return;
      row.querySelectorAll('button.choice').forEach((item) => {
        item.classList.remove('selected');
        item.classList.add('muted');
      });
      button.classList.add('selected');
      button.classList.remove('muted');
    };

    const handleTriage = (event) => {
      const button = event.target.closest('.triage-grid button');
      if (!button) return;
      button.parentElement.querySelectorAll('button').forEach((item) => {
        item.classList.remove('level-one', 'active-level');
      });
      button.classList.add('active-level');
    };

    document.addEventListener('click', handleChoice);
    document.addEventListener('click', handleTriage);
    return () => {
      document.removeEventListener('click', handleChoice);
      document.removeEventListener('click', handleTriage);
    };
  }, []);

  return (
    <>
      <NavToggle />
      <Topbar pageTitle={PAGE_TITLES[currentPage] || 'ตรวจผู้ป่วยใน'} />
      <Sidebar currentPage={currentPage} onNavigate={navigatePage} />
      {pageLoading ? <PageSkeleton page={currentPage} /> : currentPage === 'dashboard' ? (
        <Dashboard onOpenPatient={() => navigatePage('workspace')} onNavigate={navigatePage} />
      ) : currentPage === 'assessment' ? (
        <AssessmentForm />
      ) : currentPage === 'documents' ? (
        <PatientDocuments />
      ) : currentPage === 'nursing-care' ? (
        <NursingCarePage />
      ) : currentPage === 'health-assessment' ? (
        <HealthAssessmentPage />
      ) : (
        <>
          <PatientWorkspace />
          <PatientActions />
        </>
      )}
    </>
  );
}

