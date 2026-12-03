# คู่มือนำเว็บ IT Compass ขึ้น GitHub Pages

โปรเจกต์นี้เป็นเว็บสแตติก HTML/CSS/JavaScript จึงเปิดได้ด้วย GitHub Pages โดยไม่ต้องรัน Python หรือติดตั้ง library เพิ่มเติม

## 1. ไฟล์ที่ต้องมีบน GitHub

อัปโหลดไฟล์ต่อไปนี้ไว้ในโฟลเดอร์หลักของ repository:

```text
index.html
styles.css
data.js
app.js
```

ไฟล์ต่อไปนี้เป็นเสริม ไม่จำเป็นต่อการเปิดเว็บ:

```text
README.md
DEPLOY.md
package.json
app.py
.gitignore
```

>`app.py` ใช้สำหรับรันเซิร์ฟเวอร์บนเครื่องหรือโฮสต์ที่รองรับ Python เท่านั้น GitHub Pages ไม่ได้รันไฟล์ Python

## 2. วิธีที่ 1: อัปโหลดผ่านเว็บ GitHub ไม่ต้องใช้ Git

เหมาะสำหรับผู้เริ่มต้นและไม่ต้องการติดตั้งโปรแกรมเพิ่ม

### 2.1 สร้างบัญชี GitHub

1. ไปที่ https://github.com/
2. กด **Sign up** หากยังไม่มีบัญชี
3. ยืนยันอีเมลตามขั้นตอนของ GitHub

### 2.2 สร้าง repository ใหม่

1. กดเครื่องหมาย **+** ที่มุมขวาบนของ GitHub
2. เลือก **New repository**
3. ตั้งชื่อ repository เช่น `it-compass`
4. เลือก **Public** เพื่อให้ GitHub Pages เปิดสาธารณะได้
5. ไม่จำเป็นต้องเลือก **Add a README file** เพราะเราจะอัปโหลดไฟล์เอง
6. กด **Create repository**

### 2.3 อัปโหลดไฟล์

1. ในหน้า repository กด **Add file**
2. เลือก **Upload files**
3. ลากไฟล์ต่อไปนี้จากคอมพิวเตอร์ลงในหน้า GitHub:
   - `index.html`
   - `styles.css`
   - `data.js`
   - `app.js`
4. เลือก **Commit changes**

ตรวจว่าไฟล์อยู่ด้านนอกโฟลเดอร์ย่อย เช่น:

```text
it-compass/
├── index.html
├── styles.css
├── data.js
└── app.js
```

### 2.4 เปิด GitHub Pages

1. ไปที่ tab **Settings** ของ repository
2. เลื่อนหาเมนู **Pages** ด้านซ้าย
3. ที่หัวข้อ **Build and deployment**
4. ตั้ง **Source** เป็น **Deploy from a branch**
5. เลือก Branch:
   - Branch: `main`
   - Folder: `/ (root)`
6. กด **Save**
7. รอประมาณ 1–3 นาที แล้วรีเฟรชหน้า GitHub Pages
8. GitHub จะแสดงลิงก์เว็บประมาณ:

```text
https://USERNAME.github.io/it-compass/
```

ตัวอย่าง หากชื่อบัญชีคือ `myusername`:

```text
https://myusername.github.io/it-compass/
```

### 2.5 ตรวจสอบเว็บ

เปิดลิงก์ที่ได้ แล้วตรวจว่า:

- หน้าแรกแสดงชื่อ IT Compass
- สีและหน้าตาโหลดปกติ
- คลิกเลือกอาชีพบนต้นไม้ได้
- สลับไปแท็บแผนที่ทักษะและเส้นทางเรียนรู้ได้

หากยังขึ้น 404 ให้รออีกสักครู่ แล้วตรวจว่า Branch เป็น `main` และ Folder เป็น `/ (root)`

## 3. วิธีที่ 2: ใช้ Git ผ่าน Terminal

เหมาะสำหรับผู้ต้องการอัปเดตเว็บเป็นประจำ

### 3.1 สร้าง repository บน GitHub

สร้าง repository ว่างบน GitHub ชื่อ `it-compass` และเลือก **Public** เหมือนวิธีที่ 1 แต่ไม่ต้องอัปโหลดไฟล์ผ่านเว็บ

### 3.2 เปิด Terminal ในโฟลเดอร์โปรเจกต์

ไปที่โฟลเดอร์ที่มี `index.html` แล้วรันคำสั่งต่อไปนี้ทีละบรรทัด

```bash
git init
git add .
git commit -m "Add IT Compass career explorer"
git branch -M main
```

เชื่อมต่อกับ repository บน GitHub โดยเปลี่ยน `USERNAME` เป็นชื่อบัญชีของคุณ:

```bash
git remote add origin https://github.com/USERNAME/it-compass.git
git push -u origin main
```

หาก GitHub ขอการยืนยันตัวตน ใช้ username และ Personal Access Token แทนรหัสผ่านบัญชีทั่วไป

### 3.3 เปิด GitHub Pages

ทำตามขั้นตอน 2.4 ได้เลยคือ:

1. ไปที่ **Settings**
2. เลือก **Pages**
3. เลือก **Deploy from a branch**
4. เลือก `main` และ `/ (root)`
5. กด **Save**

## 4. วิธีอัปเดตเว็บหลังจาก deploy

### ถ้าอัปโหลดผ่านเว็บ

1. เปิด repository
2. กดไฟล์ที่ต้องการแก้
3. กดไอคอนดินสอ
4. แก้ไขแล้วกด **Commit changes**

หรือกด **Add file > Upload files** เพื่อแทนที่ไฟล์เดิม

### ถ้าใช้ Git

หลังแก้ไขไฟล์บนเครื่อง รัน:

```bash
git add .
git commit -m "Update website"
git push
```

GitHub Pages จะ build และอัปเดตเว็บอัตโนมัติภายในไม่กี่นาที

## 5. การแก้ปัญหาที่พบบ่อย

### เปิดเว็บแล้วขึ้น 404

- รอ 1–3 นาทีหลังเปิด GitHub Pages
- ตรวจว่าไฟล์ `index.html` อยู่ในโฟลเดอร์หลักของ repository
- ตรวจว่า Branch คือ `main` และ Folder คือ `/ (root)`
- ลองเปิด URL โดยไม่มี `/index.html` ท้ายเข้าไป

### เว็บเปิดได้แต่ไม่มีสีหรือกดอะไรไม่ได้

- ตรวจว่า `styles.css`, `data.js` และ `app.js` ถูกอัปโหลดครบ
- ตรวจตัวสะกดชื่อไฟล์ให้ตรงกัน เช่น `styles.css` ไม่ใช่ `style.css`
- ตรวจว่าไฟล์ทั้งหมดอยู่ในโฟลเดอร์เดียวกัน
- ลองรีเฟรชแบบ hard refresh ด้วย `Ctrl + F5`

### อยากให้ `app.py` ทำงานบนอินเทอร์เน็ต

GitHub Pages รันได้เฉพาะไฟล์สแตติก จึงไม่รัน `app.py` หากต้องการรัน Python จริงให้ใช้บริการเช่น Render, Railway, Fly.io หรือ VPS แล้วตั้งค่า:

```text
Build Command: pip install -r requirements.txt
Start Command: python app.py
```

โปรเจกต์นี้ไม่ต้องใช้ library ภายนอก จึงไม่จำเป็นต้องมี `requirements.txt` สำหรับการรันบน GitHub Pages

## 6. โดเมนที่ได้

โดเมนเริ่มต้นจาก GitHub Pages จะเป็น:

```text
https://USERNAME.github.io/REPOSITORY/
```

หากต้องการใช้โดเมนเฉพาะ เช่น `www.example.com` สามารถซื้อโดเมนแล้วเพิ่มใน **Settings > Pages > Custom domain** ได้ โดยต้องตั้งค่า DNS ตามคำแนะนำของ GitHub
