import { useState } from 'react';
import {
  FilePlus2, Trash2, Save, Undo2, RefreshCw, Printer, ClipboardList,
  Plus, Pencil, X
} from 'lucide-react';
import PatientProfile from '../components/PatientProfile.jsx';
import '../styles/patient-workspace.css';
import '../styles/health-assessment.css';

const initialPainRows = [
  { id: 1, shift: 'เช้า', date: '21/10/2569 14:00', score: 3, care: 'Reposition' },
  { id: 2, shift: 'บ่าย', date: '22/10/2569 16:21', score: 2, care: 'Rest/Sleep' },
  { id: 3, shift: 'เช้า', date: '24/10/2569 11:01', score: 2, care: 'Rest/Sleep' },
];

const assessmentGroups = [
  {
    title: 'การรับรู้ต่อสุขภาพและการดูแล',
    fields: [
      { label: 'รับรู้เรื่องโรคและแผนการรักษา', type: 'radio', options: ['รู้', 'ไม่รู้'] },
      { label: 'ผลกระทบต่อการดำเนินชีวิต', type: 'select', options: ['ทำงานไม่ได้', 'ทำงานได้ลดลง', 'ไม่มีผลกระทบ'] },
      { label: 'รายได้', type: 'select', options: ['เพียงพอ', 'ไม่เพียงพอ'] },
      { label: 'อาการที่เกิดขึ้นหลังได้รับการรักษา', type: 'textarea' },
      { label: 'การจัดการ', type: 'select', options: ['พบแพทย์', 'ดูแลตนเอง', 'อื่น ๆ'] },
      { label: 'ปัญหาการรับรู้', type: 'radio', options: ['ไม่พบ', 'พบ'] },
    ],
  },
  {
    title: 'การโภชนาการและการเผาผลาญอาหาร',
    fields: [
      { label: 'ปัญหาแรกรับ', type: 'radio', options: ['ไม่พบ', 'พบ'] },
      { label: 'อุปนิสัยการรับประทานอาหาร', type: 'nutrition-habit' },
      { label: 'ประเภทอาหาร', type: 'select', options: ['อาหารธรรมดา', 'อาหารอ่อน', 'อาหารเหลว', 'อาหารเฉพาะโรค [I10]'], value: 'อาหารเฉพาะโรค [I10]' },
      { label: 'ปัญหาในการรับประทานอาหาร', type: 'nutrition-problems' },
      { label: 'การเปลี่ยนแปลงของน้ำหนักตัวใน 6 เดือน (ก่อนเข้ารับการรักษาครั้งนี้)', type: 'nutrition-weight' },
      { label: 'ผล Albumin', type: 'lab-result' },
      { label: 'ผล Electrolyte', type: 'lab-result' },
    ],
  },
  {
    title: 'การขับถ่าย',
    fields: [
      { label: 'ปัญหาแรกรับ', type: 'radio', options: ['ไม่พบ', 'พบ'] },
      { label: 'N/A ไม่ประเมิน', type: 'check' },
      { label: 'ถ่ายอุจจาระ', type: 'frequency' },
      { label: 'ลักษณะ', type: 'searchable', options: [
        { code: 'I14', label: 'ปรกติ' },
        { code: 'I15.1', label: 'ผิดปรกติ_ท้องผูก' },
        { code: 'I15.2', label: 'ผิดปรกติ_ท้องเสีย' },
        { code: 'I15.3', label: 'ผิดปรกติ_ต้องใช้ยาระบาย' },
        { code: 'I15.4', label: 'ผิดปรกติ_กลั้นไม่ได้' },
      ] },
      { label: 'ขับถ่ายผ่าน Colostomy', type: 'searchable', options: [
        { code: 'I16', label: 'ปรกติ' },
        { code: 'I17', label: 'ผิดปรกติ' },
      ] },
      { label: 'ถ่ายปัสสาวะ', type: 'searchable', options: [
        { code: 'I18', label: 'ปรกติ' },
        { code: 'I19', label: 'ผิดปรกติ' },
      ] },
      { label: 'ลักษณะ', type: 'searchable', options: [
        { code: 'I19.1', label: 'ผิดปกติ_กลั้นไม่ได้' },
        { code: 'I19.2', label: 'ผิดปกติ_แสบขัดเวลาถ่าย' },
        { code: 'I19.3', label: 'ผิดปกติ_ปัสสาวะลำบาก' },
        { code: 'I19.4', label: "ผิดปกติ_ใส่สาย Foley'scath" },
      ] },
      { label: 'ปัสสาวะหน้าท้อง', type: 'searchable', options: [
        { code: 'I20.1', label: 'Urostomy' },
        { code: 'I20.2', label: 'Ilialconduit' },
        { code: 'I20.3', label: 'Cystostomy' },
        { code: 'I20.4', label: 'PCN' },
      ] },
    ],
  },
  {
    title: 'สัญญาณการรับรู้และการทำหน้าที่',
    fields: [
      { label: 'ปัญหาแรกรับ', type: 'radio', options: ['ไม่พบ', 'พบ'] },
      { label: 'ระดับความรู้สึกตัว', type: 'select', options: ['Full conscious [I21.1]'] },
      { label: 'การรับรู้ บุคคล/เวลา/สถานที่', type: 'select', options: ['ปรกติ [I22]'] },
      { label: 'การตัดสินใจ', type: 'select', options: ['ปรกติ [I24]'] },
      { label: 'การมองเห็น', type: 'select', options: ['ปรกติ [I26]'] },
      { label: 'การสัมผัส', type: 'select', options: ['ปรกติ [I28]'] },
      { label: 'การรับรส', type: 'select', options: ['ปรกติ [I30]'] },
      { label: 'การจำ', type: 'select', options: ['ปรกติ [I32]'] },
      { label: 'การได้กลิ่น', type: 'select', options: ['ปรกติ [I34]'] },
      { label: 'การพูด', type: 'select', options: ['ปรกติ [I36]'] },
      { label: 'ภาษาที่ใช้ (ไม่ใช่ภาษาไทย)', type: 'text' },
    ],
  },
];

const scoreLabels = ['SOS', 'PPS', 'Nutrition', 'Shld Func', 'Sunny', '2Q', '9Q', 'EQ-5D', 'ESAS', 'SVD-Risk'];

const fieldKey = (groupIndex, index) => `${groupIndex}-${index}`;

const defaultFieldValue = (field) => {
  switch (field.type) {
    case 'radio':
    case 'select': return field.value || field.options[0];
    case 'checks': return [];
    case 'check': return false;
    case 'frequency': return { count: '', interval: '' };
    case 'nutrition-habit': return { meals: '3', lowIntake: false };
    case 'nutrition-problems': return { presence: 'ไม่มี', selected: [], other: '' };
    case 'nutrition-weight': return '';
    case 'lab-result': return { status: 'NL', result: '' };
    default: return field.value || '';
  }
};

const initialValues = Object.fromEntries(
  assessmentGroups.flatMap((group, groupIndex) =>
    group.fields.map((field, index) => [fieldKey(groupIndex, index), defaultFieldValue(field)])
  )
);

const initialDocuments = [
  { id: 1, text: '6136/69 — 18/11/2569 08:30' },
  { id: 2, text: '5816/69 — 21/10/2569 10:54' },
];

function SearchableAssessmentField({ field, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const normalize = (text) => text.toLowerCase().replace(/[\s:_-]/g, '');
  const query = normalize(searchQuery.trim());
  const matches = field.options.filter(option =>
    !query || normalize(option.code + option.label).includes(query)
  );

  return (
    <div className="ha-field">
      <label>{field.label}</label>
      <div className="cc-input-wrap ha-search-select">
        <input
          className="cc-main-input"
          type="text"
          value={open ? searchQuery : value}
          placeholder={`เลือกหรือพิมพ์ค้นหา${field.label}`}
          onChange={event => { setSearchQuery(event.target.value); setOpen(true); }}
          onFocus={() => { setSearchQuery(''); setOpen(true); }}
          onBlur={() => setOpen(false)}
          onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}
          aria-label={`ค้นหา${field.label}`}
          aria-expanded={open}
        />
        <button type="button" className="cc-arrow-button" onMouseDown={event => event.preventDefault()} onClick={() => { setSearchQuery(''); setOpen(!open); }} aria-label="แสดงรายการตัวเลือก"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
        {open && (
          <div className="ha-search-results">
            <table>
              <thead><tr><th>รหัส</th><th>รายการ</th></tr></thead>
              <tbody>
                {matches.length ? matches.map(option => (
                  <tr key={option.code} onMouseDown={event => event.preventDefault()} onClick={() => { onChange(option.code + ' : ' + option.label); setSearchQuery(''); setOpen(false); }}>
                    <td>{option.code}</td><td>{option.label}</td>
                  </tr>
                )) : <tr><td colSpan="2" className="ha-search-empty">ไม่พบรายการที่ตรงกัน</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function AssessmentField({ field, name, value, onChange }) {
  if (field.type === 'nutrition-habit') {
    return (
      <div className="ha-field">
        <label>{field.label}</label>
        <div className="ha-nutrition-habit">
          <input type="text" value={value.meals} onChange={event => onChange({ ...value, meals: event.target.value })} aria-label="จำนวนมื้ออาหาร" />
          <span>/วัน</span>
          <label className="ha-nutrition-inline-check">
            <input type="checkbox" checked={value.lowIntake} onChange={event => onChange({ ...value, lowIntake: event.target.checked })} />
            รับประทานอาหารได้ &lt;50% ติดต่อกัน 7 วัน
          </label>
        </div>
      </div>
    );
  }

  if (field.type === 'nutrition-problems') {
    const options = ['เบื่ออาหาร', 'อาเจียน', 'สำลัก', 'คลื่นไส้', 'กลืนลำบาก', 'อื่น ๆ'];
    const toggle = option => onChange({
      ...value,
      selected: value.selected.includes(option) ? value.selected.filter(item => item !== option) : [...value.selected, option],
    });
    return (
      <div className="ha-field">
        <label>{field.label}</label>
        <div className="ha-nutrition-problems">
          <div className="ha-options">
            {['ไม่มี', 'มี'].map(option => (
              <label key={option}><input type="radio" name={name} checked={value.presence === option} onChange={() => onChange({ ...value, presence: option, selected: option === 'ไม่มี' ? [] : value.selected })} />{option}</label>
            ))}
          </div>
          <div className="ha-options ha-nutrition-problem-options">
            {options.map(option => (
              <label key={option}><input type="checkbox" checked={value.selected.includes(option)} disabled={value.presence !== 'มี'} onChange={() => toggle(option)} />{option}</label>
            ))}
            <input type="text" value={value.other} disabled={value.presence !== 'มี' || !value.selected.includes('อื่น ๆ')} onChange={event => onChange({ ...value, other: event.target.value })} aria-label="ระบุปัญหาอื่น ๆ" />
          </div>
        </div>
      </div>
    );
  }

  if (field.type === 'nutrition-weight') {
    return <div className="ha-field"><label>{field.label}</label><input type="text" value={value} onChange={event => onChange(event.target.value)} aria-label={field.label} /></div>;
  }

  if (field.type === 'lab-result') {
    return (
      <div className="ha-field">
        <label>{field.label}</label>
        <div className="ha-lab-result">
          <div className="ha-options">
            {['NL', 'Ab NL'].map(option => (
              <label key={option}><input type="radio" name={name} checked={value.status === option} onChange={() => onChange({ ...value, status: option })} />{option}</label>
            ))}
          </div>
          <input type="text" value={value.result} onChange={event => onChange({ ...value, result: event.target.value })} aria-label={`${field.label} รายละเอียดผลตรวจ`} />
        </div>
      </div>
    );
  }

  if (field.type === 'searchable') return <SearchableAssessmentField field={field} value={value} onChange={onChange} />;

  if (field.type === 'radio') {
    return (
      <div className="ha-field">
        <label>{field.label}</label>
        <div className="ha-options">
          {field.options.map(option => (
            <label key={option}>
              <input type="radio" name={name} checked={value === option} onChange={() => onChange(option)} />{option}
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (field.type === 'checks') {
    const toggle = (option) => onChange(value.includes(option) ? value.filter(item => item !== option) : [...value, option]);
    return (
      <div className="ha-field">
        <label>{field.label}</label>
        <div className="ha-options ha-checks">
          {field.options.map(option => (
            <label key={option}><input type="checkbox" checked={value.includes(option)} onChange={() => toggle(option)} />{option}</label>
          ))}
        </div>
      </div>
    );
  }

  if (field.type === 'check') {
    return (
      <div className="ha-field ha-check-row">
        <label>{field.label}</label>
        <input type="checkbox" checked={value} onChange={event => onChange(event.target.checked)} aria-label={field.label} />
      </div>
    );
  }

  if (field.type === 'textarea') {
    return <div className="ha-field"><label>{field.label}</label><textarea rows="2" aria-label={field.label} value={value} onChange={event => onChange(event.target.value)} /></div>;
  }

  if (field.type === 'frequency') {
    return (
      <div className="ha-field">
        <label>{field.label}</label>
        <div className="ha-frequency-fields">
          <input aria-label="จำนวนครั้งที่ถ่ายอุจจาระ" value={value.count} onChange={event => onChange({ ...value, count: event.target.value })} />
          <span>ครั้ง/วัน</span>
          <input aria-label="ระยะห่างการถ่ายอุจจาระ" value={value.interval} onChange={event => onChange({ ...value, interval: event.target.value })} />
          <span>วัน/ครั้ง</span>
        </div>
      </div>
    );
  }

  if (field.type === 'select') {
    return (
      <div className="ha-field">
        <label>{field.label}</label>
        <select aria-label={field.label} value={value} onChange={event => onChange(event.target.value)}>
          {field.options.map(option => <option key={option}>{option}</option>)}
        </select>
      </div>
    );
  }

  return <div className="ha-field"><label>{field.label}</label><input aria-label={field.label} value={value} onChange={event => onChange(event.target.value)} /></div>;
}

export default function HealthAssessmentPage() {
  const [activePage, setActivePage] = useState('gordon');
  const [activeSection, setActiveSection] = useState(1);
  const [painRows, setPainRows] = useState(initialPainRows);
  const [documents, setDocuments] = useState(initialDocuments);
  const [selectedDocument, setSelectedDocument] = useState(1);
  const [documentDate, setDocumentDate] = useState('2026-10-21T10:54');
  const [description, setDescription] = useState('');
  const [values, setValues] = useState(initialValues);
  const [saved, setSaved] = useState(false);

  const setValue = (key, value) => { setValues(prev => ({ ...prev, [key]: value })); setSaved(false); };
  const addPainRow = () => setPainRows(prev => [...prev, { id: Date.now(), shift: 'เช้า', date: '18/11/2569 08:00', score: 0, care: '' }]);
  const updatePain = (id, key, value) => setPainRows(prev => prev.map(row => row.id === id ? { ...row, [key]: value } : row));
  const updateDocument = (id, text) => setDocuments(prev => prev.map(item => item.id === id ? { ...item, text } : item));
  const addDocument = () => {
    const item = { id: Date.now(), text: '' };
    setDocuments(prev => [...prev, item]);
    setSelectedDocument(item.id);
  };
  const deleteDocument = () => {
    if (documents.length <= 1) return;
    const rest = documents.filter(item => item.id !== selectedDocument);
    setDocuments(rest);
    setSelectedDocument(rest[0].id);
  };
  const addScore = (label) => setDescription(prev => (prev ? prev + '\n' : '') + label + '=');

  return (
    <main className="patient-workspace health-assessment-workspace">
      <PatientProfile />
      <section className="health-assessment-panel">
        <div className="ha-page-tabs" role="tablist" aria-label="เลือกหน้าแบบประเมิน">
          {[
            { id: 'gordon', label: "Gordon's Functional" },
            { id: 'fall', label: 'ความเสี่ยงพลัดตกหกล้ม (Fall)' },
            { id: 'pressure-injury', label: 'PI (Pressure Injury)' },
          ].map(tab => (
            <button type="button" key={tab.id} role="tab" aria-selected={activePage === tab.id} className={activePage === tab.id ? 'active' : ''} onClick={() => setActivePage(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>
        {activePage === 'gordon' ? (
          <>
        <div className="ha-top-layout">
          <section className="ha-document-area">
            <div className="ha-document-toolbar">
              <strong>เอกสาร</strong>
              <label>วันที่ <span className="ha-required-mark">*</span><input type="datetime-local" value={documentDate} onChange={event => setDocumentDate(event.target.value)} /></label>
              <div className="ha-icon-tools">
                <button type="button" title="เพิ่มเอกสาร" onClick={addDocument}><FilePlus2 /></button>
                <button type="button" title="ลบเอกสาร" onClick={deleteDocument}><Trash2 /></button>
                <button type="button" title="บันทึก" onClick={() => setSaved(true)}><Save /></button>
                <button type="button" title="ย้อนกลับ"><Undo2 /></button>
                <i />
                <button type="button" title="โหลดใหม่"><RefreshCw /></button>
                <button type="button" title="พิมพ์" onClick={() => window.print()}><Printer /></button>
              </div>
            </div>
            <div className="ha-document-content">
              <div className="ha-document-list">
                {documents.map(item => (
                  <div key={item.id} className={selectedDocument === item.id ? 'ha-document-item selected' : 'ha-document-item'}>
                    <input aria-label="เลขที่เอกสาร" value={item.text} onFocus={() => setSelectedDocument(item.id)} onChange={event => updateDocument(item.id, event.target.value)} />
                  </div>
                ))}
              </div>
              <textarea aria-label="คำอธิบายเอกสาร" value={description} onChange={event => setDescription(event.target.value)} placeholder="คำอธิบายที่จะใส่ลงไป" />
            </div>
          </section>
          <aside className="ha-score-list">
            {scoreLabels.map(label => <button type="button" key={label} onClick={() => addScore(label)}>{label}=</button>)}
          </aside>
        </div>

        <section className="ha-pain-section">
          <div className="ha-pain-heading">
            <div className="ha-pain-title"><span><ClipboardList size={15} /></span><strong>บันทึกความเจ็บปวด</strong></div>
            <div className="ha-pain-tools">
              <button type="button" title="เพิ่ม" aria-label="เพิ่ม" onClick={addPainRow}><Plus size={16} /></button>
              <button type="button" title="แก้ไข" aria-label="แก้ไข" onClick={() => setPainRows(prev => [...prev])}><Pencil size={16} /></button>
              <button type="button" title="ยกเลิก" aria-label="ยกเลิก" onClick={() => setPainRows(initialPainRows)}><X size={16} /></button>
            </div>
          </div>
          <div className="ha-pain-table">
            <div className="ha-pain-labels">
              <label>เวร</label>
              <label>วันที่สังเกต</label>
              <label>Pain Score</label>
              <label>การจัดการความเจ็บปวด</label>
              <span />
            </div>
            <div className="ha-pain-list">
              {painRows.map(row => (
                <div className="ha-pain-entry" key={row.id}>
                  <div className="ha-pain-fields">
                    <select aria-label="เวร" value={row.shift} onChange={e => updatePain(row.id, 'shift', e.target.value)}><option>เช้า</option><option>บ่าย</option><option>ดึก</option></select>
                    <input aria-label="วันที่สังเกต" value={row.date} onChange={e => updatePain(row.id, 'date', e.target.value)} />
                    <input aria-label="Pain Score" type="number" min="0" max="10" value={row.score} onChange={e => updatePain(row.id, 'score', e.target.value)} />
                    <input aria-label="การจัดการความเจ็บปวด" value={row.care} onChange={e => updatePain(row.id, 'care', e.target.value)} />
                    <button type="button" className="ha-pain-delete" title="ลบรายการนี้" aria-label="ลบรายการนี้" onClick={() => setPainRows(prev => prev.filter(item => item.id !== row.id))}><Trash2 size={15} strokeWidth={1.8} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="ha-tabs" role="tablist" aria-label="ส่วนของ Gordon's Functional">
          {[1, 2, 3].map(tab => (
            <button type="button" key={tab} role="tab" aria-selected={activeSection === tab} className={activeSection === tab ? 'active' : ''} onClick={() => setActiveSection(tab)}>
              ส่วนที่ {tab}
            </button>
          ))}
        </div>

        <section className="ha-assessment-sheet">
          <div className="ha-assessment-grid">
            {(activeSection === 1 ? assessmentGroups : []).map((group, groupIndex) => (
              <section className={`ha-assessment-group ha-assessment-group-${groupIndex}`} key={group.title}>
                <h3>{group.title}</h3>
                {group.fields.map((field, index) => {
                  const key = fieldKey(groupIndex, index);
                  return <AssessmentField key={key} field={field} name={`ha-${key}`} value={values[key]} onChange={value => setValue(key, value)} />;
                })}
              </section>
            ))}
          </div>
        </section>
          </>
        ) : (
          <section className="ha-assessment-sheet" aria-label="แบบประเมินที่เลือก" />
        )}
      </section>
    </main>
  );
}
