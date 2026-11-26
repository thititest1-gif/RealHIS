export default function PageSkeleton({ page = 'dashboard' }) {
  const patientPage = ['workspace', 'nursing-care', 'health-assessment'].includes(page);
  const dashboard = page === 'dashboard';
  return (
    <main className={`page-skeleton ${dashboard ? 'page-skeleton-dashboard' : patientPage ? 'page-skeleton-patient' : 'page-skeleton-content'}`} aria-label="กำลังโหลดหน้า" aria-busy="true">
      {dashboard ? (
        <>
          <div className="skeleton-dashboard-top">
            <div className="skeleton-block skeleton-welcome" />
            {Array.from({ length: 4 }, (_, i) => <div className="skeleton-block skeleton-metric" key={i} />)}
          </div>
          <div className="skeleton-dashboard-grid">
            <div className="skeleton-panel"><div className="skeleton-line wide" /><div className="skeleton-line medium" /><div className="skeleton-table"><i /><i /><i /><i /></div></div>
            <div className="skeleton-panel"><div className="skeleton-line wide" />{Array.from({ length: 5 }, (_, i) => <div className="skeleton-line" key={i} />)}</div>
            <div className="skeleton-panel"><div className="skeleton-line wide" />{Array.from({ length: 4 }, (_, i) => <div className="skeleton-line medium" key={i} />)}</div>
          </div>
          <div className="skeleton-dashboard-bottom">{Array.from({ length: 3 }, (_, i) => <div className="skeleton-panel" key={i}><div className="skeleton-line wide" /><div className="skeleton-line" /><div className="skeleton-line medium" /></div>)}</div>
        </>
      ) : patientPage ? (
        <>
          <aside className="skeleton-profile">
            <div className="skeleton-avatar" /><div className="skeleton-line medium" />
            <div className="skeleton-tags"><i /><i /></div>
            {Array.from({ length: 10 }, (_, i) => <div className="skeleton-line" key={i} />)}
          </aside>
          <section className="skeleton-patient-main">
            <div className="skeleton-heading"><div className="skeleton-line medium" /><div className="skeleton-actions"><i /><i /><i /></div></div>
            <div className="skeleton-card-grid">{Array.from({ length: page === 'health-assessment' ? 4 : 3 }, (_, i) => <div className="skeleton-panel skeleton-form-card" key={i}><div className="skeleton-line wide" />{Array.from({ length: 6 }, (_, j) => <div className="skeleton-form-row" key={j}><i /><span /></div>)}</div>)}</div>
          </section>
        </>
      ) : page === 'assessment' ? (
        <div className="skeleton-assessment-layout"><div className="skeleton-panel"><div className="skeleton-line wide" />{Array.from({ length: 9 }, (_, i) => <div className="skeleton-line" key={i} />)}</div><div className="skeleton-panel"><div className="skeleton-line wide" />{Array.from({ length: 8 }, (_, i) => <div className="skeleton-form-row" key={i}><i /><span /></div>)}</div></div>
      ) : (
        <div className="skeleton-documents-layout"><div className="skeleton-panel"><div className="skeleton-line wide" />{Array.from({ length: 14 }, (_, i) => <div className="skeleton-line" key={i} />)}</div><div className="skeleton-panel"><div className="skeleton-heading"><div className="skeleton-line medium" /><div className="skeleton-actions"><i /><i /></div></div><div className="skeleton-line wide" /><div className="skeleton-table"><i /><i /><i /><i /><i /><i /></div></div></div>
      )}
    </main>
  );
}
