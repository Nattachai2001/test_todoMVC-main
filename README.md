# test_todoMVC

เทส Playwright ของ [TodoMVC](https://demo.playwright.dev/todomvc/) มี 20 เคส เป็น smoke 6 เคส เคส smoke มีทั้ง `@smoke` และ `@regression` อีก 14 เคสมี `@regression` อย่างเดียว

## installation

ใช้ Node.js 20 แล้วเริ่มติดตั้งผ่านโฟลเดอร์ของ repository นี้

```bash
npm ci
npx playwright install chromium
```

## Command to run test

```bash
npm run typecheck
npm test
npm run test:headed 
npm run test:smoke
npm run test:regression
```

`npm run typecheck` ตรวจ Type ด้วย `tsc --noEmit`
`npm test` รันทุกเคส
`test:smoke` เลือกรันเคสที่มีแท้ก `@smoke` 6 เคส
`test:regression` เลือกรันเคสที่มีแท้ก `@regression` 20 เคส
`test:headed ` รันแบบเปิด browser 

## Source

ที่อยู่หน้าเว็บเก็บที่ฟิลด์ `base.baseUrl` ใน `configuration/base.json`

`playwright.config.ts` นำค่านี้ไปตั้งเป็น `baseURL` แต่ละเคสอ่านค่าเดียวกันจาก `configuration.base.baseUrl` แล้วส่งเข้า `goto`. Trace ถูกเก็บเมื่อเคสไม่ผ่าน (`retain-on-failure`)

## Structure

- `configuration` รวมค่าจากไฟล์ JSON ที่จุดประสงค์เป็น test data ซึ่งสามารถ scale ต่อเป็น users,product list, etc. ในอนาคตได้ถ้า project ขยาย
- `test-fixture.ts` ส่ง `inputPage`, `listPage` และ `configuration` ให้แต่ละเคส
- `elements` คือ page ของช่องกรอกและรายการงาน
- `tests` แยกตาม Scenario คือเพิ่มงาน แก้ชื่อ สถานะงาน ลบงาน และคงข้อมูลหลังรีโหลด
