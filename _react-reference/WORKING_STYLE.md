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
| การพยาบาล | NursingCarePage | nursing-care.css (+ patient-workspace.css) |
| Health Assessment | HealthAssessmentPage | health-assessment.css |

## 4. สไตล์หน้าพยาบาล (NursingCarePage) — ใช้เป็นต้นแบบหน้าใหม่
ผู้ใช้หลักคือพยาบาล เน้นอ่านและบันทึกเร็ว หน้าแน่นแต่ไม่รก

**เลย์เอาต์**
- ซ้าย: PatientProfile (กว้าง 238px, sticky top 68px) — ห้ามถอด
- ขวา: panel เดียว = toolbar บน + body แบ่ง 2 ช่อง
  - รายการบันทึก (กว้างยืดหยุ่น) | ฟอร์มแก้ไข (กว้างคงที่ 340px)
- ระยะรอบหน้า: padding 14px, gap 14px, margin-left ตาม Sidebar (190px / 70px เมื่อยุบ)

**รูปทรงและสี**
- Panel: พื้นขาว, border 1px #d7dce2, shadow 0 2px 8px rgba(20,30,40,.06), ไม่มุมโค้ง
- ข้อความหลัก #111 (หน้านี้ใช้ดำเข้ม ไม่ใช้เทาฟ้า)
- หัวตาราง: พื้น #f4f6f8, border-bottom #cfd5dc, ตัวหนา 11px
- แถวรายการ: สูงขั้นต่ำ 28px, border-bottom #d9dde2, hover #f2f6fa, active #e8eef8
- หัวส่วนย่อย (เช่น เจ้าหน้าที่): พื้น #edf1f5, border #cbd3dc
- สถานะบันทึก: บันทึกแล้ว #23704e / ยังไม่ได้บันทึก #9a681e

**ขนาดตัวอักษร (Sarabun)**
- เนื้อหา/ช่องกรอก/ปุ่ม 11px, label 10px ตัวหนา 600 จัดชิดขวา

**ช่องกรอกและปุ่ม**
- input/select/textarea: สูงขั้นต่ำ 25px, padding 3px 6px, border 1px #cbd3dc, radius 3px
- focus: border #6c91bd + ring rgba(67,113,165,.12)
- label กว้าง 88px ต่อช่อง 1fr
- ปุ่มไอคอนใน toolbar: 27x27px, radius 3px, ไอคอน lucide 16px stroke 1.8, hover พื้น #edf2f6
- ปุ่มใช้ไอคอนอย่างเดียว + title ไม่มี Emoji ไม่เพิ่มข้อความอธิบายเกินจำเป็น

**Responsive (ใช้ breakpoint เดิมเท่านั้น)**
- ≤1250px: ยังคง 2 ช่อง ลดความกว้างคอลัมน์ในตาราง
- ≤900px: เป็นช่องเดียว รายการอยู่บน ฟอร์มอยู่ล่าง รายการสูงสุด 300px
- ≤620px: ตารางเลื่อนแนวนอน (min-width 650px), padding ฟอร์ม 9px
- print: ซ่อน toolbar

## 5. กติกา CSS
- ทุก class ของหน้าใช้ prefix ของหน้านั้น (หน้านี้ใช้ .nursing-)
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
