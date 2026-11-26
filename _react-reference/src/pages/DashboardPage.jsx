import '../styles/dashboard.css';
const patients = [
  {
    hn: "690003621",
    an: "690006033",
    name: "จ้า ใจดี",
    ward: "อายุรกรรมชาย",
    bed: "A-12",
    status: "กำลังรักษา",
    tone: "blue",
  },
  {
    hn: "690003622",
    an: "690006034",
    name: "สมชาย ทดสอบ",
    ward: "อายุรกรรมหญิง",
    bed: "B-04",
    status: "รอตรวจ",
    tone: "orange",
  },
  {
    hn: "690003623",
    an: "690006035",
    name: "สมหญิง ตัวอย่าง",
    ward: "ศัลยกรรม",
    bed: "C-08",
    status: "เตรียมจำหน่าย",
    tone: "green",
  },
  {
    hn: "690003624",
    an: "690006036",
    name: "วิชัย ทดสอบระบบ",
    ward: "อายุรกรรมชาย",
    bed: "A-16",
    status: "กำลังรักษา",
    tone: "blue",
  },
];
const metrics = [
  {
    label: "ผู้ป่วยในทั้งหมด",
    value: "128",
    note: "ผู้ป่วยที่ Admit อยู่",
    icon: "users",
    tone: "blue",
  },
  {
    label: "รับเข้าใหม่วันนี้",
    value: "12",
    note: "รายการรับเข้าวันนี้",
    icon: "user-plus",
    tone: "cyan",
  },
  {
    label: "รอตรวจ / ประเมิน",
    value: "08",
    note: "รอการดำเนินการ",
    icon: "clipboard",
    tone: "orange",
  },
  {
    label: "เตรียมจำหน่าย",
    value: "06",
    note: "รอขั้นตอนจำหน่าย",
    icon: "log-out",
    tone: "green",
  },
];
function MetricIcon({ type }) {
  const paths = {
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" />
      </>
    ),
    "user-plus": (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0M19 8v6M16 11h6" />
      </>
    ),
    clipboard: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V2h6v2M8 10h8M8 14h8M8 18h4" />
      </>
    ),
    "log-out": (
      <>
        <path d="M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5M10 16l4-4-4-4M14 12H3" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}
function DashboardIcon({ name, size = 17 }) {
  const icons = {
    patients: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    status: <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
    menu: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    summary: <><path d="M4 19V5M4 19h16" /><rect x="7" y="11" width="3" height="5" rx="1" /><rect x="13" y="7" width="3" height="9" rx="1" /></>,
    latest: <><circle cx="11" cy="8" r="4" /><path d="M3 21a8 8 0 0 1 16 0M19 8v6M16 11h6" /></>,
    alert: <><path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 4h.01" /></>,
    add: <><path d="M12 5v14M5 12h14" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    prescription: <><path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M8 8h8m-8 4h3m2 0 3 4m0-4-3 4" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2h6v2M8 10h8M8 14h8" /></>
  };
  return <svg className="dashboard-icon" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}
function PanelIcon({ name }) {
  return <span className="dash-panel-icon"><DashboardIcon name={name} size={16} /></span>;
}

export default function Dashboard({ onNavigate = () => {} }) {
  return (
    <main className="dashboard-page dashboard-reference-layout">
      <section className="dashboard-top-grid">
        <div className="dashboard-welcome">
          <span className="dashboard-eyebrow">SOFTCON · DOCTOR STATION</span>
          <h1>
            ภาพรวมการดูแล<br></br> ผู้ป่วย
          </h1>
          <p>ติดตามผู้ป่วยในและงานที่ต้องดำเนินการประจำวัน</p>

          <div className="welcome-image" aria-hidden="true">
            <img src="/images/doctor-care-banner.jpg" alt="" />
          </div>
          <span className="welcome-watermark">DS</span>
        </div>
        {metrics.map((item) => (
          <article className="dashboard-metric" key={item.label}>
            <div className={`metric-icon ${item.tone}`}>
              <MetricIcon type={item.icon} />
            </div>
            <div className="metric-copy">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <small>{item.note}</small>
            </div>
          </article>
        ))}
      </section>
      <section className="dashboard-middle-grid">
        <section className="dashboard-panel schedule-panel">
          <div className="panel-heading">
            <div className="panel-title-wrap">
              <PanelIcon name="patients" />
              <div>
                <h2>รายการผู้ป่วยที่ต้องดูแล</h2>
                
              </div>
            </div>
            <button type="button" className="text-action">
              ดูทั้งหมด
            </button>
          </div>
          <div className="schedule-date-strip">
            <div className="selected">
              <b>วันนี้</b>
              <span>รายการล่าสุด</span>
            </div>
            <div>
              <b>รับเข้าใหม่</b>
              <span>12 ราย</span>
            </div>
            <div>
              <b>รอตรวจ</b>
              <span>08 ราย</span>
            </div>
            <div>
              <b>จำหน่าย</b>
              <span>06 ราย</span>
            </div>
          </div>
          <div className="dashboard-table-wrap">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>HN</th>
                  <th>ชื่อผู้ป่วย</th>
                  <th>หอผู้ป่วย / เตียง</th>
                  <th>สถานะ</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {patients.slice(0, 3).map((patient) => (
                  <tr key={patient.an}>
                    <td>{patient.hn}</td>
                    <td>
                      <strong>{patient.name}</strong>
                      <small>AN {patient.an}</small>
                    </td>
                    <td>
                      <span>{patient.ward}</span>
                      <small>เตียง {patient.bed}</small>
                    </td>
                    <td>
                      <span className={`patient-status ${patient.tone}`}>
                        {patient.status}
                      </span>
                    </td>
                    <td>
                      <button className="row-open" type="button">
                        เปิด
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="dashboard-panel status-panel">
          <div className="panel-heading">
            <div className="panel-title-wrap">
              <PanelIcon name="status" />
              <div>
                <h2>สถานะงานดูแลผู้ป่วย</h2>
                
              </div>
            </div>
            <button className="text-action">ดูทั้งหมด</button>
          </div>
          <div className="status-plain-list">
            <div>
              <span>ผู้ป่วยในทั้งหมด</span>
              <strong>128 ราย</strong>
            </div>
            <div>
              <span>กำลังรักษา</span>
              <strong>114 ราย</strong>
            </div>
            <div>
              <span>รอตรวจ / ประเมิน</span>
              <strong>08 ราย</strong>
            </div>
            <div>
              <span>เตรียมจำหน่าย</span>
              <strong>06 ราย</strong>
            </div>
          </div>
          <div className="status-foot">
            <span>รับเข้าใหม่วันนี้</span>
            <b>12 ราย</b>
          </div>
        </section>
        <section className="dashboard-panel quick-panel">
          <div className="panel-heading">
            <div className="panel-title-wrap">
              <PanelIcon name="menu" />
              <div>
                <h2>เมนูด่วน</h2>
                <p>ทางลัดการทำงาน</p>
              </div>
            </div>
          </div>
          <div className="quick-grid">
            <button type="button" onClick={() => onNavigate('workspace')}>
              <span><DashboardIcon name="patients" /></span>
              <b>ข้อมูลผู้ป่วย</b>
            </button>
            <button type="button" onClick={() => onNavigate('assessment')}>
              <span><DashboardIcon name="clipboard" /></span>
              <b>ฟอร์มประเมิน</b>
            </button>
            <button type="button" onClick={() => onNavigate('documents')}>
              <span><DashboardIcon name="file" /></span>
              <b>เอกสารผู้ป่วย</b>
            </button>
            <button type="button" onClick={() => onNavigate('nursing-care')}>
              <span><DashboardIcon name="prescription" /></span>
              <b>บันทึกการพยาบาล</b>
            </button>
          </div>
        </section>
      </section>
      <section className="dashboard-bottom-grid">
        <section className="dashboard-panel trend-panel">
          <div className="panel-heading">
            <div className="panel-title-wrap">
              <PanelIcon name="summary" />
              <div>
                <h2>สรุปงานประจำวัน</h2>
                
              </div>
            </div>
          </div>
          <div className="daily-work-list">
            <div>
              <span>รับผู้ป่วยใหม่</span>
              <strong>12 ราย</strong>
            </div>
            <div>
              <span>ตรวจเยี่ยมผู้ป่วย</span>
              <strong>24 ราย</strong>
            </div>
            <div>
              <span>ทบทวนผลตรวจ</span>
              <strong>05 รายการ</strong>
            </div>
            <div>
              <span>เตรียมจำหน่าย</span>
              <strong>06 ราย</strong>
            </div>
          </div>
        </section>
        <section className="dashboard-panel latest-panel">
          <div className="panel-heading">
            <div className="panel-title-wrap">
              <PanelIcon name="latest" />
              <div>
                <h2>ผู้ป่วยล่าสุด</h2>
                
              </div>
            </div>
            <button className="text-action">ดูทั้งหมด</button>
          </div>
          <div className="latest-list">
            {patients.slice(0, 3).map((patient) => (
              <button className="latest-row" key={patient.an} type="button">
                <span className="patient-avatar">
                  {patient.name.slice(0, 1)}
                </span>
                <span className="latest-name">
                  <b>{patient.name}</b>
                  <small>HN: {patient.hn}</small>
                </span>
                <span className={`patient-status ${patient.tone}`}>
                  {patient.status}
                </span>
              </button>
            ))}
          </div>
        </section>
        <section className="dashboard-panel alerts-panel">
          <div className="panel-heading">
            <div className="panel-title-wrap">
              <PanelIcon name="alert" />
              <div>
                <h2>งานที่ต้องติดตาม</h2>
                
              </div>
            </div>
          </div>
          <div className="alert-list">
            <div>
              <i className="orange"><DashboardIcon name="clock" size={15} /></i>
              <span>
                <b>รอตรวจผู้ป่วย</b>
                <small>มีผู้ป่วยรอประเมิน 8 ราย</small>
              </span>
            </div>
            <div>
              <i className="blue"><DashboardIcon name="clipboard" size={15} /></i>
              <span>
                <b>คำสั่งการรักษา</b>
                <small>มีรายการที่ต้องตรวจสอบ 5 รายการ</small>
              </span>
            </div>
            <div>
              <i className="green"><DashboardIcon name="check" size={15} /></i>
              <span>
                <b>เตรียมจำหน่าย</b>
                <small>มีผู้ป่วย 6 ราย</small>
              </span>
            </div>
          </div>
        </section>
      </section>
      <footer className="dashboard-footer">
        Doctor Station <span>ระบบต้นแบบสำหรับการทำงานของแพทย์</span>
      </footer>
    </main>
  );
}
