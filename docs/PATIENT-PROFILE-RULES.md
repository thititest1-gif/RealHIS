# Patient Profile / การ์ดผู้ป่วย — กติกาการใช้งาน

เอกสารนี้เป็นข้อกำหนดกลางสำหรับทุกหน้าที่ต้องแสดงการ์ดผู้ป่วย เพื่อป้องกันการสร้างการ์ดซ้ำและป้องกัน CSS ของแต่ละหน้าทำให้หน้าตาการ์ดเดิมพัง

## กฎหลัก

**ใช้ Shared Component เดิมเท่านั้น: `<PatientProfile />`**

ห้ามเขียน markup การ์ดผู้ป่วยขึ้นใหม่ในหน้าใด ๆ และห้ามคัดลอก HTML/SVG ของการ์ดไปวางซ้ำ แม้จะต้องการหน้าตาเหมือนกันก็ตาม ให้เรียก component เดิมแล้ววางในตำแหน่งที่ต้องการเท่านั้น

## วิธีเรียกใช้

ตัวอย่างในหน้า Nursing Care:

```razor
<div class="nursing-care-content">
    <aside class="nursing-care-patient">
        <PatientProfile />
    </aside>

    <!-- เนื้อหาส่วนอื่นของหน้า -->
</div>
```

หน้าอื่นให้ใช้รูปแบบเดียวกัน โดยเปลี่ยนได้เฉพาะ wrapper class ที่จำเป็นต่อ layout ของหน้านั้น

## ไฟล์ที่เป็นเจ้าของการ์ด

| ไฟล์ | หน้าที่ | กติกา |
|---|---|---|
| `Components/Shared/PatientProfile.razor` | markup และข้อมูลที่แสดงในการ์ดผู้ป่วย | เป็น component กลาง ห้ามสร้างสำเนาในหน้าอื่น |
| `wwwroot/css/his/patient-profile.css` | รูปลักษณ์และสไตล์หลักของการ์ดผู้ป่วย | เป็น CSS หลักที่ควบคุมหน้าตาการ์ด |
| `wwwroot/css/his/blazor-shell.css` | import CSS กลาง รวมถึง `patient-profile.css` | ตรวจลำดับ import ก่อนแก้เรื่อง CSS |
| `wwwroot/css/his/nursing-care.css` | layout เฉพาะหน้า Nursing Care | ปรับได้เฉพาะตำแหน่ง/ขนาด wrapper ตามจำเป็น ห้ามเขียนทับหน้าตาด้านในของการ์ด |

## สิ่งที่ปรับได้ในแต่ละหน้า

ปรับเฉพาะ wrapper ที่ครอบ `<PatientProfile />` เช่น

- ตำแหน่งการวางในการจัด layout แบบ 2 หรือ 3 คอลัมน์
- ความกว้างของพื้นที่คอลัมน์ หากจำเป็นต่อ layout
- ระยะห่างระหว่างการ์ดกับส่วนเนื้อหาข้างเคียง
- พฤติกรรม sticky ของ wrapper เฉพาะเมื่อหน้าเดิมต้องการ

ตัวอย่าง selector ที่ใช้กับ wrapper ได้:

```css
.nursing-care-patient {
    /* เฉพาะการจัดวางการ์ดใน layout ของหน้า Nursing Care */
}
```

## สิ่งที่ห้ามทำใน CSS ของแต่ละหน้า

ห้ามกำหนดหรือ override selector ภายใน Shared Patient Profile เหล่านี้จาก CSS รายหน้า:

- `.patient-profile`
- `.patient-photo`
- `.patient-identity`
- `.patient-gender-symbol`
- `.patient-tags`
- `.patient-details`
- `.patient-info-icon`
- `.patient-admit-summary`

ห้ามเพิ่มเส้นคั่น, ระยะห่าง icon, padding, สี, font, border, radius หรือ shadow ให้ element ภายในการ์ดจากไฟล์ CSS ของหน้าใดหน้าหนึ่ง เพราะจะทำให้การ์ดหน้าตาไม่ตรงกันและอาจกระทบหน้าอื่น

หากต้องการเปลี่ยนหน้าตาการ์ดจริง ๆ ให้แก้ที่ `patient-profile.css` เพียงจุดเดียว และตรวจทุกหน้าที่เรียกใช้ component นี้ก่อนสรุปการแก้ไข

## Checklist ก่อนส่งงาน

1. หน้าเรียกใช้ `<PatientProfile />` จาก `Components/Shared/PatientProfile.razor` ไม่ได้สร้างการ์ดใหม่
2. ไม่มี markup หรือ SVG ของการ์ดผู้ป่วยที่คัดลอกไปสร้างซ้ำในหน้า
3. CSS รายหน้าแตะเฉพาะ wrapper/layout ไม่แตะ selector ภายในการ์ด
4. รูปแบบการ์ดยังคงมาจาก `patient-profile.css`
5. หากแก้ CSS กลาง ต้องตรวจหน้าที่ใช้การ์ดร่วมกัน ไม่แก้เฉพาะหน้าปัจจุบันแล้วปล่อยให้หน้าอื่นเสีย

**จำสั้น ๆ: การ์ดผู้ป่วย = เรียก `<PatientProfile />` แล้ววาง ห้ามสร้างใหม่ ห้ามแต่ง CSS ด้านในแยกตามหน้า**
