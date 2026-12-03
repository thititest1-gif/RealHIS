# แนวทางการทำงานในโปรเจกต์ Doctor Station

ไฟล์นี้ใช้เป็นแนวทางสำหรับ AI/ผู้ช่วยที่ทำงานต่อในโปรเจกต์ อ่านก่อนแก้ไขทุกครั้ง

## 1. การสื่อสาร
- ตอบเป็นภาษาไทย ใช้คำง่าย ตรงประเด็น ไม่ชม ไม่อวย
- คำสั่งชัดเจนให้ลงมือทำเลย ถามเฉพาะเมื่อขาดข้อมูลสำคัญจริง
- ไม่เสนอหลายทางเลือกโดยไม่จำเป็น

## 2. วิธีแก้ไข
- อ่านไฟล์เดิมก่อนแก้ แก้เฉพาะจุดตามคำสั่ง ห้ามเขียนทั้งไฟล์ใหม่ถ้าแก้จุดเดียวได้
- ห้ามลบหน้า ฟังก์ชัน ข้อมูลเดิม เว้นแต่สั่งให้ลบ
- ห้ามแก้หลายหน้าเพียงเพื่อให้หน้าเดียวทำงาน
- ห้ามสร้างข้อมูลหรือเนื้อหาเพิ่มเอง
- ห้ามอ้างว่าทดสอบหน้าตาแล้ว หากยังไม่ได้เปิดดูจริง
- ไม่ใช้ git reset / checkout ที่ทับงานเดิมโดยไม่ได้รับอนุญาต
- ไฟล์ภาษาไทยต้องเป็น UTF-8 หลีกเลี่ยงคำสั่ง PowerShell ที่เปลี่ยน encoding

## 3. โครงสร้างโปรเจกต์ (React + Vite)
- src/pages/DoctorStation.jsx  ตัวสลับหน้า (state currentPage) + Topbar + Sidebar
- src/pages/*Page.jsx  หน้าแต่ละหน้า
- src/components/  Topbar, Sidebar, NavToggle, PatientProfile, PatientActions
- src/styles/global.css  import เฉพาะ tailwind + base + sidebar + topbar เท่านั้น
- CSS ของแต่ละหน้า import ในไฟล์ .jsx ของหน้านั้น

| หน้า | ไฟล์ | CSS |
|---|---|---|
| หน้าหลัก | DashboardPage | dashboard.css |
| ตรวจผู้ป่วยใน | PatientWorkspacePage | patient-workspace.css, patient-profile.css |
| ฟอร์มประเมิน | AssessmentFormPage | assessment-form.css |
| เอกสารผู้ป่วย | PatientDocumentsPage | patient-documents.css |
| Health Assessment | HealthAssessmentPage | health-assessment.css |

## 5. กติกา CSS
- ทุก class ของหน้าใช้ prefix ของหน้านั้น
- CSS เฉพาะหน้าอยู่ในไฟล์ของหน้านั้น ห้ามใส่ใน base.css / global.css
- ห้ามใช้ selector กว้าง (button, input, body *) เพื่อแก้หน้าเดียว
- หลีกเลี่ยง !important และ inline style
- อย่าเพิ่มกฎทับท้ายไฟล์ ให้หากฎเดิมแล้วแก้ที่ต้นทาง
- ห้ามเปลี่ยนสี ฟอนต์ ขนาด ของทั้งระบบเมื่อสั่งแก้หน้าเดียว
- ฟอนต์หลักคือ Sarabun ตรวจ input, textarea, ปุ่มด้วย
- ใช้ box-sizing: border-box ระวัง min-width / overflow ของ grid/flex
- แก้ component ที่ใช้ร่วม (PatientProfile, patient-workspace.css) ต้องเช็กผลกับหน้าอื่นที่ import ด้วย

## 6. ขั้นตอนและการรายงาน
1. อ่านไฟล์ที่เกี่ยวข้อง 2. แก้เฉพาะขอบเขต 3. เช็ก import 4. รัน npm run build
แจ้งสั้น ๆ: แก้ไฟล์ใด / เปลี่ยนอะไร / build ผ่านหรือไม่ / ส่วนที่ยังไม่ได้ทำ
ถ้า build ไม่ผ่าน แจ้ง error ตามจริง
