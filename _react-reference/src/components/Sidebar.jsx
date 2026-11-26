import { Fragment } from 'react';
import {
  Activity, Accessibility, ClipboardCheck, ClipboardList, ClipboardPenLine,
  FileCheck2, FileText, Files, FlaskConical, HeartPulse, LayoutDashboard,
  LogOut, MessageCircle, NotebookPen, Package, Pill, ScanLine, Stethoscope,
  Syringe, UserRound, HandHeart, ClipboardPlus, ClipboardType, Microscope
} from 'lucide-react';

const navigationSections = [
  {
    title: 'NURSING & ASSESSMENT',
    items: [
      { label: 'พยาบาล', href: '#nursing', active: true, icon: HeartPulse },
      { label: 'ฟอร์มประเมิน', href: '#assessment-form', icon: ClipboardPenLine },
      { label: 'เอกสารผู้ป่วย', href: '#documents', icon: Files },
      { label: 'Health Assessment', href: '#health-assessment', icon: Activity },
      { label: 'PI, PE', href: '#pi-pe', icon: Stethoscope },
      { label: 'Focus Note', href: '#focus-note', icon: NotebookPen },
      { label: 'การพยาบาล', href: '#nursing-care', icon: HandHeart },
      { label: 'สัญญาณชีพ', href: '#vitals', icon: HeartPulse },
    ],
  },
  {
    title: 'DIAGNOSIS & TREATMENT',
    items: [
      { label: 'DX', href: '#diagnosis', icon: ClipboardCheck },
      { label: 'Progress Note', href: '#progress-note', icon: FileText },
      { label: 'Doctor Order', href: '#doctor-order', icon: ClipboardPlus },
      { label: 'Doctor Order View', href: '#doctor-order-view', icon: ClipboardList },
      { label: 'Med Order', href: '#med-order', icon: Pill },
      { label: 'Med Reconcile', href: '#med-reconcile', icon: FileCheck2 },
      { label: 'เวชภัณฑ์ / ยา', href: '#medical-supplies', icon: Package },
      { label: 'LAB', href: '#lab', icon: FlaskConical },
      { label: 'X-RAY', href: '#xray', icon: ScanLine },
      { label: 'หัตถการ/อื่นๆ', href: '#procedures', icon: Syringe },
      { label: 'ผ่าตัด/วิสัญญี', href: '#surgery-anesthesia', icon: Activity },
    ],
  },
  {
    title: 'REHAB, CONSULT & DISCHARGE',
    items: [
      { label: 'Rehab Assessment', href: '#rehab-assessment', icon: Accessibility },
      { label: 'Rehab Request', href: '#rehab-request', icon: ClipboardPlus },
      { label: 'CONSULT', href: '#consult', icon: MessageCircle },
      { label: 'แบบประเมิน', href: '#forms', icon: ClipboardType },
      { label: 'Hospital Summary', href: '#hospital-summary', icon: FileCheck2 },
      { label: 'จำหน่าย', href: '#discharge', icon: LogOut },
    ],
  },
];

export default function Sidebar({ currentPage = 'dashboard', onNavigate = () => {} }) {
  return (
    <div className="sidebar-mount" style={{ display: 'contents' }}>
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="SOFTCON">
          <img className="brand-logo" src="/images/softcon-logo.png" alt="SOFTCON" />
        </a>

        <button type="button" className={`nav dashboard-nav${currentPage === 'dashboard' ? ' active' : ''}`} onClick={() => onNavigate('dashboard')}>
          <i aria-hidden="true"><LayoutDashboard size={17} strokeWidth={1.8} /></i>
          <span>หน้าหลัก</span>
        </button>

        {navigationSections.map((section) => (
          <Fragment key={section.title}>
            <div className="nav-caption">{section.title}</div>
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  className={(item.href === '#assessment-form' && currentPage === 'assessment') || (item.href === '#documents' && currentPage === 'documents') || (item.href === '#nursing-care' && currentPage === 'nursing-care') || (item.href === '#health-assessment' && currentPage === 'health-assessment') || (item.active && currentPage === 'workspace') ? 'nav active' : 'nav'}
                  href={item.href}
                  key={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(item.href === '#assessment-form' ? 'assessment' : item.href === '#documents' ? 'documents' : item.href === '#nursing-care' ? 'nursing-care' : item.href === '#health-assessment' ? 'health-assessment' : 'workspace');
                    window.location.hash = item.href;
                  }}
                >
                  <i aria-hidden="true"><Icon size={17} strokeWidth={1.8} /></i>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </Fragment>
        ))}

        <div className="sidebar-foot">
          <span className="online" />
          ระบบพร้อมใช้งาน
          <small>v1.0</small>
        </div>
      </aside>
    </div>
  );
}

