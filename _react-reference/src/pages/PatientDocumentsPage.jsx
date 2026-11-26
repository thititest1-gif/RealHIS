import { useMemo, useState } from 'react';
import { Search, FileText, ArrowUpDown } from 'lucide-react';
import '../styles/patient-documents.css';

const categories = [
  ['ผู้ป่วย', 8], ['เอกสารสิทธิ', 1], ['ใบยินยอมผู้ป่วย', 2], ['ใบยินยอม Visit', 1],
  ['OPD', 4], ['หัตถการ OPD', 2], ['IPD', 3], ['หัตถการ IPD', 1],
  ['ผลแล็บนอก', 1], ['ผลรายการแล็บนอก', 0], ['เอกสารยา', 1], ['เอกสาร Lab นอก รพ.', 0],
  ['เอกสาร Patho นอก รพ.', 0], ['เอกสาร X-Ray นอก รพ.', 0], ['ผ่าตัด', 1], ['วิสัญญี', 1],
  ['Refer Out', 0], ['เอกสาร X-Ray', 0], ['Rehab', 1], ['ผลรังสีรักษาจาก RIS', 0]
];

const documents = [
  ['21/11/2565', '12:18', 'เอกสารผู้ป่วย', 'form'],
  ['21/11/2565', '12:42', 'เอกสารประกอบการรักษา', 'scan'],
  ['22/11/2565', '19:05', 'ผลตรวจทางห้องปฏิบัติการ', 'lab'],
  ['22/11/2565', '19:22', 'บันทึกการรักษา', 'form'],
  ['22/11/2565', '19:34', 'เอกสารการรักษา', 'scan'],
  ['22/11/2565', '19:48', 'ผลตรวจ', 'lab'],
  ['22/11/2565', '19:56', 'ใบรายงานผล', 'form'],
  ['22/11/2565', '19:59', 'เอกสารผู้ป่วย', 'scan'],
  ['23/11/2565', '18:20', 'เอกสาร OPD', 'form'],
  ['11/02/2566', '11:10', 'ใบยินยอม', 'scan'],
  ['23/02/2566', '10:35', 'ผลตรวจคลื่นไฟฟ้าหัวใจ', 'lab'],
  ['23/03/2566', '11:20', 'ผลตรวจคลื่นไฟฟ้าหัวใจ', 'lab'],
  ['12/06/2566', '08:45', 'ผลตรวจคลื่นไฟฟ้าหัวใจ', 'lab'],
  ['27/06/2566', '10:30', 'ผลตรวจคลื่นไฟฟ้าหัวใจ', 'lab'],
  ['29/06/2566', '08:12', 'เอกสารผู้ป่วย', 'form'],
  ['30/11/2566', '07:15', 'บันทึกการรักษา', 'scan'],
  ['20/03/2567', '11:40', 'เอกสารการตรวจ', 'form'],
  ['26/03/2567', '13:05', 'เอกสารผู้ป่วย', 'scan'],
  ['06/09/2567', '09:00', 'ผลตรวจคลื่นไฟฟ้าหัวใจ', 'lab'],
  ['19/02/2568', '12:10', 'ใบยินยอม', 'form'],
  ['25/03/2568', '14:20', 'เอกสารการรักษา', 'scan'],
  ['11/06/2568', '11:30', 'เอกสารภาพถ่าย', 'image'],
  ['23/06/2568', '09:15', 'ผลตรวจ', 'form'],
  ['03/09/2568', '16:20', 'ภาพประกอบการรักษา', 'image'],
  ['28/11/2568', '10:45', 'เอกสารทางการแพทย์', 'form'],
  ['12/12/2568', '13:30', 'เอกสารผู้ป่วย', 'scan'],
  ['24/03/2569', '12:20', 'เอกสารการรักษา', 'form'],
  ['31/07/2569', '09:10', 'ใบยินยอม', 'scan']
];
function DocumentPreview({ type }) {
  return <div className={`document-preview preview-${type}`}>
    <div className="preview-paper">
      <b />
      <i /><i /><i /><i /><i /><i />
      {type === 'lab' && <div className="preview-chart"><i /><i /><i /><i /></div>}
      {type === 'image' && <div className="preview-photo" />}
      <i /><i /><i />
    </div>
  </div>;
}

export default function PatientDocuments() {
  const [category, setCategory] = useState('ผู้ป่วย');
  const [dateRange, setDateRange] = useState('21/10/2569 06:28');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => documents
    .filter((doc) => `${doc[0]} ${doc[2]}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      const toTimestamp = (doc) => {
        const [day, month, year] = doc[0].split('/').map(Number);
        const [hour, minute] = doc[1].split(':').map(Number);
        return new Date(year - 543, month - 1, day, hour, minute).getTime();
      };
      return sortOrder === 'newest' ? toTimestamp(b) - toTimestamp(a) : toTimestamp(a) - toTimestamp(b);
    }), [query, sortOrder]);

  return <main className="patient-documents">
    <section className="documents-category-panel">
      <label className="documents-date-label">วันที่ลงทะเบียนตรวจ</label>
      <select value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
        <option>21/10/2569 06:28</option><option>16/11/2569 08:13</option><option>17/11/2569 08:40</option>
      </select>
      <div className="documents-category-title">ประเภทเอกสาร</div>
      <div className="documents-category-list">
        {categories.map(([name, count]) => <button type="button" key={name} className={category === name ? 'active' : ''} onClick={() => setCategory(name)}>
          <span>{name}</span><b>{count}</b>
        </button>)}
      </div>
      <div className="documents-category-title documents-all-title">ดูทั้งหมด</div>
      <button type="button" className="documents-all-row" onClick={() => setCategory('ทั้งหมด')}><span>OPD</span><b>28</b></button>
    </section>
    <section className="documents-gallery-panel">
      <div className="documents-gallery-toolbar">
        <div><h1>เอกสารผู้ป่วย</h1><span>{category} · {filtered.length} รายการ</span></div>
        <div className="documents-gallery-actions">
          <button type="button" className="documents-sort-button" onClick={() => { setSortOrder((current) => current === 'newest' ? 'oldest' : 'newest'); setSelected(null); }}>
            <ArrowUpDown size={15}/>{sortOrder === 'newest' ? 'วันที่ล่าสุด' : 'วันที่เก่าสุด'}
          </button>
          <label className="documents-search"><Search size={16}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ค้นหาเอกสาร" /></label>
        </div>
      </div>
      <div className="documents-gallery">
        {filtered.map((doc, index) => <button type="button" className={`document-item ${selected === index ? 'selected' : ''}`} key={`${doc[0]}-${index}`} onClick={() => setSelected(index)}>
          <DocumentPreview type={doc[3]}/>
          <span className="document-item-date">{doc[0]}-{doc[1]}</span>
          <span className="document-item-title">{doc[2]}</span>
        </button>)}
      </div>
      {selected !== null && filtered[selected] && <div className="document-selection">
        <FileText size={16}/><span>{filtered[selected][0]} · {filtered[selected][2]}</span>
        <button type="button" onClick={() => setSelected(null)}>ปิด</button>
      </div>}
      {!filtered.length && <div className="documents-empty">ไม่พบเอกสาร</div>}
    </section>
  </main>;
}
