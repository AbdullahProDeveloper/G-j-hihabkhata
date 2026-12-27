https://abdullahprodeveloper.github.io/G-j-hihabkhata/


api:.   

https://script.google.com/macros/s/AKfycbw688q_PjFXThSvyDT0l07gNMIHGiMo2qhI9zKBKZOEA0JRuJ0XptTPXeSwLwaIwZV1/exec


এই প্রজেক্টটি সবচেয়ে কম ফাইলে (`Code.gs` + `index.html` + `manifest.json` + `sw.js` + `README.md`) তৈরি করা হয়েছে যাতে:
- **সব হিসাব ও ডাটাবেস** আপনার ব্যক্তিগত **Google Sheets**-এ থাকে (`Code.gs` দ্বারা পরিচালিত)।
- **সম্পূর্ণ ওয়েব অ্যাপ (Frontend)** ফ্রি **GitHub Pages**-এ হোস্ট করা যায় (`index.html`, `manifest.json`, `sw.js`)।

---

## ধাপ ১: Google Sheets + Apps Script সেটআপ (`Code.gs`)
1. Google Drive-এ একটি নতুন **Google Sheet** তৈরি করুন (যেমন: `SmartShop_Pro_DB`)।
2. মেনু থেকে **Extensions → Apps Script** খুলুন।
3. `Code.gs` ফাইলের সম্পূর্ণ কোড পেস্ট করে **Save** করুন।
4. উপরে ফাংশন লিস্ট থেকে **`initializeDatabase`** সিলেক্ট করে **Run** চাপুন (অনুমতি দিন)। এতে **২৩টি শিট** স্বয়ংক্রিয়ভাবে তৈরি হবে (পুরানো কোনো ডেটা মুছবে না)।
5. *(ঐচ্ছিক অটো ব্যাকআপ)* প্রতিদিন রাত ১১টায় Google Drive ব্যাকআপ নিতে **`installDailyBackupTrigger`** একবার Run করুন।
6. **Deploy → New deployment → Web app**:
   - **Execute as:** `Me` (যাতে সাধারণ ইউজাররা আপনার Google Sheet সরাসরি দেখতে না পারে)
   - **Who has access:** `Anyone` (লগইন ও পারমিশন `Code.gs`-এর ভেতরে যাচাই হবে)
7. পাওয়া **Web app URL** (`https://script.google.com/macros/s/.../exec`) কপি করুন।

---

## ধাপ ২: GitHub Pages-এ আপলোড ও চালানো
1. GitHub-এ একটি নতুন পাবলিক/প্রাইভেট রিপোজিটরি তৈরি করুন।
2. এই ৩টি ফাইল আপলোড করুন: **`index.html`**, **`manifest.json`**, **`sw.js`**।
3. *(সুবিধাজনক)* `index.html`-এর নিচের `<script>` অংশে `DEFAULT_API_URL` লাইনে আপনার `/exec` URL বসিয়ে দিতে পারেন, অথবা অ্যাপ খুলে প্রথম স্ক্রিনেই URL বসিয়ে সেভ করতে পারবেন।
4. রিপোজিটরির **Settings → Pages → Branch: `main` / `/ (root)`** চালু করুন।
5. প্রাপ্ত GitHub Pages লিংকে ঢুকলেই প্রথমবার **Admin Setup** ফর্ম আসবে — নাম, ইউজারনেম, ইমেইল ও ৮+ অক্ষরের পাসওয়ার্ড দিয়ে দোকান চালু করুন!

---

## গুরুত্বপূর্ণ নিরাপত্তা ও সীমাবদ্ধতা (সততার সাথে)
- কোনো সিস্টেমই ১০০% হ্যাক-প্রুফ দাবি করা যায় না।
- Google Apps Script-এ নেটিভ `scrypt/argon2` না থাকায় প্রতি ইউজারের আলাদা random salt সহ iterated SHA-256 হ্যাশিং ও `LockService` ব্যবহার করা হয়েছে।
- অফলাইন অবস্থায় বিক্রয়/খরচ ব্রাউজারের **IndexedDB**-তে জমা থাকে; ইন্টারনেট ফিরে এলেই কেবল Google Sheets-এ সিঙ্ক হয়।
- প্রতিদিন/নিয়মিত **Backup Now** অথবা `installDailyBackupTrigger` ব্যবহার করে Drive ব্যাকআপ রাখুন।
