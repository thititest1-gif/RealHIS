import { Fragment, useMemo, useState } from 'react';
import { FilePlus2, Trash2, Save, Undo2, Printer, RefreshCw, FileText } from 'lucide-react';
import '../styles/assessment-form.css';

const questions = [
  { id: 'q1', label: 'สับสน / ไม่รู้วัน เวลา สถานที่', score: 4 },
  { id: 'q2', label: 'ซึมเศร้า', score: 2 },
  { id: 'q3', label: 'การขับถ่ายปกติ', score: 1 },
  { id: 'q4', label: 'วิงเวียน / บ้านหมุน', score: 1 },
  { id: 'q5', label: 'เพศชาย', score: 1 },
  { id: 'q6', label: 'ได้รับยากันชัก เช่น Tegretol®, Rivotril®, Dilantin®, Depakine Chrono®, Phenobarbital', score: 2 },
  { id: 'q7', label: 'ได้รับยาประเภท Benzodiazepines เช่น Valium®, Ativan®, Xanax®, Tranxene®', score: 1 },
  { id: 'q8a', number: '8.1', label: 'หากสามารถยืนได้เองทันที', score: 0, group: '8 การทดสอบด้วยการให้ลุกขึ้นจากเก้าอี้ (เลือกข้อใดข้อหนึ่ง)' },
  { id: 'q8b', number: '8.2', label: 'ต้องใช้แรงมากในการพยุงตัวเองขึ้น', score: 1 },
  { id: 'q8c', number: '8.3', label: 'ต้องพยายามหลายครั้งจึงยืนได้สำเร็จ', score: 3 },
];

const initialAnswers = Object.fromEntries(questions.map((item) => [item.id, false]));

export default function AssessmentForm() {
  const [answers, setAnswers] = useState(initialAnswers);
  const [selectedTab, setSelectedTab] = useState('form');
  const [saved, setSaved] = useState(false);
  const [evaluatorName, setEvaluatorName] = useState('');
  const [assessmentNote, setAssessmentNote] = useState('');
  const [assessmentDate, setAssessmentDate] = useState('2026-11-17');
  const total = useMemo(() => questions.reduce((sum, item) => sum + (answers[item.id] ? item.score : 0), 0), [answers]);

  const resetForm = () => {
    setAnswers(initialAnswers);
    setSaved(false);
  };

  return (
    <main className="assessment-page">
      <aside className="assessment-list-panel">
        <div className="assessment-list-title">ฟอร์มประเมิน</div>
        <div className="assessment-list-columns">
          <span>วันที่ประเมิน</span><span>ชื่อฟอร์ม</span><span>คะแนน</span>
        </div>
        <button type="button" className="assessment-record active" onClick={() => setSelectedTab('form')}>
          <span>17/11/2569 08:40</span>
          <span>IPD แบบประเมินความเสี่ยง...</span>
          <strong>{total}</strong>
        </button>
        <div className="assessment-list-empty">รายการแบบประเมินของผู้ป่วย</div>
        </aside>

        <section className="assessment-workspace">
        <div className="assessment-toolbar">
          <div className="assessment-tool-group">
            <button type="button" title="สร้างแบบประเมิน" onClick={resetForm}><FilePlus2 /></button>
            <button type="button" title="ล้างแบบประเมิน" onClick={resetForm}><Trash2 /></button>
            <button type="button" title="บันทึก" onClick={() => setSaved(true)}><Save /></button>
            <button type="button" title="ย้อนกลับ" onClick={resetForm}><Undo2 /></button>
            <span className="assessment-tool-divider" />
            <button type="button" title="โหลดใหม่" onClick={() => setSaved(false)}><RefreshCw /></button>
            <button type="button" title="พิมพ์" onClick={() => window.print()}><Printer /></button>
          </div>
          <span className={saved ? 'assessment-save-state saved' : 'assessment-save-state'}>{saved ? 'บันทึกแล้ว' : 'ยังไม่ได้บันทึก'}</span>
        </div>

        <div className="assessment-tabs">
          <button type="button" className={selectedTab === 'form' ? 'active' : ''} onClick={() => setSelectedTab('form')}>ฟอร์มประเมิน</button>
          <button type="button" className={selectedTab === 'detail' ? 'active' : ''} onClick={() => setSelectedTab('detail')}>รายละเอียด</button>
        </div>

        <div className="assessment-document-scroll">
          {selectedTab === 'form' ? (
            <article className="assessment-paper">
              <div className="assessment-paper-heading">
                <span>แบบประเมินความเสี่ยงต่อการพลัดตกหกล้ม (HFRM II) (IPD)</span>
                <small>วันที่ประเมิน 17/11/2569</small>
              </div>
              <div className="assessment-table-wrap">
                <table className="assessment-table">
                  <thead>
                    <tr>
                      <th rowSpan="2">ลำดับ</th>
                      <th rowSpan="2">หัวข้อ</th>
                      <th colSpan="2">คะแนนความเสี่ยง</th>
                    </tr>
                    <tr>
                      <th>ถ้ามีได้คะแนน</th>
                      <th>ถ้าไม่มีได้คะแนน</th>
                    </tr>
                  </thead>
                  <tbody>
                    {questions.map((item, index) => (
                      <Fragment key={item.id}>
                        {item.group && (
                          <tr key={`${item.id}-heading`}>
                            <td colSpan="4" className="assessment-group-heading">{item.group}</td>
                          </tr>
                        )}
                        <tr key={item.id}>
                        <td className="assessment-number">{item.number || (index < 7 ? index + 1 : '')}</td>
                        <td className="assessment-question">
                          {item.label}
                        </td>
                        <td>
                          <label className="assessment-radio">
                            <input type="radio" name={item.id} checked={Boolean(answers[item.id])} onChange={() => { setAnswers((prev) => ({ ...prev, [item.id]: true })); setSaved(false); }} />
                            <span>{item.score}</span>
                          </label>
                        </td>
                        <td>
                          <label className="assessment-radio">
                            <input type="radio" name={item.id} checked={!answers[item.id]} onChange={() => { setAnswers((prev) => ({ ...prev, [item.id]: false })); setSaved(false); }} />
                            <span>0</span>
                          </label>
                        </td>
                      </tr>
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="assessment-total">
                <span>คะแนนรวม</span>
                <strong>{total}</strong>
              </div>
              <section className="assessment-risk-summary">
                <div className="assessment-risk-score">
                  <h3>เกณฑ์การแปลผลคะแนนความเสี่ยง</h3>
                  <div className="assessment-risk-levels">
                    <span className={total === 0 ? 'current' : ''}>ไม่มีความเสี่ยง <b>0 คะแนน</b></span>
                    <span className={total >= 1 && total <= 4 ? 'current' : ''}>ระดับความเสี่ยงต่ำ <b>1–4 คะแนน</b></span>
                    <span className={total >= 5 ? 'current high' : ''}>ระดับความเสี่ยงสูง <b>ตั้งแต่ 5 คะแนนขึ้นไป</b></span>
                  </div>
                </div>
                <div className="assessment-va-warning">
                  <h3>เกณฑ์การประเมินด้านการมองเห็น (Visual Acuity: VA)</h3>
                  <p>กรณีค่าการมองเห็นของตาข้างที่ดีที่สุด ≤ 5/200 ให้จัดอยู่ในกลุ่มผู้มีความเสี่ยงต่อการพลัดตกหกล้มระดับสูง</p>
                </div>
              </section>
              <p className="assessment-note">หมายเหตุ: การแปลผลเป็นไปตามเกณฑ์ที่กำหนดในแบบประเมิน</p>
            </article>
          ) : (
            <article className="assessment-paper assessment-detail">
              <h2>รายละเอียดแบบประเมิน</h2>
              <div className="assessment-detail-field">
                <label htmlFor="assessment-evaluator">ชื่อผู้ประเมิน</label>
                <input id="assessment-evaluator" type="text" value={evaluatorName} onChange={(event) => { setEvaluatorName(event.target.value); setSaved(false); }} placeholder="กรอกชื่อผู้ประเมิน" />
              </div>
              <div className="assessment-detail-field">
                <label htmlFor="assessment-note">หมายเหตุ</label>
                <textarea id="assessment-note" rows="5" value={assessmentNote} onChange={(event) => { setAssessmentNote(event.target.value); setSaved(false); }} placeholder="กรอกหมายเหตุเพิ่มเติม" />
              </div>
              <div className="assessment-detail-field">
                <label htmlFor="assessment-date">วันที่</label>
                <input id="assessment-date" type="date" value={assessmentDate} onChange={(event) => { setAssessmentDate(event.target.value); setSaved(false); }} />
              </div>
            </article>
          )}
        </div>
        </section>
    </main>
  );
}

