# DesiWear — Clothing Brand Website

Ek ready-made clothing brand website — armari/wardrobe hangers, shop page,
OTP + Gmail login, checkout process, discount aur video reel ke saath.

## 📂 Files

| File | Kaam |
|------|------|
| `index.html` | Home page (hero, wardrobe, featured, discount, motion reel) |
| `shop.html` | Shop All — category-wise sections |
| `checkout.html` | Checkout (address → payment → review → success) |
| `style.css` | Sab styling + animations + mobile responsive |
| `store.js` | Shared: products, cart, login, modals |
| `script.js` | Home page logic |
| `shop.js` | Shop page logic |
| `checkout.js` | Checkout logic |

## ▶️ Local mein kaise chalao

Bas `index.html` ko double-click karo — browser mein khul jayega.
(Sab files ek hi folder mein honi chahiye.)

---

# 🚀 FREE Live kaise karein (Customers ko dikhane ke liye)

Ye static site hai — koi server/backend nahi chahiye. Neeche 3 aasan tarike hain.

## ✅ Option 1 — Netlify Drop (SABSE AASAN, 2 minute)

1. Browser mein kholo: **https://app.netlify.com/drop**
2. Poora `clothing-website` **folder** drag karke page par chhod do
   (ya folder ko zip karke drop karo).
3. Bas! Ek live URL mil jayega, jaise:
   `https://random-name-123.netlify.app`
4. URL ko **Sign up** karke free claim kar sakte ho (taaki permanent rahe).
   - Site settings → "Change site name" se apna naam de do, jaise
     `desiwear-demo.netlify.app`

> Netlify free plan demo ke liye kaafi hai. Har baar files update karni ho
> toh dobara drag-drop kar dena.

## ✅ Option 2 — GitHub Pages (FREE FOREVER, professional)

1. **https://github.com** par free account banao.
2. Naya repository banao (Public), naam jaise `clothing-website`.
3. "Add file → Upload files" se folder ki **saari 8 files** upload kar do
   (index.html repo ke root mein hona chahiye).
4. Repo → **Settings → Pages**.
5. "Branch" mein `main` select karo, folder `/root`, phir **Save**.
6. 1-2 minute baad live URL milega:
   `https://TUMHARA-USERNAME.github.io/clothing-website/`

> GitHub Pages hamesha free rahega — example ke liye best.

## ✅ Option 3 — Vercel / Cloudflare Pages

- **Vercel**: https://vercel.com → import repo → deploy (free)
- **Cloudflare Pages**: https://pages.cloudflare.com → upload/connect repo (free)

Dono GitHub se connect karke 1-click deploy dete hain.

---

## 🌐 Apna custom domain (optional, paid)

Free URL (`xxx.netlify.app`) demo ke liye kaafi hota hai. Agar apna naam
chahiye (jaise `desiwear.in`) toh domain khareedna padta hai (~₹700–1000/saal)
aur Netlify/GitHub settings mein connect kar dena.

---

## ⚠️ Demo ke baare mein notes

- **Login (OTP/Gmail)** demo hai — koi real SMS/Google nahi jata.
  Koi bhi 6-digit OTP chalta hai; Google button demo login karta hai.
- **Products/photos** abhi Unsplash (free) se hain — apni brand ki photos
  later `store.js` ke `IMG` / `products` mein badal sakte ho.
- **Cart/login** browser ke localStorage mein save hote hain (real domain
  par pages ke beech persist karte hain).
- **Payment** demo hai — real paisa nahi katta. Real payment ke liye
  Razorpay/Stripe integrate karna padega (paid/free tier available).

---

## 📝 Products badalna ho toh

`store.js` file kholo aur `products` list edit karo:

```js
{ id: 1, name: "Classic White Tee", desc: "...", price: 799, old: 1199,
  img: "https://your-image-url.jpg", cat: "T-Shirts", tag: "Bestseller" },
```

`cat` ko `CATEGORY_ORDER` wali categories mein se rakhna
(T-Shirts, Shirts, Jeans, Jackets, Hoodies, Dresses, Sweatshirts).
