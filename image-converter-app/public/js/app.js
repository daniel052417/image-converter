// ============================================================
// ImageConvertPro - Main Application Logic
// ============================================================

// Tool configurations for SEO and UX
const TOOL_CONFIGS = {
  home: {
    label: 'Home',
    h1: 'Free Online Image Converter',
    desc: 'Convert images between formats instantly.',
    from: null, to: null,
    howItWorks: '',
    whyUse: '',
    faqs: []
  },
  'png-to-jpg': {
    label: 'PNG to JPG Converter',
    h1: 'PNG to JPG Converter – Free Online',
    desc: 'Convert PNG images to JPG format online for free. No signup, no watermarks.',
    metaTitle: 'PNG to JPG Converter – Free Online Image Converter',
    metaDesc: 'Convert PNG to JPG online for free. Fast, secure, and high quality. No registration required.',
    from: 'png', to: 'jpg',
    howItWorks: 'Upload your PNG file using the upload box above. Our server processes it using the Sharp library — the fastest image processing engine for Node.js. Your PNG is converted to a high-quality JPG and ready to download in seconds.',
    whyUse: 'JPG files are much smaller than PNG for photographs and complex images. Converting PNG to JPG is ideal when you need to reduce file size for web use, email attachments, or social media uploads without worrying about transparency.',
    faqs: [
      { q: 'Does PNG to JPG conversion lose quality?', a: 'JPG uses lossy compression, so some quality is lost compared to PNG. However, at 85% quality (our default), the difference is virtually invisible to the human eye. You can adjust the quality slider to balance file size vs quality.' },
      { q: 'Will I lose transparency when converting PNG to JPG?', a: 'Yes. JPG does not support transparency (alpha channels). Any transparent areas in your PNG will be filled with a white background during conversion. If transparency is important, consider converting to WEBP instead.' },
      { q: 'What is the maximum file size?', a: 'You can upload images up to 10MB in size. For larger files, consider compressing the image first.' },
      { q: 'Are my files stored permanently?', a: 'No. All uploaded and converted files are automatically deleted from our servers after 1 hour. We do not store, share, or use your images for any purpose.' },
      { q: 'Can I convert multiple PNGs to JPG at once?', a: 'Yes! Enable Batch Mode in the settings panel to upload multiple PNG files and convert them all at once. Download everything as a single ZIP file.' }
    ]
  },
  'jpg-to-png': {
    label: 'JPG to PNG Converter',
    h1: 'JPG to PNG Converter – Free Online',
    desc: 'Convert JPG images to PNG format. Lossless output with full quality preservation.',
    metaTitle: 'JPG to PNG Converter – Free Lossless Image Converter',
    metaDesc: 'Convert JPG to PNG online for free. Lossless PNG output. No watermarks, no registration.',
    from: 'jpg', to: 'png',
    howItWorks: 'Upload your JPG or JPEG file. Our tool converts it to PNG format using lossless compression. PNG output is ideal for graphics, screenshots, and images that need to be edited further without quality loss.',
    whyUse: 'PNG is a lossless format — perfect for graphics with text, logos, screenshots, or any image you plan to edit. Converting JPG to PNG lets you work with the image without further quality degradation on each save.',
    faqs: [
      { q: 'Will converting JPG to PNG improve quality?', a: 'No. Converting from JPG to PNG will not recover quality lost during JPG compression. However, it will prevent further quality loss on subsequent edits, as PNG is a lossless format.' },
      { q: 'Why are PNG files larger than JPG?', a: 'PNG uses lossless compression, which preserves every pixel of data. This results in larger file sizes but perfect quality. JPG achieves smaller sizes by discarding some image data.' },
      { q: 'Does PNG support transparency?', a: 'Yes! Unlike JPG, PNG fully supports transparency (alpha channels). If you need an image with a transparent background, PNG is the right format.' },
      { q: 'Is it free to convert JPG to PNG?', a: 'Completely free. No account, no credit card, no limits on conversions. Just upload and convert.' },
      { q: 'What JPG formats are supported?', a: 'We support .jpg and .jpeg file extensions, which are the same format. Both are fully supported.' }
    ]
  },
  'webp-to-jpg': {
    label: 'WEBP to JPG Converter',
    h1: 'WEBP to JPG Converter – Free Online',
    desc: 'Convert WEBP images to JPG for maximum compatibility with older software and devices.',
    metaTitle: 'WEBP to JPG Converter – Free Online WEBP Converter',
    metaDesc: 'Convert WEBP to JPG online for free. Instant conversion, high quality output. No signup needed.',
    from: 'webp', to: 'jpg',
    howItWorks: 'Upload your WEBP file. Our converter decodes the WEBP image (including animated WebP static frames) and outputs a high-quality JPG file compatible with all devices and software.',
    whyUse: 'WEBP is a modern format not supported by all image viewers, email clients, and legacy software. Converting to JPG ensures your images can be opened anywhere — from Windows Photo Viewer to social media platforms.',
    faqs: [
      { q: 'Why do I need to convert WEBP to JPG?', a: 'WEBP is a modern format primarily designed for web use. Many older applications, email clients, and devices do not support WEBP. Converting to JPG ensures universal compatibility.' },
      { q: 'Is WEBP better quality than JPG?', a: 'WEBP generally achieves similar quality to JPG at 25-35% smaller file sizes. However, JPG has near-universal support, making it the safer choice for sharing and compatibility.' },
      { q: 'Can I convert animated WEBP to JPG?', a: 'Yes, but only the first frame will be extracted for the JPG output, as JPG is a static image format. If you need animated output, consider GIF format instead.' },
      { q: 'Will the converted JPG have a watermark?', a: 'Never. Our tool never adds watermarks to converted images.' },
      { q: 'How many WEBP files can I convert at once?', a: 'With Batch Mode enabled, you can convert up to 20 WEBP files simultaneously and download them all in a ZIP archive.' }
    ]
  },
  'jpg-to-webp': {
    label: 'JPG to WEBP Converter',
    h1: 'JPG to WEBP Converter – Reduce File Size',
    desc: 'Convert JPG to WEBP to significantly reduce image file size for web use.',
    metaTitle: 'JPG to WEBP Converter – Reduce Image File Size by 30%',
    metaDesc: 'Convert JPG to WEBP online for free. Reduce file size by up to 35% with WEBP format. Perfect for web optimization.',
    from: 'jpg', to: 'webp',
    howItWorks: 'Upload your JPG file. We convert it to WEBP using Google\'s advanced compression algorithm via Sharp. The result is a significantly smaller file with equal or better visual quality — perfect for website performance optimization.',
    whyUse: 'WEBP images are 25-35% smaller than equivalent JPG files. Using WEBP on your website reduces bandwidth usage, improves page load times, and can boost your Google PageSpeed scores. All modern browsers support WEBP.',
    faqs: [
      { q: 'How much smaller will my WEBP file be?', a: 'On average, WEBP files are 25-35% smaller than equivalent JPG files at similar visual quality. The exact savings depend on the image content and quality settings.' },
      { q: 'Do all browsers support WEBP?', a: 'All modern browsers — Chrome, Firefox, Safari (v14+), Edge, and Opera — fully support WEBP. Over 95% of global web users can view WEBP images.' },
      { q: 'Should I use WEBP on my website?', a: 'Yes, WEBP is highly recommended for web use. It reduces bandwidth, improves Core Web Vitals scores, and provides better user experience. Google recommends WEBP for web images.' },
      { q: 'Does WEBP support transparency?', a: 'Yes! WEBP supports transparency (alpha channel) just like PNG, but with smaller file sizes. This makes it ideal for logos and graphics with transparent backgrounds.' },
      { q: 'Can I convert WEBP back to JPG later?', a: 'Yes, you can use our WEBP to JPG converter to convert back at any time. However, there may be minimal quality loss with each lossy conversion cycle.' }
    ]
  },
  'png-to-webp': {
    label: 'PNG to WEBP Converter',
    h1: 'PNG to WEBP Converter – Smaller Files, Same Quality',
    desc: 'Convert PNG images to WEBP format. Keep transparency while reducing file size dramatically.',
    metaTitle: 'PNG to WEBP Converter – Free Online Image Optimizer',
    metaDesc: 'Convert PNG to WEBP online for free. Preserve transparency while reducing file size by up to 50%. No signup.',
    from: 'png', to: 'webp',
    howItWorks: 'Upload your PNG file. Our server converts it to WEBP while preserving alpha channel (transparency). WEBP lossless mode is used for images requiring perfect quality, while lossy mode dramatically reduces file size.',
    whyUse: 'PNG files can be very large. WEBP can replace PNG with up to 50% smaller file sizes while preserving transparency. This is especially valuable for web graphics, logos, and icons where you need both quality and performance.',
    faqs: [
      { q: 'Does WEBP support transparency like PNG?', a: 'Yes. WEBP supports full alpha channel transparency, just like PNG. Your transparent backgrounds will be preserved perfectly during conversion.' },
      { q: 'How much smaller will the WEBP be compared to PNG?', a: 'WEBP lossless images are typically 26% smaller than PNG. WEBP lossy with quality settings can achieve even greater reductions of 50% or more.' },
      { q: 'Is PNG to WEBP conversion lossless?', a: 'You can choose. We default to lossy WEBP for maximum size savings. Enable the quality slider to adjust, or set quality to 100 for near-lossless output.' },
      { q: 'Is WEBP good for logos and icons?', a: 'Excellent. WEBP supports both lossless and lossy compression, transparency, and delivers smaller files than PNG. It\'s the ideal format for modern web graphics.' },
      { q: 'Can I use WEBP images on all websites?', a: 'WEBP is supported by all modern browsers. For older browser support, you can serve WEBP with a JPG/PNG fallback using the HTML <picture> element.' }
    ]
  },
  'image-compressor': {
    label: 'Image Compressor',
    h1: 'Free Image Compressor – Reduce File Size Online',
    desc: 'Compress JPG, PNG, and WEBP images online. Reduce file size by up to 80% without visible quality loss.',
    metaTitle: 'Free Image Compressor – Reduce Image File Size Online',
    metaDesc: 'Compress images online for free. Reduce JPG, PNG, WEBP file sizes by up to 80%. No quality loss, no watermarks.',
    from: null, to: null,
    howItWorks: 'Upload your image and our tool automatically applies aggressive compression using mozjpeg for JPGs and advanced PNG quantization. The result is a much smaller file with visually identical quality.',
    whyUse: 'Large images slow down websites and waste storage space. Compressing images improves page load speed, saves bandwidth, and can improve SEO rankings. Our tool applies optimal compression while maintaining visual quality.',
    faqs: [
      { q: 'How much can I compress an image?', a: 'Depending on the original image and format, you can typically achieve 40-80% file size reduction. Photographs compress much better than graphics or screenshots.' },
      { q: 'Will compression make my images look blurry?', a: 'Not at our default settings. We use advanced compression algorithms that reduce file size while maintaining visual quality. The difference is typically invisible at normal viewing distances.' },
      { q: 'What formats can I compress?', a: 'We support JPG, JPEG, PNG, WEBP, GIF, and BMP. Each format uses the most effective compression method available.' },
      { q: 'Can I compress multiple images at once?', a: 'Yes! Enable Batch Mode to upload and compress up to 20 images simultaneously. Download all compressed images in a ZIP file.' },
      { q: 'Is there a quality setting?', a: 'Yes. Use the Quality slider to choose between maximum compression (smaller file) and maximum quality (larger file). The default 75% quality setting provides an excellent balance.' }
    ]
  },
  'image-resizer': {
    label: 'Image Resizer',
    h1: 'Free Image Resizer – Resize Images Online',
    desc: 'Resize images to any dimension online for free. Supports all major image formats.',
    metaTitle: 'Free Image Resizer – Resize Images Online to Any Size',
    metaDesc: 'Resize images online for free. Set custom width and height for JPG, PNG, WEBP images. No signup required.',
    from: null, to: null,
    howItWorks: 'Upload your image, set the desired width and/or height in the Resize settings panel, and convert. Our tool resizes using Lanczos resampling for the highest quality output. Aspect ratio is preserved unless both dimensions are specified.',
    whyUse: 'Correctly sized images load faster, look better, and are accepted by platforms with size restrictions. Resizing before uploading to social media, email, or websites ensures optimal performance and presentation.',
    faqs: [
      { q: 'Will the aspect ratio be preserved?', a: 'Yes, by default. If you specify only width OR height, the other dimension is calculated automatically to maintain the original aspect ratio. Specify both dimensions to force a specific size.' },
      { q: 'Can I make an image larger?', a: 'Our tool prevents upscaling by default (withoutEnlargement: true) to avoid pixelation. To enlarge images, disable this option — but note that quality will decrease when enlarging beyond the original size.' },
      { q: 'What is the best format to resize to?', a: 'For photos, JPG or WEBP. For graphics with transparency, PNG or WEBP. WEBP gives the best file size for web use. JPG is most compatible.' },
      { q: 'Can I resize and convert at the same time?', a: 'Absolutely! Enable the Resize toggle, set your dimensions, choose an output format, and convert. Both operations happen simultaneously.' },
      { q: 'What units are used for dimensions?', a: 'All dimensions are in pixels (px). Enter the desired pixel dimensions in the Width and Height fields.' }
    ]
  }
};

const ALL_TOOLS = [
  { slug: 'png-to-jpg', icon: '🖼️', label: 'PNG to JPG', desc: 'Convert PNG to JPG for smaller file sizes and universal compatibility.' },
  { slug: 'jpg-to-png', icon: '📸', label: 'JPG to PNG', desc: 'Convert JPG to lossless PNG. Ideal for graphics and editing.' },
  { slug: 'webp-to-jpg', icon: '🔄', label: 'WEBP to JPG', desc: 'Convert modern WEBP images to widely-supported JPG format.' },
  { slug: 'jpg-to-webp', icon: '⚡', label: 'JPG to WEBP', desc: 'Reduce image file size by 30% with next-gen WEBP format.' },
  { slug: 'png-to-webp', icon: '✨', label: 'PNG to WEBP', desc: 'Keep transparency, reduce size. Perfect for web graphics.' },
  { slug: 'image-compressor', icon: '🗜️', label: 'Image Compressor', desc: 'Reduce image file size by up to 80% without visible quality loss.' },
  { slug: 'image-resizer', icon: '📐', label: 'Image Resizer', desc: 'Resize images to any pixel dimension with aspect ratio lock.' },
];

const QUICK_TOOLS = [
  { slug: 'png-to-jpg', icon: '🖼️', label: 'PNG→JPG' },
  { slug: 'jpg-to-png', icon: '📸', label: 'JPG→PNG' },
  { slug: 'webp-to-jpg', icon: '🔄', label: 'WEBP→JPG' },
  { slug: 'jpg-to-webp', icon: '⚡', label: 'JPG→WEBP' },
  { slug: 'png-to-webp', icon: '✨', label: 'PNG→WEBP' },
  { slug: 'image-compressor', icon: '🗜️', label: 'Compress' },
];

// ============================================================
// Alpine.js App State
// ============================================================

function appState() {
  return {
    // Navigation
    mobileMenu: false,
    currentTool: 'home',
    toolConfig: TOOL_CONFIGS.home,
    tools: QUICK_TOOLS,
    allTools: ALL_TOOLS,

    // Upload state
    isDragging: false,
    uploading: false,
    uploadedFiles: [],
    previewUrl: null,

    // Settings
    targetFormat: 'jpg',
    quality: 85,
    enableResize: false,
    resizeWidth: '',
    resizeHeight: '',
    compress: false,
    batchMode: false,

    // Conversion state
    converting: false,
    convertedFiles: [],
    convertedPreviewUrl: null,

    // UI
    errorMsg: '',
    openFaq: null,

    // ── Init ────────────────────────────────────────────────
    init() {
      const path = window.location.pathname.replace('/', '') || 'home';
      this.currentTool = path || 'home';
      this.toolConfig = TOOL_CONFIGS[this.currentTool] || TOOL_CONFIGS.home;

      // Apply SEO
      this.applySEO();

      // Pre-select format based on tool
      if (this.toolConfig.to) this.targetFormat = this.toolConfig.to;

      // Compressor defaults
      if (this.currentTool === 'image-compressor') {
        this.compress = true;
        this.quality = 75;
      }

      // Resizer defaults
      if (this.currentTool === 'image-resizer') {
        this.enableResize = true;
      }
    },

    applySEO() {
      const cfg = this.toolConfig;
      if (cfg.metaTitle) {
        document.getElementById('page-title').textContent = cfg.metaTitle;
        document.getElementById('og-title').setAttribute('content', cfg.metaTitle);
      }
      if (cfg.metaDesc) {
        document.getElementById('meta-desc').setAttribute('content', cfg.metaDesc);
        document.getElementById('og-desc').setAttribute('content', cfg.metaDesc);
      }
    },

    // ── File Handling ────────────────────────────────────────
    handleDrop(e) {
      this.isDragging = false;
      const files = Array.from(e.dataTransfer.files).filter(f => this.isValidFile(f));
      if (files.length > 0) this.uploadFiles(files);
    },

    handleFileSelect(e) {
      const files = Array.from(e.target.files).filter(f => this.isValidFile(f));
      if (files.length > 0) this.uploadFiles(files);
    },

    isValidFile(file) {
      const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp'];
      if (!allowed.includes(file.type)) {
        this.errorMsg = `"${file.name}" is not a supported format. Use PNG, JPG, WEBP, GIF, or BMP.`;
        return false;
      }
      if (file.size > 10 * 1024 * 1024) {
        this.errorMsg = `"${file.name}" exceeds the 10MB limit.`;
        return false;
      }
      this.errorMsg = '';
      return true;
    },

    async uploadFiles(files) {
      this.uploading = true;
      this.convertedFiles = [];
      this.convertedPreviewUrl = null;
      this.errorMsg = '';

      const filesToUpload = this.batchMode ? files : [files[0]];

      try {
        const formData = new FormData();
        if (this.batchMode) {
          filesToUpload.forEach(f => formData.append('images', f));
          const res = await fetch('/upload-batch', { method: 'POST', body: formData });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Upload failed');
          this.uploadedFiles = data.files;
        } else {
          formData.append('image', filesToUpload[0]);
          const res = await fetch('/upload', { method: 'POST', body: formData });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Upload failed');
          this.uploadedFiles = [data];
          // Create preview URL
          this.previewUrl = URL.createObjectURL(filesToUpload[0]);
        }
      } catch (err) {
        this.errorMsg = err.message;
      } finally {
        this.uploading = false;
      }
    },

    clearFiles() {
      this.uploadedFiles = [];
      this.previewUrl = null;
      this.convertedFiles = [];
      this.convertedPreviewUrl = null;
      this.errorMsg = '';
    },

    clearAll() {
      this.clearFiles();
    },

    // ── Conversion ───────────────────────────────────────────
    async convertImage() {
      if (this.uploadedFiles.length === 0) return;
      this.converting = true;
      this.errorMsg = '';
      this.convertedFiles = [];
      this.convertedPreviewUrl = null;

      try {
        if (this.batchMode) {
          await this.convertBatch();
        } else {
          await this.convertSingle();
        }
      } catch (err) {
        this.errorMsg = err.message;
      } finally {
        this.converting = false;
      }
    },

    async convertSingle() {
      const file = this.uploadedFiles[0];
      const payload = {
        filename: file.filename,
        format: this.targetFormat,
        quality: this.quality,
        compress: this.compress,
        width: this.enableResize && this.resizeWidth ? this.resizeWidth : null,
        height: this.enableResize && this.resizeHeight ? this.resizeHeight : null,
      };

      const res = await fetch('/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Conversion failed');

      this.convertedFiles = [data];

      // Fetch converted preview
      try {
        const previewRes = await fetch(`/download/${data.outputFilename}`);
        const blob = await previewRes.blob();
        this.convertedPreviewUrl = URL.createObjectURL(blob);
      } catch (_) {}
    },

    async convertBatch() {
      const filenames = this.uploadedFiles.map(f => f.filename);
      const payload = {
        files: filenames,
        format: this.targetFormat,
        quality: this.quality,
        compress: this.compress,
      };

      const res = await fetch('/convert-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Batch conversion failed');
      this.convertedFiles = data.results.filter(r => r.success);
      if (this.convertedFiles.length === 0) throw new Error('No files were converted successfully.');
    },

    async downloadZip() {
      const files = this.convertedFiles.map(f => f.outputFilename).join(',');
      window.location.href = `/download-zip?files=${encodeURIComponent(files)}`;
    },

    // ── Utilities ────────────────────────────────────────────
    formatBytes(bytes) {
      if (!bytes || bytes === 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    },
  };
}
