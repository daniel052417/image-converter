# ImageConvertPro 🖼️

A production-ready, SEO-optimized, Google AdSense-ready Image Converter Web App built with Node.js, Express, Sharp, Alpine.js, and Tailwind CSS.

## ✨ Features

- **7 Conversion Tools** with individual SEO-optimized URL pages
- **Batch Conversion** — Convert up to 20 images at once, download as ZIP
- **Image Preview** — Side-by-side original vs. converted preview
- **Drag & Drop** upload with click-to-browse fallback
- **Quality Control** — Adjustable quality slider for JPG/WEBP
- **Image Resizer** — Resize with aspect ratio preservation
- **Auto Compression** — Aggressive size reduction toggle
- **File Size Stats** — Before/after size and savings %
- **Google AdSense** — Pre-wired ad placement sections (top, mid, footer)
- **Mobile Responsive** — Full Tailwind CSS responsive design
- **SEO Optimized** — Dynamic meta titles, descriptions, FAQs per tool page
- **Structured Data** — JSON-LD schema markup
- **Security** — File type validation, 10MB limit, auto-delete after 1 hour
- **Dark theme** — Professional dark UI with brand color system

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, Tailwind CSS CDN, Alpine.js |
| Backend | Node.js, Express.js |
| Image Processing | Sharp (libvips) |
| File Uploads | Multer |
| Batch Downloads | Archiver (ZIP) |
| Fonts | Syne + DM Sans (Google Fonts) |

## 📁 Project Structure

```
image-converter-app/
├── public/
│   ├── index.html          # Main SPA with all tool pages
│   ├── css/
│   │   └── styles.css      # Custom styles + Tailwind overrides
│   └── js/
│       └── app.js          # Alpine.js app state + all logic
├── uploads/                # Temporary upload storage (auto-cleared)
├── converted/              # Temporary converted file storage (auto-cleared)
├── server.js               # Express server + API routes
├── package.json
└── README.md
```

## 🚀 Installation

### Prerequisites

- **Node.js** v16 or higher
- **npm** v7 or higher

### Steps

```bash
# 1. Clone or unzip the project
cd image-converter-app

# 2. Install dependencies
npm install

# 3. Start the server
npm start

# 4. Open in browser
# http://localhost:3000
```

### Development Mode (with auto-reload)

```bash
npm run dev
```

## 🌐 Available Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with all tools |
| `/png-to-jpg` | PNG to JPG converter |
| `/jpg-to-png` | JPG to PNG converter |
| `/webp-to-jpg` | WEBP to JPG converter |
| `/jpg-to-webp` | JPG to WEBP converter |
| `/png-to-webp` | PNG to WEBP converter |
| `/image-compressor` | Image compression tool |
| `/image-resizer` | Image resize tool |

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/upload` | Upload single image |
| `POST` | `/upload-batch` | Upload multiple images |
| `POST` | `/convert` | Convert single image |
| `POST` | `/convert-batch` | Convert multiple images |
| `GET` | `/download/:file` | Download converted file |
| `GET` | `/download-zip?files=...` | Download batch as ZIP |

### POST /upload

```json
// Body: FormData with field "image"
// Response:
{
  "success": true,
  "filename": "1700000000000-123456789.png",
  "originalName": "photo.png",
  "size": 204800,
  "width": 1920,
  "height": 1080,
  "format": "png"
}
```

### POST /convert

```json
// Request body:
{
  "filename": "1700000000000-123456789.png",
  "format": "jpg",
  "quality": 85,
  "compress": false,
  "width": 1280,
  "height": null
}

// Response:
{
  "success": true,
  "outputFilename": "1700000000000-123456789.jpg",
  "originalSize": 204800,
  "convertedSize": 87040,
  "width": 1280,
  "height": 720,
  "savings": 57
}
```

## 💰 Google AdSense Integration

The app includes three pre-wired ad placement sections:

1. **Top Banner** (728×90) — below the header
2. **Mid Banner** (970×90) — between converter and features
3. **Footer Banner** (970×90) — above the footer

To activate AdSense, replace the placeholder divs in `index.html`:

```html
<!-- Find and replace this: -->
<span class="opacity-40">[ ADVERTISEMENT — 728×90 ]</span>

<!-- With your AdSense code: -->
<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="XXXXXXXXXX"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
```

Also add the AdSense script to `<head>`:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```

## ⚙️ Configuration

### Change Port

```bash
PORT=8080 npm start
```

### Change File Size Limit

Edit `server.js`:

```js
limits: { fileSize: 10 * 1024 * 1024 } // Change 10 to desired MB
```

### Change Auto-Delete Interval

Edit the `setInterval` in `server.js`:

```js
}, 30 * 60 * 1000); // 30 minutes — change as needed
```

Files older than 1 hour (`3600000` ms) are deleted. Adjust `3600000` for a different retention period.

## 🔒 Security Features

- **File type validation** — Only PNG, JPG, WEBP, GIF, BMP accepted (checked by mimetype)
- **File size limit** — Maximum 10MB per file
- **Path sanitization** — `path.basename()` prevents directory traversal
- **Auto-delete** — Uploaded files deleted immediately after conversion; all files cleaned hourly
- **No persistent storage** — No database, no user data stored

## 🚢 Production Deployment

### With PM2

```bash
npm install -g pm2
pm2 start server.js --name imageconverter
pm2 save
pm2 startup
```

### With Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    client_max_body_size 10M;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Environment Variables

```env
PORT=3000
NODE_ENV=production
```

## 📦 Dependencies

```json
{
  "express": "^4.18.2",      // Web framework
  "multer": "^1.4.5-lts.1",  // File upload middleware
  "sharp": "^0.33.2",        // Image processing (libvips)
  "archiver": "^6.0.1"       // ZIP file creation
}
```

## 🎨 Customization

### Change Brand Colors

Edit `tailwind.config` in `index.html`:

```js
colors: {
  brand: {
    400: '#38bdf8',  // Change to your primary color
    500: '#0ea5e9',
    600: '#0284c7',
  },
  accent: '#f97316', // Change accent color
}
```

### Add New Tool Page

1. Add to `TOOL_CONFIGS` in `app.js`:
```js
'gif-to-png': {
  label: 'GIF to PNG Converter',
  h1: 'GIF to PNG – Free Online Converter',
  // ... rest of config
}
```

2. Add route in `server.js`:
```js
// Already handled by the toolPages array — just add 'gif-to-png'
```

3. Add to nav in `index.html`

## 📈 SEO Features

- **Dynamic title and meta tags** per tool page via JavaScript
- **Canonical URLs** in `<head>`
- **Open Graph tags** for social sharing
- **JSON-LD structured data** (WebApplication schema)
- **Semantic HTML** with proper heading hierarchy (h1 → h2 → h3)
- **FAQ sections** per tool page (FAQ schema opportunity)
- **Individual URL** per tool (`/png-to-jpg`, `/jpg-to-png`, etc.)

## 📄 License

MIT License — Free to use, modify, and deploy commercially.
