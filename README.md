# 5ives Art — Custom Shoe Commission Website

A production-ready portfolio and commission request site for **5ives Art**, a custom hand-painted shoe brand.

Built with React + Vite, Tailwind CSS, Framer Motion, and EmailJS.

---

## 🚀 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Set up your environment (see EmailJS setup below)
cp .env.example .env

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📧 Setting Up EmailJS (Commission Form)

The commission form uses [EmailJS](https://emailjs.com) to send form submissions to your email — no backend needed.

### Step-by-step:

1. **Create a free account** at [emailjs.com](https://emailjs.com)

2. **Add an Email Service**:
   - Go to **Email Services** → **Add New Service**
   - Connect your Gmail, Outlook, or other email
   - Copy the **Service ID** (looks like `service_xxxxxxx`)

3. **Create an Email Template**:
   - Go to **Email Templates** → **Create New Template**
   - Use the variables from `.env.example` (e.g. `{{from_name}}`, `{{description}}`, etc.)
   - A good subject line: `New Commission Request — {{reference_number}} from {{from_name}}`
   - Copy the **Template ID** (looks like `template_xxxxxxx`)

4. **Get your Public Key**:
   - Go to **Account** → **API Keys**
   - Copy your **Public Key**

5. **Fill in your `.env` file**:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

> ⚠️ Never commit your `.env` file. It's already in `.gitignore`.

---

## 🖼️ Adding / Editing Gallery Items

All gallery data lives in **`src/data/galleryData.js`**.

To add a new shoe design, add an object to the `galleryData` array:

```js
{
  id: 9,                            // Unique number — increment from the last entry
  name: "Your Design Name",
  style: "Abstract Paint",          // Must match one of the STYLES array values
  baseShoe: "Air Force 1",          // Must match one of the BASE_SHOES array values
  description: "Short description shown in the lightbox.",
  price: 300,                       // Number, or null for "Price on Request"
  sold: false,                      // true = shows red SOLD badge
  image: "/images/your-shoe.jpg",   // Place real images in /public/images/
}
```

**Valid style values:** Cartoon & Pop Art | Floral & Botanical | Abstract Paint | Luxury & Drip | Sports & Culture | Custom Theme

**Valid base shoe values:** Air Force 1 | Jordan 1 | Jordan 4 | Nike Dunk | Yeezy | Other

---

## 📱 Updating Contact Info & WhatsApp Number

Search the codebase for `PHONE_NUMBER_PLACEHOLDER` and replace with your WhatsApp number in international format (no spaces, no `+`, no dashes):

Example: `2348012345678` (for a Nigerian number +234 801 234 5678)

Files to update:
- `src/components/WhatsAppButton.jsx` — floating WhatsApp button
- `src/components/Footer.jsx` — footer social links

Also update the social media links in `src/components/Footer.jsx`:
- `INSTAGRAM_URL` — your Instagram profile URL
- `TIKTOK_URL` — your TikTok profile URL

---

## 🖼️ Swapping Placeholder Images

### Hero shoe image
In `src/pages/Home.jsx`, replace:
```jsx
<img src={placeholderShoe} alt="..." />
```
with:
```jsx
<img src="/images/hero-shoe.jpg" alt="Custom painted shoe by 5ives Art" />
```
(place your image in the `public/images/` folder)

### Gallery images
In `src/data/galleryData.js`, replace each `image:` URL with your real image paths:
```js
image: "/images/emerald-viper.jpg",
```

### Artist photo
In `src/pages/Home.jsx`, find the `[CLIENT TO ADD]` comment in the About section and replace the placeholder div with:
```jsx
<img src="/images/artist.jpg" alt="The artist at work" className="w-full h-full object-cover" />
```

---

## 🔨 Building for Production

```bash
npm run build
```

The output will be in the `dist/` folder. Deploy it to Vercel, Netlify, or any static host.

---

## 📁 Project Structure

```
src/
├── assets/           # SVG and static assets
├── components/
│   ├── Navbar.jsx         # Sticky nav with mobile hamburger
│   ├── Footer.jsx         # Footer with social links
│   ├── WhatsAppButton.jsx # Floating WhatsApp CTA
│   ├── ShoeCard.jsx       # Gallery card component
│   ├── Lightbox.jsx       # Full-screen image modal
│   ├── FilterBar.jsx      # Gallery filter pills
│   ├── StepIndicator.jsx  # Multi-step form progress bar
│   └── ShoeVisualizer.jsx # Interactive shoe diagram
├── data/
│   └── galleryData.js     # ← Edit this to manage gallery items
├── hooks/
│   └── useScrollTop.js    # Scroll-to-top on route change
├── pages/
│   ├── Home.jsx
│   ├── Gallery.jsx
│   ├── Commission.jsx
│   └── NotFound.jsx
├── utils/
│   └── ukToUsSizeChart.js # UK↔US shoe size conversion
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🎨 Brand Colours

| Name             | Hex       |
|-----------------|-----------|
| Background      | `#0a0a0a` |
| Card background | `#111111` |
| Border          | `#1f1f1f` |
| Primary green   | `#22c55e` |
| Hover green     | `#16a34a` |
| Text            | `#ffffff` |

Fonts: **Bebas Neue** (headings) + **Inter** (body) — loaded from Google Fonts.
