# HIS Blazor

โปรเจกต์ Blazor สำหรับย้ายหน้าจอ HIS จาก React โดยใช้ข้อมูลจำลอง (Mock Data) ก่อน ยังไม่เชื่อมต่อฐานข้อมูล

## วิธีเปิดระบบ

เปิด PowerShell แล้วรันคำสั่ง:

```powershell
cd D:\153\HIS-Blazor
dotnet run --urls http://localhost:5201
```

จากนั้นเปิดเบราว์เซอร์ที่:

http://localhost:5201

## หน้าที่แปลงแล้ว

- Dashboard
- Patient Workspace
- Assessment Form
- Patient Documents
- Nursing Care
- Health Assessment (Gordon's Functional, Fall และ Pressure Injury)

## ไฟล์อ้างอิง React

สำเนาไฟล์ React ที่ใช้เทียบหน้าจออยู่ในโฟลเดอร์ `_react-reference` ภายในโปรเจกต์นี้

ต้นฉบับ React อยู่ที่ `D:\153\HIs` และไม่ได้แก้ไข

## หมายเหตุ

- ข้อมูลผู้ป่วยและรายการต่าง ๆ เป็นข้อมูลจำลอง
- ยังไม่มีการเชื่อมต่อฐานข้อมูลหรือ API
- CSS และรูปภาพของต้นฉบับถูกคัดลอกมาใช้ใน `wwwroot`
