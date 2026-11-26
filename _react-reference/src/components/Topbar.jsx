import { useEffect, useRef, useState } from "react";

const printDocuments = [
  "ใบยินยอมรักษา ทั่วไป",
  "ใบยินยอมรักษา ให้เคมี",
  "ใบยินยอมรักษา รังสีรักษา แบบที่ 1",
  "ใบยินยอมรักษา รังสีรักษา แบบที่ 2",
  "ใบยินยอมรักษา ผ่าตัด",
  "ใบยินยอมรักษา ส่องกล้อง หู คอ จมูก",
  "แบบฟอร์มคำยินยอมรับการรักษาของผู้ป่วย (ผู้แทน)",
  "แบบแสดงความยินยอมรับการผ่าตัดชิ้นเนื้อเพื่อส่งตรวจ",
  "แบบแสดงความยินยอมรับการรักษาของผู้ป่วย (หรือผู้แทน)",
  "แบบแสดงความยินยอมรับการรักษาด้วยเคมีบำบัดของผู้ป่วย (ผู้แทน)",
  "แบบแสดงความยินยอมรับการรักษาด้วยรังสีรักษาของผู้ป่วย (ผู้แทน)",
  "แบบแสดงความยินยอมรับการส่องกล้องตรวจทางเดินอาหารส่วนต้น",
  "แบบแสดงความยินยอมรับการส่องกล้องตรวจลำไส้ใหญ่",
  "แบบแสดงความยินยอมรับผ่าตัดเนื้องอกที่เต้านม",
  "แบบแสดงความยินยอมรับผ่าตัดเต้านมแบบสงวนเต้านม",
  "แบบแสดงความยินยอมรับผ่าตัดเต้านมออกทั้งข้าง",
  "แบบแสดงความยินยอมรับผ่าตัดสำรวจช่องท้อง",
  "แบบแสดงความยินยอมรับการผ่าตัดลำไส้ใหญ่",
  "แบบแสดงความยินยอมรับการผ่าตัดทำทวารเทียม",
  "แบบแสดงความยินยอมรับการผ่าตัดปิดทวารเทียม",
  "หนังสือรับทราบข้อมูลการให้ยาระงับความรู้สึกขณะผ่าตัด",
  "ใบยินยอมให้ทำการฉีดสารทึบรังสีเพื่อตรวจพิเศษ",
  "แบบแสดงความยินยอมรับการตรวจเจาะชิ้นเนื้อเต้านมด้วยเครื่อง Stereotactic",
  "หนังสือแสดงความยินยอม (Brachytherapy)",
  "ใบประกอบการใช้ยาต้านจุลชีพ (DUE 1)",
  "ใบประกอบการใช้ยาต้านจุลชีพ (DUE 2)",
  "ใบรับรองรายการยาและอวัยวะเทียมไม่มีจำหน่ายในสถานพยาบาล",
  "หนังสือแสดงเจตนายินยอมการเข้าถึงข้อมูลสุขภาพส่วนบุคคล",
  "บันทึกสำหรับหน่วยตรวจคัดกรองเพื่อส่งตรวจทางห้องปฏิบัติการ COVID 19",
  "ใบสั่งยา สำหรับสั่งยาไม่มีจำหน่าย",
];

export default function Topbar({ pageTitle = "ตรวจผู้ป่วยใน" }) {
  const [searchValue, setSearchValue] = useState("");
  const [toolsOpen, setToolsOpen] = useState(false);
  const [toolsPinned, setToolsPinned] = useState(false);
  const [printMenuOpen, setPrintMenuOpen] = useState(false);
  const [selectedPrintType, setSelectedPrintType] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(
    Boolean(document.fullscreenElement),
  );
  const [zoomLevel, setZoomLevel] = useState(100);
  const toolsRef = useRef(null);

  useEffect(() => {
    const syncFullscreen = () =>
      setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("ไม่สามารถเปลี่ยนโหมดเต็มหน้าจอได้", error);
    }
  };

  const changeZoom = (amount) => {
    setZoomLevel((current) => {
      const next = Math.min(130, Math.max(80, current + amount));
      document.body.style.zoom = `${next}%`;
      return next;
    });
  };

  const clearSearch = () => {
    setSearchValue("");
    document.querySelector(".topbar-search input")?.focus();
  };

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!toolsRef.current?.contains(event.target) && !toolsPinned) {
        setToolsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !toolsPinned) {
        setToolsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [toolsPinned]);

  const togglePin = () => {
    setToolsPinned((pinned) => !pinned);
    setToolsOpen(true);
  };

  return (
    <div className="topbar-mount" style={{ display: "contents" }}>
      <header className="topbar">
        <label
          className="hamburger"
          htmlFor="nav-toggle"
          aria-label="เปิดหรือปิดแถบด้านข้าง"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>

        <div className="topbar-title">
          {pageTitle} <span>(Doctor Station)</span>
        </div>

        <form
          className={`topbar-search${searchValue ? " has-value" : ""}`}
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            type="text"
            placeholder="HN, AN, ชื่อ*, ~อายุ*..."
            aria-label="HN, AN, ชื่อ*, ~อายุ*"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
          />
          {searchValue && (
            <button
              className="search-clear"
              type="button"
              aria-label="ล้างข้อความ"
              onClick={clearSearch}
            >
              ×
            </button>
          )}
        </form>

        <div className="topbar-tools" ref={toolsRef}>
          <button
            className={`tools-trigger${toolsOpen ? " is-open" : ""}`}
            type="button"
            aria-expanded={toolsOpen}
            aria-controls="topbar-tools-panel"
            onClick={() => setToolsOpen((open) => !open)}
          >
            เครื่องมือ
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m3.5 6 4.5 4 4.5-4" />
            </svg>
          </button>
          <div
            className={`toolbar-panel${toolsOpen ? " is-visible" : ""}`}
            id="topbar-tools-panel"
            aria-hidden={!toolsOpen}
          >
            <button
              type="button"
              className={`toolbar-pin toolbar-pin-corner${toolsPinned ? " is-pinned" : ""}`}
              aria-label={
                toolsPinned
                  ? "ยกเลิกปักหมุดแถบเครื่องมือ"
                  : "ปักหมุดแถบเครื่องมือ"
              }
              aria-pressed={toolsPinned}
              title={toolsPinned ? "ยกเลิกปักหมุด" : "ปักหมุดแถบเครื่องมือ"}
              onClick={togglePin}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 4h8l-1 6 3 3v2H6v-2l3-3-1-6ZM12 15v6" />
              </svg>
            </button>
            <div className="toolbar-groups">
              <section className="toolbar-group">
                <span className="toolbar-group-title">ทั่วไป</span>
                <div className="toolbar-items">
                  <button
                    type="button"
                    className="toolbar-item"
                    title="บันทึกการรักษา"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 3h9l4 4v14H6zM14 3v5h5" />
                      <path d="M12 10v7M8.5 13.5h7" />
                    </svg>
                    <span>บันทึก</span>
                  </button>
                  <button
                    type="button"
                    className="toolbar-item"
                    title="คำสั่งการรักษา"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 3h9l4 4v14H6zM14 3v5h5" />
                      <path d="M12 10v7M8.5 13.5h7" />
                    </svg>
                    <span>คำสั่งยา</span>
                  </button>
                  <button
                    type="button"
                    className="toolbar-item"
                    title="ประวัติการรักษา"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v5" />
                      <circle
                        cx="12"
                        cy="7.5"
                        r=".8"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                    <span>ประวัติ</span>
                  </button>
                  <div className="toolbar-print-menu">
                    <button
                      type="button"
                      className="toolbar-item toolbar-print-trigger"
                      title="เลือกเอกสารเพื่อพิมพ์"
                      aria-haspopup="menu"
                      aria-expanded={printMenuOpen}
                      onClick={() => setPrintMenuOpen((open) => !open)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z" />
                      </svg>
                      <span>พิมพ์</span>
                      <svg
                        className="toolbar-dropdown-chevron"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="m3 6 5 5 5-5" />
                      </svg>
                    </button>
                    {printMenuOpen && (
                      <div className="toolbar-print-dropdown" role="menu">
                        <div className="toolbar-print-category">
                          พิมพ์สติกเกอร์
                        </div>
                        <button
                          type="button"
                          role="menuitem"
                          className={
                            selectedPrintType === "ward" ? "is-selected" : ""
                          }
                          aria-pressed={selectedPrintType === "ward"}
                          onClick={() => {
                            setSelectedPrintType("ward");
                            setPrintMenuOpen(false);
                          }}
                        >
                          พิมพ์สติกเกอร์ผู้ป่วยสำหรับหอ
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          className={
                            selectedPrintType === "folder" ? "is-selected" : ""
                          }
                          aria-pressed={selectedPrintType === "folder"}
                          onClick={() => {
                            setSelectedPrintType("folder");
                            setPrintMenuOpen(false);
                          }}
                        >
                          พิมพ์สติกเกอร์ปกแฟ้มผู้ป่วยใน
                        </button>
                        <div className="toolbar-print-category">
                          พิมพ์เอกสาร
                        </div>
                        {printDocuments.map((documentName, index) => {
                          const documentId = `document-${index}`;
                          return (
                            <button
                              key={documentId}
                              type="button"
                              role="menuitem"
                              className={
                                selectedPrintType === documentId
                                  ? "is-selected"
                                  : ""
                              }
                              aria-pressed={selectedPrintType === documentId}
                              onClick={() => {
                                setSelectedPrintType(documentId);
                                setPrintMenuOpen(false);
                              }}
                            >
                              {documentName}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    className="toolbar-item"
                    title="บันทึกการตรวจ Round"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7" />
                    </svg>
                    <span>บันทึกการตรวจ Round</span>
                  </button>
                  <button
                    type="button"
                    className="toolbar-item"
                    title="ประวัติการตรวจ Round"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                    <span>ประวัติการตรวจ Round</span>
                  </button>
                  <button
                    type="button"
                    className="toolbar-item"
                    title="ดูข้อมูลเพิ่มเติม"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v5" />
                      <circle
                        cx="12"
                        cy="7.5"
                        r=".8"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                    <span>ดูข้อมูลเพิ่มเติม</span>
                  </button>
                  <button
                    type="button"
                    className="toolbar-item"
                    title="Health Link"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v5" />
                      <circle
                        cx="12"
                        cy="7.5"
                        r=".8"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                    <span>Health Link</span>
                  </button>
                </div>
              </section>
              <section className="toolbar-group toolbar-view-group">
                <span className="toolbar-group-title">มุมมอง</span>
                <div className="toolbar-items toolbar-view-controls">
                  <button
                    type="button"
                    className="toolbar-item"
                    title={isFullscreen ? "ออกจากเต็มหน้าจอ" : "เต็มหน้าจอ"}
                    aria-label={
                      isFullscreen ? "ออกจากเต็มหน้าจอ" : "เต็มหน้าจอ"
                    }
                    aria-pressed={isFullscreen}
                    onClick={toggleFullscreen}
                  >
                    {isFullscreen ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 3v5H3M16 3v5h5M8 21v-5H3M16 21v-5h5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5" />
                      </svg>
                    )}
                    <span>
                      {isFullscreen ? "ออกจากเต็มหน้าจอ" : "เต็มหน้าจอ"}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="toolbar-item"
                    title="ขยายหน้าจอ"
                    aria-label="ขยายหน้าจอ"
                    disabled={zoomLevel >= 130}
                    onClick={() => changeZoom(10)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="10.8" cy="10.8" r="6.8" />
                      <path d="m16 16 4.5 4.5M10.8 7.8v6M7.8 10.8h6" />
                    </svg>
                    <span>ขยายหน้าจอ</span>
                  </button>
                  <button
                    type="button"
                    className="toolbar-item"
                    title="ลดขนาดหน้าจอ"
                    aria-label="ลดขนาดหน้าจอ"
                    disabled={zoomLevel <= 80}
                    onClick={() => changeZoom(-10)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="10.8" cy="10.8" r="6.8" />
                      <path d="m16 16 4.5 4.5M7.8 10.8h6" />
                    </svg>
                    <span>ลดขนาดหน้าจอ</span>
                  </button>
                  <span className="toolbar-zoom-value" aria-live="polite">
                    {zoomLevel}%
                  </span>
                </div>
              </section>
            </div>
          </div>
        </div>

        <div className="topbar-user">
          <span className="user-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.5-3.5 3.2-5.5 7-5.5s6.5 2 7 5.5" />
            </svg>
          </span>
          <span className="user-name">ผู้ใช้งาน</span>
        </div>
      </header>
    </div>
  );
}
