import PatientProfile from "../components/PatientProfile.jsx";
import "../styles/patient-workspace.css";
import { useState } from "react";

export default function PatientWorkspace() {
  const [selectedCC, setSelectedCC] = useState("");
  const [ccSearch, setCCSearch] = useState("");
  const [ccOpen, setCCOpen] = useState(false);
  const [alcoholUse, setAlcoholUse] = useState("no");
  const [alcoholFrequency, setAlcoholFrequency] = useState("");
  const [tobaccoUse, setTobaccoUse] = useState("no");
  const [tobaccoFrequency, setTobaccoFrequency] = useState("");
  const [opdMode, setOpdMode] = useState("opd");
  const [opdText, setOpdText] = useState("");
  const [piText, setPiText] = useState("");
  const [peText, setPeText] = useState("");
  const ccOptions = [
    // หมวด Admit ward
    { code: "00.01ERAd", name: "Admit ward Ortho" },
    { code: "00.02ERAd", name: "Admit ward ICU" },
    { code: "00.03ERAd", name: "Admit ward จักษุ" },
    { code: "00.04ERAd", name: "Admit ward ENT" },
    { code: "00.05ERAd", name: "Admit ward Med 1" },
    { code: "00.06ERAd", name: "Admit ward Med 2" },
    { code: "00.07ERAd", name: "Admit ward IMC" },
    { code: "00.08ERAd", name: "Admit ward ศัลยกรรม" },
    { code: "00.09ERAd", name: "Admit ward Palliative" },
    { code: "00.10ERAd", name: "Admit ward พ.90" },

    // หมวด AO ward
    { code: "000.00ERAO", name: "AO ward Ortho เพื่อรอตรวจพรุ่งนี้" },
    { code: "000.01ERAO", name: "AO ward จักษุ เพื่อรอตรวจพรุ่งนี้" },
    { code: "000.02ERAO", name: "AO ward ENT เพื่อรอตรวจพรุ่งนี้" },
    { code: "000.03ERAO", name: "AO ward ศัลยกรรม เพื่อรอตรวจพรุ่งนี้" },
    { code: "000.05ERAO", name: "AO ward Med 1 เพื่อรอตรวจพรุ่งนี้" },
    { code: "000.06ERAO", name: "AO ward Med 2 เพื่อรอตรวจพรุ่งนี้" },
    { code: "000.07ERAO", name: "AO ward IMC เพื่อรอตรวจพรุ่งนี้" },
    { code: "000.08ERAO", name: "AO ward ortho เพื่อไปตรวจรพ.อื่น" },
    { code: "000.09ERAO", name: "AO ward จักษุ เพื่อไปตรวจรพ.อื่น" },
    { code: "000.10ERAO", name: "AO ward ENT เพื่อไปตรวจรพ.อื่น" },
    { code: "000.11ERAO", name: "AO ward ศัลยกรรม เพื่อไปตรวจรพ.อื่น" },
    { code: "000.12ERAO", name: "AO ward Med 1 เพื่อไปตรวจรพ.อื่น" },
    { code: "000.13ERAO", name: "AO ward Med 2 เพื่อไปตรวจรพ.อื่น" },
    { code: "000.14ERAO", name: "AO ward Ortho เพื่อไป MRI ที่ศูนย์รัชวิภา" },
    { code: "000.15ERAO", name: "AO ward ENT เพื่อรอกลับวัด" },
    { code: "000.16ERAO", name: "AO ward ortho เพื่อรอกลับวัด" },
    { code: "000.17ERAO", name: "AO ward จักษุ เพื่อรอกลับวัด" },
    { code: "000.18ERAO", name: "AO ward ศัลยกรรม เพื่อรอกลับวัด" },
    { code: "000.19ERAO", name: "AO ward ENT เพื่อรอกลับวัด" },
    { code: "000.20ERAO", name: "AO ward Med 1 เพื่อรอกลับวัด" },
    { code: "000.21ERAO", name: "AO ward Med 2 เพื่อรอกลับวัด" },
    { code: "000.22ERAO", name: "AO ward ortho เพื่อรอล้างไต" },
    { code: "000.23ERAO", name: "AO ward จักษุ เพื่อรอล้างไต" },
    { code: "000.24ERAO", name: "AO ward ENT เพื่อรอล้างไต" },
    { code: "000.25ERAO", name: "AO ward ศัลยกรรม เพื่อรอล้างไต" },
    { code: "000.26ERAO", name: "AO ward Med 1 เพื่อรอล้างไต" },
    { code: "000.27ERAO", name: "AO ward Med 2 เพื่อรอล้างไต" },
    { code: "000.28ERAO", name: "AO ward พ.90 เพื่อรอตรวจพรุ่งนี้" },

    // หมวด Refer
    { code: "001.01ERRe", name: "รับ Refer" },
    { code: "001.02ERRe", name: "Refer ไปสถาบันประสาทวิทยา" }
];
  const toggleCC = (item) => {
    setSelectedCC(item.name);
    setCCSearch("");
    setCCOpen(false);
  };

  return (
    <main className="patient-workspace">
      <PatientProfile />

      {/* ส่วนเนื้อหาหลัก (Main Content) */}
      <section className="patient-main">
        <div className="patient-heading">
          <div>
            <h1>พยาบาล</h1>
          </div>
          <div className="heading-actions">
            <button className="action-primary">
              <span className="heading-action-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z" />
                  <path d="M17 11h.01" />
                </svg>
              </span>
              พิมพ์ใบสั่งการรักษา
            </button>
            <button className="action-info">
              <span className="heading-action-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    fill="currentColor"
                    stroke="none"
                  ></circle>
                </svg>
              </span>
              Auto Weight &amp; Height from OPD
            </button>
            <button className="action-success">
              <span className="heading-action-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    fill="currentColor"
                    stroke="none"
                  ></circle>
                </svg>
              </span>
              Auto Screening OPD
            </button>
          </div>
        </div>

        <div className="patient-columns">
          {/* คอลัมน์ซ้าย */}
          <div className="patient-column">
            {/* ข้อมูลการรับผู้ป่วย */}
            <section className="data-card admission-card">
              <div className="card-heading">
                <span className="mini-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 4H5a2 2 0 0 0-2 2v14h18V6a2 2 0 0 0-2-2h-3M8 2h8v4H8zM8 12h8M12 8v8" />
                  </svg>
                </span>
                <h2>ข้อมูลการรับผู้ป่วย</h2>
              </div>
              <div className="form-two">
                <label>
                  ประเภทผู้ป่วย <em>*</em>
                  <select>
                    <option>เลือก</option>
                    <option>ผู้ป่วยระยะพักฟื้น</option>
                    <option>ผู้ป่วยที่อยู่ในภาวะเจ็บป่วยแต่ไม่รุนแรง</option>
                    <option>ผู้ป่วยที่อยู่ในภาวะกึ่งอันตราย</option>
                    <option>ผู้ป่วยที่อยู่ในภาวะอันตราย</option>
                    <option>ผู้ป่วยที่อยู่ในภาวะวิกฤติ</option>
                  </select>
                </label>
                <label>
                  ลักษณะการมา
                  <select>
                    <option>เลือก</option>
                    <option>เดินได้</option>
                    <option>รถเข็นนั่ง</option>
                    <option>รถเข็นนั่ง (Oxygen)</option>
                    <option>เปลนอน</option>
                    <option>เปลนอน (Oxygen)</option>
                    <option>ไม่มีผู้ป่วยมา</option>
                  </select>
                </label>
              </div>
              <label className="field-label">
                ระดับความฉุกเฉิน <em>*</em>
              </label>
              <div className="triage-grid">
                <button className="action-danger">
                  Level 1<small>Resuscitation</small>
                </button>
                <button className="action-warning">
                  Level 2<small>Emergent</small>
                </button>
                <button className="action-caution">
                  Level 3<small>Urgent</small>
                </button>
                <button className="action-info">
                  Level 4<small>Semi-urgent</small>
                </button>
                <button className="action-neutral">
                  Level 5<small>Non-urgent</small>
                </button>
              </div>
              <div className="full-field cc-field">
                <div className="cc-label">CC (Chief Complaint) <em>*</em></div>
                <div className="cc-dropdown">
                  <div className="cc-input-wrap">
                    <input
                      type="text"
                      className="cc-main-input"
                      placeholder="เลือกหรือพิมพ์ค้นหาอาการสำคัญ"
                      value={ccSearch || selectedCC}
                      onFocus={() => {
                        setCCOpen(true);
                        setCCSearch("");
                      }}
                      onChange={(event) => {
                        setCCSearch(event.target.value);
                        setSelectedCC("");
                        setCCOpen(true);
                      }}
                      aria-label="เลือกหรือค้นหาอาการสำคัญ CC"
                    />
                    <button
                      type="button"
                      className="cc-arrow-button"
                      aria-label="แสดงรายการอาการ"
                      onClick={() => setCCOpen((open) => !open)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                  </div>
                  {ccOpen && (
                    <div className="cc-dropdown-menu cc-table-menu">
                      <div className="cc-table-head"><span>รหัส</span><span>ชื่อ</span></div>
                      {ccOptions
                        .filter((item) => item.name.toLowerCase().includes(ccSearch.trim().toLowerCase()) || item.code.toLowerCase().includes(ccSearch.trim().toLowerCase()))
                        .map((item) => (
                          <button
                            key={item.code}
                            type="button"
                            className={`cc-table-row${selectedCC === item.name ? " is-selected" : ""}`}
                            aria-pressed={selectedCC === item.name}
                            onClick={() => toggleCC(item)}
                          >
                            <span className="cc-table-code">{item.code}</span>
                            <span className="cc-table-name">{item.name}</span>
                          </button>
                        ))}
                      {ccOptions.every((item) => !item.name.toLowerCase().includes(ccSearch.trim().toLowerCase()) && !item.code.toLowerCase().includes(ccSearch.trim().toLowerCase())) && (
                        <div className="cc-search-empty">ไม่พบอาการที่ค้นหา</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="form-two">
                <label>
                  วันที่คาดว่าจะจำหน่าย
                  <input type="date" />
                </label>
                <label>
                  หมายเหตุ
                  <input />
                </label>
              </div>
            </section>

            {/* เตียง */}
            <section className="data-card">
              <div className="card-heading split">
                <div>
                  <span className="mini-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 18V6m0 8h18v4M6 14V9h5a3 3 0 0 1 3 3v2m-11 4v2m18-2v2" />
                    </svg>
                  </span>
                  <h2>เตียง</h2>
                </div>
                <div className="button-row bed-actions">
                  <button type="button" className="action-success">
                    <svg
                      className="doctor-action-icon"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    รับเข้าหอ
                  </button>
                  <button type="button" className="action-primary">
                    <svg
                      className="doctor-action-icon"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M3 7h13M12 3l4 4-4 4M21 17H8m4-4-4 4 4 4" />
                    </svg>
                    ย้ายหอ/เตียง
                  </button>
                  <button type="button" className="action-primary">
                    <svg
                      className="doctor-action-icon"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M7 7h11l-3-3M17 17H6l3 3" />
                      <path d="M18 7a7 7 0 0 1 1 9M6 17a7 7 0 0 1-1-9" />
                    </svg>
                    สลับเตียง
                  </button>
                </div>
              </div>
              <div className="bed-history-display">
                <textarea
                  rows="3"
                  readOnly
                  placeholder="ยังไม่มีข้อมูลการรับเข้าหอหรือการย้ายเตียง"
                ></textarea>
              </div>
            </section>

            {/* IH */}
            <section className="data-card">
              <div className="card-heading split">
                <div>
                  <span className="mini-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 3h14v18H5zM8 7h8M8 11h8M8 15h5" />
                    </svg>
                  </span>
                  <h2>IH</h2>
                </div>
                <div className="button-row">
                  <button className="action-blue">แบบบันทึก</button>
                  <button className="action-blue">คำช่วย</button>
                  <button className="action-blue">HX of IH</button>
                </div>
              </div>
              <div className="empty-state">
                <textarea rows="3" placeholder="กรอกบันทึก IH"></textarea>
              </div>
            </section>

            {/* แผนการรักษา */}
            <section className="data-card">
              <div className="card-heading split">
                <div>
                  <span className="mini-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 3h10l4 4v14H3V3h4zm0 0v5h10V3M7 15l3 3 7-7" />
                    </svg>
                  </span>
                  <h2>แผนการรักษา</h2>
                </div>
                <div className="button-row">
                  <button className="action-blue">คำช่วย</button>
                </div>
              </div>
              <div className="empty-state">
                <textarea rows="3" placeholder="กรอกแผนการรักษา"></textarea>
              </div>
            </section>

            {/* ข้อมูล OPD */}
            <section className="data-card">
              <div className="card-heading split">
                <div>
                  <span className="mini-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 3h12a2 2 0 0 1 2 2v16H4V5a2 2 0 0 1 2-2zM8 8h8M8 12h8M8 16h5" />
                    </svg>
                  </span>
                  <h2>ข้อมูล OPD</h2>
                </div>
                <div className="button-row">
                  <button
                    className="action-blue"
                    type="button"
                    onClick={() => setOpdMode("pi")}
                  >
                    PI
                  </button>
                  <button
                    className="action-blue"
                    type="button"
                    onClick={() => setOpdMode("pe")}
                  >
                    PE
                  </button>
                </div>
              </div>
              <div className="empty-state">
                <textarea
                  rows="3"
                  placeholder="กรอกข้อความ"
                  aria-label="บันทึกข้อความ OPD"
                  value={opdText}
                  onChange={(event) => setOpdText(event.target.value)}
                />
              </div>
              <div className="opd-note-summary">
                <div><strong>PI</strong><span>{piText.trim() ? piText : "ยังไม่มีข้อมูล"}</span></div>
                <div><strong>PE</strong><span>{peText.trim() ? peText : "ยังไม่มีข้อมูล"}</span></div>
              </div>
            </section>
            {opdMode !== "opd" && (
              <div className="opd-modal-backdrop" onMouseDown={(event) => {
                if (event.target === event.currentTarget) setOpdMode("opd");
              }}>
                <section className="opd-modal" role="dialog" aria-modal="true" aria-labelledby="opd-modal-title">
                  <div className="opd-modal-heading">
                    <div>
                      <h3 id="opd-modal-title">{opdMode === "pi" ? "PI" : "PE"}</h3>
                    </div>
                  </div>
                  <textarea
                    autoFocus
                    rows="9"
                    placeholder={opdMode === "pi" ? "บันทึก PI" : "บันทึก PE"}
                    aria-label={opdMode === "pi" ? "PI" : "PE"}
                    value={opdMode === "pi" ? piText : peText}
                    onChange={(event) => opdMode === "pi" ? setPiText(event.target.value) : setPeText(event.target.value)}
                  />
                  <div className="opd-modal-actions">
                    <button type="button" className="action-primary" onClick={() => setOpdMode("opd")}>ปิด</button>
                  </div>
                </section>
              </div>
            )}

            {/* Order */}
            <section className="data-card">
              <div className="card-heading split">
                <div>
                  <span className="mini-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 4h11v17H5V4h3zm0-2h8v4H8zM8 11h8M8 15h8M8 18h5" />
                    </svg>
                  </span>
                  <h2>Order</h2>
                </div>
                <button className="action-primary">เปิด Doctor Order →</button>
              </div>
              <div className="order-grid">
                <div className="order-box">
                  <div>
                    Order 1 Day <b>0</b>
                  </div>
                  <textarea
                    rows="3"
                    placeholder="กรอกรายการ Order 1 Day"
                  ></textarea>
                </div>
                <div className="order-box">
                  <div>
                    Order for Cont. <b>0</b>
                  </div>
                  <textarea
                    rows="3"
                    placeholder="กรอกรายการ Order for Cont."
                  ></textarea>
                </div>
              </div>
            </section>
          </div>

          {/* คอลัมน์ขวา */}
          <div className="patient-column">
            {/* สัญญาณชีพ */}
            <section className="data-card">
              <div className="card-heading">
                <span className="mini-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12h4l3-7 5 14 3-7h5" />
                  </svg>
                </span>
                <h2>สัญญาณชีพ / สัดส่วนร่างกาย</h2>
              </div>
              <div className="vital-grid">
                <div>
                  <label>น้ำหนัก (กก.)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="น้ำหนัก"
                  />
                </div>
                <div>
                  <label>ส่วนสูง (ซม.)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="ส่วนสูง"
                  />
                </div>
                <div className="blue-tile">
                  <label>BMI</label>
                  <input type="number" min="0" step="0.1" placeholder="BMI" />
                </div>
                <div className="blue-tile">
                  <label>BSA</label>
                  <input type="number" min="0" step="0.01" placeholder="BSA" />
                </div>
                <div>
                  <label>รอบเอว (ซม.)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="รอบเอว"
                  />
                </div>
              </div>
            </section>

            {/* ประวัติแพ้ / โรคประจำตัว */}
            <section className="data-card">
              <div className="card-heading">
                <span className="mini-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3 2.8 20h18.4L12 3zM12 9v5m0 3h.01" />
                  </svg>
                </span>
                <h2>ประวัติแพ้ / โรคประจำตัว</h2>
              </div>
              <div className="history-row">
                <label>แพ้ยาหรือสงสัย</label>
                <input placeholder="ระบุรายละเอียด" />
                <button type="button" className="selected choice choice-no">
                  ไม่ใช่
                </button>
                <button type="button" className="muted choice choice-yes">
                  ใช่
                </button>
              </div>
              <div className="history-row">
                <label>แพ้อาหาร/อื่น ๆ</label>
                <input placeholder="ระบุรายละเอียด" />
                <button type="button" className="selected choice choice-no">
                  ไม่ใช่
                </button>
                <button type="button" className="muted choice choice-yes">
                  ใช่
                </button>
              </div>
              <div className="history-row">
                <label>มีโรคประจำตัว</label>
                <input placeholder="ระบุรายละเอียด" />
                <button type="button" className="selected choice choice-no">
                  ไม่ใช่
                </button>
                <button type="button" className="muted choice choice-yes">
                  ใช่
                </button>
              </div>
              <div className="history-row">
                <label>ยาที่ใช้ปัจจุบัน</label>
                <button type="button" className="selected choice choice-no">
                  ไม่มี
                </button>
                <button type="button" className="muted choice choice-yes">
                  มี
                </button>
                <input placeholder="รายละเอียด / Med Reconcile" />
              </div>
            </section>

            {/* ประวัติการใช้ยา / สารเสพติด */}
            <section className="data-card">
              <div className="card-heading">
                <span className="mini-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m8 4 8 0a4 4 0 0 1 0 8H8a4 4 0 0 1 0-8z" />
                    <path d="m8 4 8 8" />
                    <path d="M6 17h12M8 21h8" />
                  </svg>
                </span>
                <h2>ประวัติการใช้ยา / สารเสพติด</h2>
              </div>
              <div className="history-pair-row">
                <div className="history-choice-group">
                  <label>บุหรี่</label>
                  <button
                    type="button"
                    className={tobaccoUse === "no" ? "selected choice choice-no" : "muted choice choice-no"}
                    aria-pressed={tobaccoUse === "no"}
                    onClick={() => {
                      setTobaccoUse("no");
                      setTobaccoFrequency("");
                    }}
                  >
                    ไม่สูบ
                  </button>
                  <button
                    type="button"
                    className={tobaccoUse === "yes" ? "selected choice choice-yes" : "muted choice choice-yes"}
                    aria-pressed={tobaccoUse === "yes"}
                    onClick={() => setTobaccoUse("yes")}
                  >
                    สูบ
                  </button>
                </div>
                <div className="history-choice-group">
                  <label>เหล้า</label>
                  <button
                    type="button"
                    className={alcoholUse === "no" ? "selected choice choice-no" : "muted choice choice-no"}
                    aria-pressed={alcoholUse === "no"}
                    onClick={() => {
                      setAlcoholUse("no");
                      setAlcoholFrequency("");
                    }}
                  >
                    ไม่ดื่ม
                  </button>
                  <button
                    type="button"
                    className={alcoholUse === "yes" ? "selected choice choice-yes" : "muted choice choice-yes"}
                    aria-pressed={alcoholUse === "yes"}
                    onClick={() => setAlcoholUse("yes")}
                  >
                    ดื่ม
                  </button>
                </div>
              </div>
              {tobaccoUse === "yes" && (
                <div className="form-two alcohol-frequency-field">
                  <label>
                    ความถี่ในการสูบบุหรี่ <em>*</em>
                    <select
                      value={tobaccoFrequency}
                      onChange={(event) => setTobaccoFrequency(event.target.value)}
                    >
                      <option value="">เลือก</option>
                      <option value="occasional">สูบบางครั้ง</option>
                      <option value="regular">สูบประจำ</option>
                      <option value="quit">เลิกสูบ</option>
                    </select>
                  </label>
                </div>
              )}
              {alcoholUse === "yes" && (
                <div className="form-two alcohol-frequency-field">
                  <label>
                    ความถี่ในการดื่ม <em>*</em>
                    <select
                      value={alcoholFrequency}
                      onChange={(event) => setAlcoholFrequency(event.target.value)}
                    >
                      <option value="">เลือกความถี่</option>
                      <option value="daily">ดื่มทุกวัน</option>
                      <option value="often">ดื่มบ่อยครั้ง</option>
                      <option value="sometimes">ดื่มเป็นบางครั้ง</option>
                      <option value="rarely">นาน ๆ ครั้ง</option>
                    </select>
                  </label>
                </div>
              )}
              <div className="form-two">
                <label>
                  ประวัติการใช้ยาอื่น / แพทย์ทางเลือก
                  <input />
                </label>
                <label>
                  ประวัติการใช้ยาละลายลิ่มเลือด
                  <input />
                </label>
              </div>
              <label className="full-field">
                สิ่งเสพติด
                <input />
              </label>
            </section>

            {/* อุปกรณ์ที่ติดตัวมา */}
            <section className="data-card equipment-card">
              <div className="card-heading split">
                <div>
                  <span className="mini-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 8h18v13H3zM8 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M3 13h18m-11 0v2h4v-2" />
                    </svg>
                  </span>
                  <h2>อุปกรณ์ที่ติดตัวมา</h2>
                </div>
                <button className="action-success">＋ เพิ่ม</button>
              </div>
              <div className="table-head equipment-table">
                <span>รายการ</span>
                <span>วันที่เริ่มต้น</span>
                <span>วันที่สิ้นสุด</span>
                <span>จำนวน</span>
                <span></span>
              </div>
              <div className="equipment-row">
                <input placeholder="ชื่ออุปกรณ์" />
                <input type="date" />
                <input type="date" />
                <input type="number" min="0" placeholder="จำนวน" />
                <button
                  type="button"
                  className="row-trash-button"
                  aria-label="ลบรายการอุปกรณ์"
                  title="ลบรายการ"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />
                  </svg>
                </button>
              </div>
            </section>

            {/* แพทย์ที่ดูแล */}
            <section className="data-card">
              <div className="card-heading split">
                <div>
                  <span className="mini-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="7" r="4" />
                      <path d="M4 21a8 8 0 0 1 16 0M12 13v5m-3-2h6" />
                    </svg>
                  </span>
                  <h2>แพทย์ที่ดูแล</h2>
                </div>
              </div>
              <div className="button-row doctor-actions">
                <button type="button" className="doctor-action-owner">
                  <svg
                    className="doctor-action-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 20c.5-3.5 3.2-5.5 7-5.5s6.5 2 7 5.5" />
                  </svg>
                  เจ้าของไข้
                </button>
                <button type="button" className="action-primary">
                  <svg
                    className="doctor-action-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5 1.2 0 2.3.2 3.2.7" />
                    <path d="m15 14 5-5 2 2-5 5-3 1z" />
                  </svg>
                  เปลี่ยนแพทย์เจ้าของไข้
                </button>
                <button type="button" className="action-primary">
                  <svg
                    className="doctor-action-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v8M8 12h8" />
                  </svg>
                  ที่ปรึกษา/ประจำบ้าน
                </button>
              </div>
              <div className="table-head doctor-table">
                <span>แพทย์</span>
                <span>บทบาท</span>
                <span>ตั้งแต่</span>
                <span>ถึง</span>
                <span></span>
              </div>
              <div className="doctor-row">
                <input defaultValue="นาย admXX 130" aria-label="ชื่อแพทย์" />
                <select aria-label="บทบาทแพทย์">
                  <option>เจ้าของไข้</option>
                  <option>ที่ปรึกษา</option>
                  <option>แพทย์ประจำบ้าน</option>
                </select>
                <input type="datetime-local" />
                <input type="datetime-local" />
                <button
                  type="button"
                  className="row-trash-button"
                  aria-label="ลบแพทย์ที่ดูแล"
                  title="ลบรายการ"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />
                  </svg>
                </button>
              </div>
            </section>
          </div>
        </div>
        <div className="patient-form-actions">
          <button type="button" className="cancel-button">
            ยกเลิก
          </button>
          <button type="button" className="save-button">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h12l4 4v14H3V3h2zm2 2v5h10V5H7zm5 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
            </svg>
            บันทึกข้อมูล
          </button>
        </div>
      </section>
    </main>
  );
}


