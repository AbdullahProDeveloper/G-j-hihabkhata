import fs from 'fs';
import path from 'path';

export interface GasFileEntry {
  filename: string;
  category: 'Core' | 'Backend Module' | 'Frontend PWA' | 'Documentation';
  description: string;
  content: string;
}

const DEPLOY_DIR = path.resolve(process.cwd(), 'github-gas-deploy');

const FILE_META: Array<{
  filename: string;
  category: GasFileEntry['category'];
  description: string;
}> = [
  {
    filename: 'Code.gs',
    category: 'Core',
    description:
      'একক অল-ইন-ওয়ান Google Apps Script ব্যাকএন্ড (২৩টি Google Sheet ট্যাব, অথেনটিকেশন, POS, স্টক, বাকি, ক্যাশবক্স, অডিট লগ, রিসাইকেল বিন ও Drive ব্যাকআপ)',
  },
  {
    filename: 'index.html',
    category: 'Frontend PWA',
    description:
      'GitHub Pages-এর জন্য একক HTML5 + CSS3 + Vanilla JS ফ্রন্টএন্ড (বাংলা/English, ডার্ক মোড, অফলাইন IndexedDB কিউ, ইনভয়েস ও বারকোড প্রিন্ট)',
  },
  {
    filename: 'manifest.json',
    category: 'Frontend PWA',
    description: 'PWA Web App Manifest — মোবাইল ও ডেস্কটপে ইনস্টল করার জন্য',
  },
  {
    filename: 'sw.js',
    category: 'Frontend PWA',
    description: 'হালকা Service Worker — অফলাইন অ্যাপ শেল ক্যাশিং (Apps Script API বাইপাসসহ)',
  },
  {
    filename: 'README.md',
    category: 'Documentation',
    description: 'বাংলায় সেটআপ নির্দেশিকা, Google Drive ব্যাকআপ ট্রিগার ও নিরাপত্তার সীমাবদ্ধতা',
  },
];

export function getGasFiles(): GasFileEntry[] {
  return FILE_META.map((meta) => {
    const filePath = path.join(DEPLOY_DIR, meta.filename);
    const content = fs.existsSync(filePath)
      ? fs.readFileSync(filePath, 'utf8')
      : `// Missing file: github-gas-deploy/${meta.filename}`;
    return {
      ...meta,
      content,
    };
  });
}
