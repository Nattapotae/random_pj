เครื่องมือสุ่มทีม ROV รองรับ Tank, Fighter, Marksman, Mage, Assassin และ Support

## วิธีใช้งาน

- ใส่ชื่อคนละบรรทัด แล้วเลือก mark ทีม A/B ให้คนที่ต้องอยู่ทีมเดียวกัน
- หรือกด “แยกช่องทีม A / B” เพื่อพิมพ์รายชื่อแต่ละทีมลงคนละช่อง ระบบ mark ทีมอัตโนมัติ ย้ายทีมโดยย้ายชื่อระหว่างช่อง และต้องแก้ชื่อซ้ำข้ามทีมก่อนสุ่ม
- สุ่มทีม หรือสุ่มทีมพร้อมตำแหน่ง/ฮีโร่ โดยผู้เล่นที่ mark ไว้จะไม่ย้ายทีม
- สุ่มตำแหน่งอย่างเดียวจะคงทีมล่าสุดหรือทีมที่ mark และล้างฮีโร่รอบก่อน
- สุ่มตัวอย่างเดียวจะคงทีม ตำแหน่ง และผู้เล่นสำรองจากผลล่าสุด ถ้ายังไม่มีตำแหน่งจะเลือกฮีโร่ตามประเภทที่ผู้เล่นเลือกไว้
- ปุ่ม “mark ทีมจากผลนี้” ใช้ล็อกสมาชิกจากการแบ่งทีมล่าสุด
- คนที่ยังไม่มีทีมในโหมดสุ่มเฉพาะตำแหน่ง/ตัวจะอยู่กลุ่มแยก ไม่ถูกแบ่งทีมอัตโนมัติ
- มีผู้เล่นหลักสูงสุด 5 คนต่อทีม/กลุ่ม ที่เหลือเป็นสำรอง ตำแหน่งและฮีโร่ไม่ซ้ำในทีม แต่ซ้ำข้ามทีมได้

## ข้อมูลฮีโร่

`/api/heroes` อ่านชื่อและประเภทจาก [เว็บทางการ RoV](https://www.rov.in.th/hero) โดย cache 24 ชั่วโมง และใช้ `data/heroes.json` หากต้นทางใช้งานไม่ได้หรือเปลี่ยนรูปแบบ ข้อมูลครอบคลุมเฉพาะรายชื่อที่เว็บเผยแพร่ อาจยังไม่รวมฮีโร่ใหม่ทุกตัว ประเภท Carry จากต้นทางถูกแปลงเป็น Marksman

อัปเดตข้อมูลสำรองด้วย `bun run sync:heroes` และทดสอบกติกาด้วย `bun test`

รายชื่อ โหมดแยกช่อง ทีมที่ mark และตำแหน่งที่เลือกจะบันทึกอัตโนมัติใน localStorage ของ browser นี้ เปิดครั้งถัดไปจะเรียกกลับมา ปุ่มเคลียร์จะล้างข้อมูลรายชื่อที่บันทึกด้วย ส่วนผลการสุ่มจะเริ่มใหม่เมื่อรีเฟรชหน้า

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
