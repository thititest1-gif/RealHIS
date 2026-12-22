# Patient Card — Health Assessment

เอกสารอ้างอิงสำหรับนำกราดผู้ป่วยจากหน้า **Health Assessment** ไปใช้ซ้ำในหน้าอื่น โดยยึดโครงสร้างและสไตล์ที่มีอยู่จริงในโปรเจกต์ ไม่สร้างหน้าตาใหม่แยกจากต้นฉบับ

## 1. แหล่งที่มาของ UI

- หน้าอ้างอิง: `Components/Pages/HealthAssessment.razor`
- Component กราดผู้ป่วย: `Components/Shared/PatientProfile.razor`
- CSS พื้นฐานของ Patient Profile: `wwwroot/css/his/patient-profile.css`
- CSS ที่กำหนดขนาดและตำแหน่งใน workspace: `wwwroot/css/his/nursing-workspace.css`

หน้า Health Assessment เรียกใช้ component เดิม:

```razor
<div class="nursing-workspace-content ha-workspace-content">
    <aside class="nursing-patient-only">
        <PatientProfile />
    </aside>

    <section class="health-assessment-panel nursing-workspace-main">
        ...
    </section>
</div>
```

## 2. โครงสร้างกราดผู้ป่วย

ใช้ component `PatientProfile` เดิม ซึ่งประกอบด้วยส่วนต่าง ๆ ตามลำดับนี้

1. **รูปผู้ป่วย** — พื้นหลังฟ้าอ่อน พร้อมภาพ silhouette
2. **ข้อมูลระบุตัวผู้ป่วย** — ชื่อผู้ป่วย สัญลักษณ์เพศ และ HN
3. **ข้อมูลส่วนบุคคล** — เลขที่บัตร กรุ๊ปเลือด สัญชาติ และโทรศัพท์
4. **ข้อมูลการ Admit** — AN, Doctor, วันที่ Admit, เวลา, สถานะ, หอ/เตียง, สิทธิ์หลัก และผู้ชำระ

หากนำไปใช้หน้าอื่น ให้คงลำดับและ markup ของ component เดิม ไม่คัดลอกไปสร้าง component ซ้ำโดยไม่จำเป็น

## 3. ขนาดและตำแหน่งบนหน้า Health Assessment

| รายการ | ค่าปัจจุบัน |
|---|---|
| ความกว้างคอลัมน์ผู้ป่วย | 200px |
| ความกว้างกราดผู้ป่วย | 200px |
| ความกว้างสูงสุด | 200px |
| ความสูงส่วนรูป | 140px |
| ขนาดรูป SVG | 138 × 132px |
| ระยะห่างคอลัมน์ | 16px (ค่าปรับท้ายไฟล์ workspace) |
| ตำแหน่งคอลัมน์ผู้ป่วย | sticky |
| ระยะจากด้านบน | 142px |
| การเลื่อนแนวนอนของคอลัมน์ | translateX(-10px) |

ค่าตำแหน่งและระยะห่างมาจาก CSS ของ Nursing Workspace ที่หน้า Health Assessment ใช้ร่วมกัน ไม่ควรนำค่าไปใส่แบบ global โดยไม่ตรวจสอบ layout ของหน้าเป้าหมาย

## 4. รูปแบบภาพและตัวอักษร

- พื้นหลังกราด: ขาว `#fff`
- เส้นขอบ: `#d7e0e7`
- มุมโค้ง: 12px
- เงา: เบา `0 2px 8px rgba(24, 39, 52, 0.06)`
- พื้นหลังรูป: `#edf4fa`
- สีรูป silhouette: `#80a8d7`
- ตัวอักษรหลัก: ดำ `#111`
- ตัวอักษรรอง: เทา `#71808c`
- พื้นหลังส่วนข้อมูล Admit: `#eaf4fb`
- ขนาดชื่อผู้ป่วย: 13px / น้ำหนัก 600
- ขนาดข้อมูลรายละเอียด: 9px
- ขนาดไอคอนข้อมูล: 11px ในข้อมูลส่วนบุคคล และ 13px ในส่วน Admit
- ใช้ฟอนต์ Sarabun ตามรูปแบบของ Nursing Workspace

## 5. เส้นแบ่งและการจัดแนว

- รายการข้อมูลส่วนบุคคลมีเส้นแบ่งแนวนอนระหว่างรายการ
- รายการ Admit มีเส้นแบ่งแนวนอนระหว่างรายการเช่นกัน
- ไอคอนอยู่ข้าง label และเว้นระยะจากข้อความประมาณ 6px
- label อยู่ฝั่งซ้าย ส่วนค่าข้อมูลชิดขวา
- ค่าข้อมูลต้องตัดบรรทัดได้เมื่อข้อความยาว ห้ามดันความกว้างกราดออก
- HN แสดงเป็น tag ใต้ชื่อผู้ป่วย
- ไม่เพิ่มหัวข้อหรือคำอธิบายตกแต่งเหนือกราด

## 6. วิธีนำไปใช้กับหน้าอื่น

### กรณีหน้าใช้ layout แบบเดียวกับ Health Assessment

เรียกใช้ `PatientProfile` ภายใน wrapper เดิม และใช้ class ของ workspace:

```razor
<div class="nursing-workspace-content">
    <aside class="nursing-patient-only">
        <PatientProfile />
    </aside>

    <section class="nursing-workspace-main">
        <!-- เนื้อหาของหน้านั้น -->
    </section>
</div>
```

### กรณีหน้าใช้ layout ต่างออกไป

- ใช้ `<PatientProfile />` เหมือนเดิม
- สร้าง wrapper/class เฉพาะหน้าเพื่อควบคุมตำแหน่งและขนาด
- อย่าแก้ `.patient-profile` หรือ selector global เพื่อให้พอดีกับหน้าเดียว เพราะอาจกระทบหน้าที่ใช้ component นี้อยู่แล้ว
- ตรวจสอบ breakpoint และพื้นที่ scroll ของหน้าเป้าหมายก่อนกำหนด sticky position

## 7. ข้อกำหนดในการรักษาหน้าตา

- ใช้ component เดิม ไม่ทำ Patient Card อีกชุด
- ไม่เปลี่ยนลำดับข้อมูล ชื่อ label หรือไอคอนเอง
- ไม่เพิ่มสีหรือกรอบที่ไม่มีในต้นฉบับ
- ไม่ขยายกราดให้ใหญ่กว่าต้นฉบับโดยไม่มีเหตุผลด้านพื้นที่
- กราดผู้ป่วยต้องอยู่กับที่ขณะเลื่อนเนื้อหาหลัก เมื่อ layout ของหน้าเอื้อให้ทำ sticky ได้
- การปรับหน้าอื่นต้องไม่ทำให้หน้า Health Assessment เปลี่ยนตาม

> หมายเหตุ: ข้อมูลผู้ป่วยที่อยู่ใน `PatientProfile.razor` ปัจจุบันเป็นค่าที่เขียนไว้ใน component ตัวอย่าง การนำไปใช้กับข้อมูลจริงหรือผูกกับผู้ป่วยที่เลือกเป็นงานด้าน data binding แยกจากการนำรูปแบบ UI ไปใช้ซ้ำ
