const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const archiver = require('archiver');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure directories exist
['uploads', 'converted'].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp'];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error('Invalid file type. Only PNG, JPG, JPEG, WEBP, GIF, BMP allowed.'), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

app.use(express.static('public'));
app.use(express.json());

// Serve tool pages
const toolPages = ['png-to-jpg', 'jpg-to-png', 'webp-to-jpg', 'jpg-to-webp', 'png-to-webp', 'image-compressor', 'image-resizer'];
toolPages.forEach(tool => {
  app.get(`/${tool}`, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
});

// Upload single image
app.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const metadata = await sharp(req.file.path).metadata();
    res.json({
      success: true,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      width: metadata.width,
      height: metadata.height,
      format: metadata.format
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload multiple images (batch)
app.post('/upload-batch', upload.array('images', 20), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) return res.status(400).json({ error: 'No files uploaded' });
    const files = await Promise.all(req.files.map(async f => {
      const meta = await sharp(f.path).metadata();
      return { filename: f.filename, originalName: f.originalname, size: f.size, width: meta.width, height: meta.height, format: meta.format };
    }));
    res.json({ success: true, files });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Convert single image
app.post('/convert', async (req, res) => {
  const { filename, format, quality, width, height, compress } = req.body;
  if (!filename || !format) return res.status(400).json({ error: 'Missing filename or format' });

  const inputPath = path.join(__dirname, 'uploads', path.basename(filename));
  if (!fs.existsSync(inputPath)) return res.status(404).json({ error: 'File not found' });

  const outputFilename = path.basename(filename, path.extname(filename)) + '.' + format;
  const outputPath = path.join(__dirname, 'converted', outputFilename);

  try {
    let pipeline = sharp(inputPath);

    // Resize if dimensions provided
    if (width || height) {
      pipeline = pipeline.resize(
        width ? parseInt(width) : null,
        height ? parseInt(height) : null,
        { fit: 'inside', withoutEnlargement: true }
      );
    }

    const q = quality ? parseInt(quality) : (compress ? 75 : 85);

    switch (format) {
      case 'jpg':
      case 'jpeg':
        pipeline = pipeline.jpeg({ quality: q, mozjpeg: true });
        break;
      case 'png':
        pipeline = pipeline.png({ compressionLevel: compress ? 9 : 6 });
        break;
      case 'webp':
        pipeline = pipeline.webp({ quality: q });
        break;
      case 'gif':
        pipeline = pipeline.gif();
        break;
      case 'bmp':
        pipeline = pipeline.bmp();
        break;
      default:
        return res.status(400).json({ error: 'Unsupported format' });
    }

    await pipeline.toFile(outputPath);

    const inputStats = fs.statSync(inputPath);
    const outputStats = fs.statSync(outputPath);
    const outputMeta = await sharp(outputPath).metadata();

    // Delete upload after conversion
    fs.unlink(inputPath, () => {});

    res.json({
      success: true,
      outputFilename,
      originalSize: inputStats.size,
      convertedSize: outputStats.size,
      width: outputMeta.width,
      height: outputMeta.height,
      savings: Math.round((1 - outputStats.size / inputStats.size) * 100)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Batch convert
app.post('/convert-batch', async (req, res) => {
  const { files, format, quality, compress } = req.body;
  if (!files || !Array.isArray(files) || !format) return res.status(400).json({ error: 'Missing files or format' });

  const results = [];
  for (const filename of files) {
    const inputPath = path.join(__dirname, 'uploads', path.basename(filename));
    if (!fs.existsSync(inputPath)) continue;

    const outputFilename = path.basename(filename, path.extname(filename)) + '.' + format;
    const outputPath = path.join(__dirname, 'converted', outputFilename);

    try {
      let pipeline = sharp(inputPath);
      const q = quality ? parseInt(quality) : (compress ? 75 : 85);
      switch (format) {
        case 'jpg': case 'jpeg': pipeline = pipeline.jpeg({ quality: q, mozjpeg: true }); break;
        case 'png': pipeline = pipeline.png({ compressionLevel: 6 }); break;
        case 'webp': pipeline = pipeline.webp({ quality: q }); break;
      }
      await pipeline.toFile(outputPath);
      const inStat = fs.statSync(inputPath);
      const outStat = fs.statSync(outputPath);
      fs.unlink(inputPath, () => {});
      results.push({ outputFilename, originalSize: inStat.size, convertedSize: outStat.size, success: true });
    } catch (e) {
      results.push({ filename, error: e.message, success: false });
    }
  }

  res.json({ success: true, results });
});

// Download ZIP for batch
app.get('/download-zip', (req, res) => {
  const files = req.query.files ? req.query.files.split(',') : [];
  if (files.length === 0) return res.status(400).json({ error: 'No files specified' });

  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', 'attachment; filename=converted-images.zip');

  const archive = archiver('zip', { zlib: { level: 9 } });
  archive.pipe(res);

  files.forEach(f => {
    const filePath = path.join(__dirname, 'converted', path.basename(f));
    if (fs.existsSync(filePath)) archive.file(filePath, { name: path.basename(f) });
  });

  archive.finalize();
  archive.on('end', () => {
    files.forEach(f => {
      const fp = path.join(__dirname, 'converted', path.basename(f));
      fs.unlink(fp, () => {});
    });
  });
});

// Download single file
app.get('/download/:file', (req, res) => {
  const filePath = path.join(__dirname, 'converted', path.basename(req.params.file));
  if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'File not found' });

  res.download(filePath, req.params.file, err => {
    if (!err) fs.unlink(filePath, () => {});
  });
});

// Cleanup old files (older than 1 hour)
setInterval(() => {
  ['uploads', 'converted'].forEach(dir => {
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).forEach(file => {
      const fp = path.join(dir, file);
      const stat = fs.statSync(fp);
      if (Date.now() - stat.mtimeMs > 3600000) fs.unlink(fp, () => {});
    });
  });
}, 30 * 60 * 1000);

app.listen(PORT, () => console.log(`🚀 Image Converter running on http://localhost:${PORT}`));
