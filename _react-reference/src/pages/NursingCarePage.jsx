import { useState } from 'react';
import { FilePlus2, Trash2, Save, Undo2, RefreshCw, Printer, MessageSquare, Mic, UserPlus, UserMinus } from 'lucide-react';
import PatientProfile from '../components/PatientProfile.jsx';
import '../styles/patient-workspace.css';
import '../styles/nursing-care.css';

const initialNotes = [
  { id: 1, date: '18/11/2569 08:15', unit: 'หอผู้ป่วยอายุรกรรมหญิง', activity: 'Nurse Note', recorder: 'นางสาว พxxx ใจxxx', note: 'ผู้ป่วยรู้สึกตัวดี พูดคุยตอบคำถามได้\\nรับประทานอาหารเช้าได้ประมาณครึ่งถาด\\nแนะนำให้พักผ่อนและแจ้งเจ้าหน้าที่เมื่อมีอาการผิดปกติ' },
  { id: 2, date: '18/11/2569 06:40', unit: 'หอผู้ป่วยอายุรกรรมหญิง', activity: 'Progress Note', recorder: 'นาย ธxxx วัxxx', note: 'ตรวจวัดสัญญาณชีพตามรอบ ผู้ป่วยพักผ่อนได้ ไม่มีข้อร้องเรียนเพิ่มเติม' },
  { id: 3, date: '17/11/2569 20:25', unit: 'หอผู้ป่วยศัลยกรรมทั่วไป', activity: 'Nurse Note', recorder: 'นางสาว กxxx แสxxx', note: 'ช่วยจัดท่านอนให้สุขสบาย ตรวจสอบความเรียบร้อยของเตียงและอุปกรณ์ข้างเตียง' },
  { id: 4, date: '17/11/2569 16:10', unit: 'หอผู้ป่วยศัลยกรรมทั่วไป', activity: 'Nursing Care', recorder: 'นางสาว ณxxx พูxxx', note: 'ให้คำแนะนำเรื่องการลุกเดินอย่างระมัดระวัง และให้กดกริ่งเรียกเจ้าหน้าที่เมื่อต้องการความช่วยเหลือ' },
  { id: 5, date: '17/11/2569 12:05', unit: 'หอผู้ป่วยพิเศษ', activity: 'Nurse Note', recorder: 'นาย ภxxx คำxxx', note: 'ผู้ป่วยรับประทานอาหารกลางวันได้ดี ญาติเข้าเยี่ยมตามเวลา' },
  { id: 6, date: '16/11/2569 22:30', unit: 'หอผู้ป่วยอายุรกรรมชาย', activity: 'Progress Note', recorder: 'นางสาว สxxx มีxxx', note: 'จัดสิ่งแวดล้อมให้เหมาะสมก่อนพักผ่อน ตรวจสอบราวกั้นเตียงและทางเดินให้ปลอดภัย' },
  { id: 7, date: '16/11/2569 14:45', unit: 'หอผู้ป่วยอายุรกรรมชาย', activity: 'Nursing Care', recorder: 'นาย ปxxx ศรีxxx', note: 'ประเมินความสุขสบายเบื้องต้น ให้ความช่วยเหลือในการทำกิจวัตรประจำวันตามความเหมาะสม' },
  { id: 8, date: '15/11/2569 09:20', unit: 'หอผู้ป่วยพิเศษ', activity: 'Nurse Note', recorder: 'นางสาว ชxxx บุญxxx', note: 'ให้ข้อมูลเกี่ยวกับขั้นตอนการดูแลประจำวัน ผู้ป่วยรับทราบและเข้าใจคำแนะนำ' },
];

export default function NursingCarePage() {
  const [notes, setNotes] = useState(initialNotes);
  const [selectedId, setSelectedId] = useState(1);
  const [draft, setDraft] = useState(initialNotes[0]);
  const [saved, setSaved] = useState(true);
  const [staff, setStaff] = useState([]);
  const selected = notes.find((item) => item.id === selectedId) || draft;

  const chooseNote = (item) => {
    setSelectedId(item.id);
    setDraft({ ...item });
    setSaved(true);
  };
  const updateDraft = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };
  const createNote = () => {
    const item = { id: Date.now(), date: '18/11/2569 08:00', unit: '', activity: 'Nurse Note', recorder: '', note: '' };
    setDraft(item);
    setSelectedId(item.id);
    setSaved(false);
  };
  const saveNote = () => {
    setNotes((prev) => {
      const exists = prev.some((item) => item.id === draft.id);
      return exists ? prev.map((item) => item.id === draft.id ? draft : item) : [draft, ...prev];
    });
    setSelectedId(draft.id);
    setSaved(true);
  };
  const deleteNote = () => {
    setNotes((prev) => prev.filter((item) => item.id !== selectedId));
    const next = notes.find((item) => item.id !== selectedId);
    if (next) chooseNote(next);
    else createNote();
  };

  return (
    <main className="patient-workspace nursing-care-workspace">
      <PatientProfile />
      <section className="nursing-care-panel">
        <div className="nursing-toolbar">
          <div className="nursing-toolbar-actions">
            <button type="button" title="สร้างบันทึกใหม่" onClick={createNote}><FilePlus2 /></button>
            <button type="button" title="ลบบันทึก" onClick={deleteNote}><Trash2 /></button>
            <button type="button" title="บันทึกข้อมูล" onClick={saveNote}><Save /></button>
            <button type="button" title="ย้อนกลับ" onClick={() => chooseNote(selected)}><Undo2 /></button>
            <span className="nursing-toolbar-divider" />
            <button type="button" title="โหลดรายการใหม่" onClick={() => { setNotes([...notes]); chooseNote(selected); }}><RefreshCw /></button>
            <button type="button" title="พิมพ์" onClick={() => window.print()}><Printer /></button>
          </div>
          <span className={saved ? 'nursing-save-state' : 'nursing-save-state unsaved'}>{saved ? 'บันทึกแล้ว' : 'ยังไม่ได้บันทึก'}</span>
        </div>

        <div className="nursing-care-body">
          <section className="nursing-record-list">
            <div className="nursing-list-heading">
              <span>วันที่บันทึก</span>
              <span>หน่วยบริการ</span>
              <span>กิจกรรม</span>
              <span>ผู้บันทึก</span>
            </div>
            <div className="nursing-record-scroll">
              {notes.map((item) => (
                <button type="button" key={item.id} className={item.id === selectedId ? 'nursing-record-row active' : 'nursing-record-row'} onClick={() => chooseNote(item)}>
                  <span>{item.date}</span>
                  <span title={item.unit}>{item.unit}</span>
                  <span>{item.activity}</span>
                  <span title={item.recorder}>{item.recorder}</span>
                </button>
              ))}
              {notes.length === 0 && <div className="nursing-empty">ยังไม่มีรายการบันทึก</div>}
            </div>
          </section>

          <section className="nursing-note-editor">
            <div className="nursing-field-row">
              <label htmlFor="nursing-date">วันที่บันทึก</label>
              <input id="nursing-date" value={draft.date} onChange={(e) => updateDraft('date', e.target.value)} />
            </div>
            <div className="nursing-field-row">
              <label htmlFor="nursing-unit">หน่วยบริการ</label>
              <input id="nursing-unit" value={draft.unit} onChange={(e) => updateDraft('unit', e.target.value)} />
            </div>
            <div className="nursing-field-row">
              <label htmlFor="nursing-activity">กิจกรรม</label>
              <select id="nursing-activity" value={draft.activity} onChange={(e) => updateDraft('activity', e.target.value)}>
                <option>Nurse Note</option>
                <option>Nursing Care</option>
                <option>Progress Note</option>
              </select>
            </div>
            <div className="nursing-field-row">
              <label htmlFor="nursing-recorder">ผู้บันทึก</label>
              <input id="nursing-recorder" value={draft.recorder} onChange={(e) => updateDraft('recorder', e.target.value)} />
            </div>
            <div className="nursing-note-content">
              <div className="nursing-note-tools">
                <label htmlFor="nursing-note">หมายเหตุ</label>
                <button type="button" title="บันทึกเสียง"><Mic size={15} /> Voice</button>
              </div>
              <textarea id="nursing-note" value={draft.note} onChange={(e) => updateDraft('note', e.target.value)} rows="6" />
            </div>
            <div className="nursing-staff-section">
              <div className="nursing-staff-heading">
                <strong>เจ้าหน้าที่</strong>
                <button type="button" title="เพิ่มเจ้าหน้าที่" onClick={() => setStaff((prev) => [...prev, { id: Date.now(), name: '', remark: '' }])}><UserPlus /></button>
                <button type="button" title="ลบเจ้าหน้าที่ล่าสุด" onClick={() => setStaff((prev) => prev.slice(0, -1))}><UserMinus /></button>
              </div>
              <div className="nursing-staff-table">
                <div><strong>เจ้าหน้าที่</strong><strong>หมายเหตุ</strong></div>
                {staff.map((person) => (
                  <div key={person.id}>
                    <input aria-label="ชื่อเจ้าหน้าที่" value={person.name} onChange={(e) => setStaff((prev) => prev.map((x) => x.id === person.id ? { ...x, name: e.target.value } : x))} />
                    <input aria-label="หมายเหตุเจ้าหน้าที่" value={person.remark} onChange={(e) => setStaff((prev) => prev.map((x) => x.id === person.id ? { ...x, remark: e.target.value } : x))} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
