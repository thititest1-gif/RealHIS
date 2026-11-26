import "../styles/patient-profile.css";
export default function PatientProfile() {
  return (
    <aside className="patient-profile">
      <div className="patient-photo">
        <svg viewBox="0 0 200 190" aria-hidden="true">
          <circle cx="100" cy="55" r="34" />
          <path d="M25 185c4-52 31-78 75-78s71 26 75 78z" />
        </svg>
      </div>
      <div className="patient-identity">
        <strong>สวัสดี จ้า</strong>
        <div className="patient-tags">
          <span className="tag-pink">Female</span>
          <span className="tag-blue">HN 690003621</span>
        </div>
      </div>
      <dl className="patient-details">
        <div><dt>เลขที่บัตร</dt><dd>-</dd></div>
        <div><dt>กรุ๊ปเลือด</dt><dd>-</dd></div>
        <div><dt>สัญชาติ</dt><dd>ไทย</dd></div>
        <div><dt>โทรศัพท์</dt><dd>-</dd></div>
      </dl>
      <div className="patient-admit-summary">
        <div><span>AN</span><strong>690006033</strong></div>
        <div><span>Doctor</span><strong>นาย admXX 130</strong></div>
        <div><span>วันที่ Admit</span><strong>16/11/2569</strong></div>
        <div><span>เวลา</span><strong>08:13 น.</strong></div>
        <div><span>สถานะ</span><strong>รับเป็นผู้ป่วยใน</strong></div>
        <div><span>หอ / เตียง</span><strong>- / -</strong></div>
        <div><span>สิทธิ์หลัก</span><strong>ชำระเงินเอง-9100</strong></div>
        <div><span>ผู้ชำระ</span><strong>ผู้ป่วย</strong></div>
      </div>
    </aside>
  );
}
