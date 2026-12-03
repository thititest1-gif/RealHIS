# Frontend File Map

คู่มือสั้น ๆ สำหรับค้นหาและแก้ไขส่วนต่าง ๆ ของ HIS Blazor

## Application structure

| ชื่อเรียก | ตำแหน่ง | หน้าที่ |
|---|---|---|
| App Entry | `Components/App.razor` | จุดเริ่มต้น HTML, โหลด CSS และ JavaScript |
| Main Layout | `Components/Layout/MainLayout.razor` | โครงหน้าหลัก, navigation skeleton และ page title |
| Sidebar | `Components/Layout/NavMenu.razor` | เมนูด้านซ้ายและเมนูย่อย |
| Topbar | `Components/Layout/Topbar.razor` | แถบด้านบน, ผู้ใช้ และ Doctor Station actions |
| Shared Components | `Components/Shared/` | PatientProfile, PageSkeleton, tabs, actions และ icons |
| Patient Profile Rules | `docs/PATIENT-PROFILE-RULES.md` | กติกาการเรียกใช้การ์ดผู้ป่วยกลาง ห้ามสร้างซ้ำหรือ override CSS ภายในแยกตามหน้า |
| Pages | `Components/Pages/` | หน้าแต่ละ route |

## CSS map (`wwwroot/css/his/`)

| ชื่อเรียก | ไฟล์ | ใช้แก้ส่วนไหน |
|---|---|---|
| App Shell | `blazor-shell.css` | ลำดับโหลด CSS และกรอบ layout หลัก |
| Base | `base.css` | ฟอนต์, สีพื้นฐาน, controls และ defaults |
| Sidebar | `sidebar.css` | รูปลักษณ์เมนูด้านซ้ายและเมนูย่อย |
| Sidebar Breakpoints | `sidebar-breakpoints.css` | พฤติกรรม sidebar ตามขนาดหน้าจอ |
| Sidebar Overrides | `sidebar-overrides.css` | ค่าปรับแก้ layout sidebar ที่ใช้ทับค่าหลัก |
| Topbar | `topbar.css` | แถบด้านบนและ dropdown |
| Dashboard | `dashboard.css` | หน้า Dashboard |
| Patient Workspace | `patient-workspace.css` | โครงพื้นที่ทำงานผู้ป่วยและ controls ที่ใช้ร่วมกัน |
| Patient Profile | `patient-profile.css` | การ์ดข้อมูลผู้ป่วยแบบ shared |
| Nursing Workspace | `nursing-workspace.css` | ฟอร์มพยาบาล, fields, dialogs และ actions |
| Assessment Form | `assessment-form.css` | หน้าฟอร์มประเมิน |
| Patient Documents | `patient-documents.css` | หน้าเอกสารผู้ป่วย |
| Health Assessment | `health-assessment.css` | หน้า Health Assessment และส่วนย่อยของหน้านี้ |
| Doctor Station | `doctor-station.css` | layout, tabs และ actions ของ Doctor Station |
| Page Skeleton | `page-skeleton.css` | skeleton ระหว่างเปลี่ยนหน้าและโหลดข้อมูล |
| Responsive Layout | `responsive-layout.css` | responsive ของเนื้อหาทุกหน้า |

### Health Assessment CSS sections

Within `health-assessment.css`, the sections are intentionally kept in cascade order:

1. Base layout, cards, shared fields, tabs and original responsive rules
2. Patient card / workspace alignment
3. Shared Health Assessment typography, controls and colors
4. Pain Scores dialog and pain-management area
5. Fall Risk assessment and score table
6. Cognition layout and page-wide visual refinements
7. Final icon, toolbar and responsive overrides
8. Patient profile sizing and admission-summary styling

The later sections contain intentional overrides for earlier rules. Do not move or remove repeated selectors until checking the rules between them and the final rendered layout.

## Rules before editing

1. แก้ไฟล์หลักของหน้าหรือ component นั้นก่อน ไม่เพิ่ม override ใหม่โดยไม่จำเป็น
2. ถ้าจำเป็นต้อง override ให้ใส่ไว้ในไฟล์ของหน้าที่เกี่ยวข้อง หรือไฟล์ responsive ที่รับผิดชอบโดยตรง
3. อย่าลบ CSS จากการค้นชื่อ class อย่างเดียว ให้ตรวจ markup และลำดับโหลดก่อน
4. `App.razor` โหลด `blazor-shell.css` ก่อน แล้วตามด้วย `responsive-layout.css` และ `nursing-workspace.css` ตามลำดับเดิม
5. หลังแก้ CSS ให้ตรวจหน้า Dashboard, Doctor Station, Nursing และ Health Assessment เพราะมี shared styles ร่วมกัน
