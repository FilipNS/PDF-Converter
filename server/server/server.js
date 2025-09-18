/*// server.js
import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import cors from "cors";
import sharp from "sharp";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

// Setup __dirname za ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// CORS konfiguracija
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:5174']
}));

app.use(express.json());

const UPLOAD_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR);
  console.log('📁 Created uploads directory');
}

// Multer za upload sa file type validacijom
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safe = file.originalname
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9._-]/g, "");
    cb(null, `${Date.now()}-${safe}`);
  }
});

const upload = multer({ 
  storage, 
  limits: { fileSize: 200 * 1024 * 1024 }, // 200MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /\.(pdf|png|jpe?g|txt|docx?)$/i;
    const isValidType = allowedTypes.test(file.originalname);
    
    if (isValidType) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed: PDF, PNG, JPG, JPEG, TXT, DOC, DOCX'));
    }
  }
});

// Helper da briše fajl
function safeUnlink(p) {
  try {
    if (fs.existsSync(p)) {
      fs.unlinkSync(p);
      console.log(`🗑️  Cleaned up: ${path.basename(p)}`);
    }
  } catch (e) {
    console.warn("⚠️  Cleanup failed:", e.message);
  }
}

// Helper da učita PDF u PDFDocument
async function loadPdfDoc(filePath) {
  const data = await fs.promises.readFile(filePath);
  const doc = await PDFDocument.load(data);
  return doc;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    availableEndpoints: [
      'GET /api/health',
      'POST /api/convert',
      'POST /api/merge',
      'POST /api/split', 
      'POST /api/compress',
      'POST /api/watermark',
      'POST /api/rotate'
    ]
  });
});

// --- Ruta za konverzije i operacije ---
app.post("/api/convert", upload.single("file"), async (req, res) => {
  const startTime = Date.now();
  const { conversionType, quality } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  if (!conversionType) {
    safeUnlink(file.path);
    return res.status(400).json({ error: "conversionType is required" });
  }

  console.log(`🔄 Starting conversion: ${conversionType} for file: ${file.originalname}`);

  const inputPath = file.path;
  const basename = path.parse(file.filename).name;
  let outputPath;

  try {
    switch (conversionType) {
      case "png-to-jpg":
        console.log('🖼️  Converting PNG to JPG...');
        outputPath = path.join(UPLOAD_DIR, `${basename}-converted.jpg`);
        await sharp(inputPath)
          .jpeg({ 
            quality: parseInt(quality) || 90,
            progressive: true
          })
          .toFile(outputPath);
        break;

      case "jpg-to-png":
        console.log('🖼️  Converting JPG to PNG...');
        outputPath = path.join(UPLOAD_DIR, `${basename}-converted.png`);
        await sharp(inputPath)
          .png({ 
            compressionLevel: 6,
            progressive: true
          })
          .toFile(outputPath);
        break;

      case "word-to-pdf":
        console.log('📄 Word to PDF conversion requested...');
        // Za Word to PDF trebate LibreOffice ili slični alat
        // Ovo je placeholder implementacija
        return res.status(501).json({ 
          error: "Word to PDF conversion requires LibreOffice installation",
          suggestion: "Please install LibreOffice and configure the conversion path",
          supportedConversions: ["png-to-jpg", "jpg-to-png", "pdf operations"]
        });

      case "pdf-to-word":
        console.log('📄 PDF to Word conversion requested...');
        return res.status(501).json({ 
          error: "PDF to Word conversion requires external tools",
          suggestion: "This feature requires additional PDF processing libraries",
          supportedConversions: ["png-to-jpg", "jpg-to-png", "pdf operations"]
        });

      case "pdf-to-text":
        console.log('📄 PDF to Text extraction...');
        // Jednostavna text ekstraktacija iz PDF-a
        const pdfDoc = await loadPdfDoc(inputPath);
        const pageCount = pdfDoc.getPageCount();
        
        // PDF-lib ne podržava text extraction direktno
        // Trebate dodatnu biblioteku kao pdf2pic ili pdf-parse
        safeUnlink(inputPath);
        return res.json({
          text: `Text extraction from PDF is not fully implemented. This PDF has ${pageCount} pages.`,
          pages: pageCount,
          processingTime: `${Date.now() - startTime}ms`,
          note: "For full text extraction, additional libraries are required"
        });

      default:
        safeUnlink(inputPath);
        return res.status(400).json({ 
          error: "Unsupported conversionType",
          supportedTypes: [
            "png-to-jpg", 
            "jpg-to-png",
            "pdf-to-text",
            "word-to-pdf (requires LibreOffice)",
            "pdf-to-word (requires external tools)"
          ]
        });
    }

    const processingTime = Date.now() - startTime;
    console.log(`✅ Conversion completed in ${processingTime}ms`);

    // Pošalji fajl nazad za download
    res.download(outputPath, path.basename(outputPath), (err) => {
      safeUnlink(inputPath);
      safeUnlink(outputPath);
      
      if (err) {
        console.error("❌ Download error:", err.message);
      } else {
        console.log(`📥 File downloaded successfully: ${path.basename(outputPath)}`);
      }
    });

  } catch (err) {
    const processingTime = Date.now() - startTime;
    console.error(`❌ Conversion failed after ${processingTime}ms:`, err.message);
    
    safeUnlink(inputPath);
    if (outputPath) safeUnlink(outputPath);
    
    res.status(500).json({ 
      error: "Conversion failed", 
      details: err.message,
      processingTime: `${processingTime}ms`
    });
  }
});

// Merge PDF
app.post("/api/merge", upload.array("files", 10), async (req, res) => {
  const files = req.files;
  if (!files || files.length < 2) {
    return res.status(400).json({ error: "At least two PDF files required for merge" });
  }
  
  console.log(`🔄 Merging ${files.length} PDF files...`);
  
  try {
    const mergedPdf = await PDFDocument.create();
    
    for (const f of files) {
      const doc = await loadPdfDoc(f.path);
      const copiedPages = await mergedPdf.copyPages(doc, doc.getPageIndices());
      copiedPages.forEach((p) => mergedPdf.addPage(p));
    }
    
    const mergedBytes = await mergedPdf.save();
    const outName = `merged-${Date.now()}.pdf`;
    const outPath = path.join(UPLOAD_DIR, outName);
    await fs.promises.writeFile(outPath, mergedBytes);

    console.log(`✅ PDF merge completed: ${outName}`);

    res.download(outPath, outName, (err) => {
      // cleanup
      files.forEach((f) => safeUnlink(f.path));
      safeUnlink(outPath);
      if (err) console.error("❌ Merge download error", err);
    });
    
  } catch (err) {
    console.error("❌ Merge error", err);
    files.forEach((f) => safeUnlink(f.path));
    res.status(500).json({ error: "PDF merge failed", details: err.message });
  }
});

// Split PDF (by page ranges)
app.post("/api/split", upload.single("file"), async (req, res) => {
  const { ranges } = req.body; // očekuj npr "1-3,5,8-10"
  const file = req.file;
  
  if (!file || !ranges) {
    return res.status(400).json({ error: "File and ranges are required" });
  }

  console.log(`🔄 Splitting PDF by ranges: ${ranges}`);

  try {
    const doc = await loadPdfDoc(file.path);
    const splitRanges = ranges.split(",").map(r => r.trim());
    const basename = path.parse(file.filename).name;

    if (splitRanges.length === 1) {
      // Jedan range - direktan download
      const r = splitRanges[0];
      let [start, end] = r.split("-").map(x => parseInt(x));
      if (isNaN(start)) throw new Error("Invalid range format");
      if (isNaN(end)) end = start;
      
      const newPdf = await PDFDocument.create();
      for (let i = start - 1; i < end && i < doc.getPageCount(); i++) {
        const [page] = await newPdf.copyPages(doc, [i]);
        newPdf.addPage(page);
      }
      
      const bytes = await newPdf.save();
      const outName = `split-${basename}-pages-${r}.pdf`;
      const outPath = path.join(UPLOAD_DIR, outName);
      await fs.promises.writeFile(outPath, bytes);

      res.download(outPath, outName, (err) => {
        safeUnlink(file.path);
        safeUnlink(outPath);
        if (err) console.error("❌ Split download error", err);
      });
    } else {
      // Više range-ova - treba ZIP
      res.status(501).json({ 
        error: "Multiple range split requires ZIP packaging",
        suggestion: "Please specify only one range (e.g., '1-5') or install archiver package for multi-file output"
      });
    }
    
  } catch (err) {
    console.error("❌ Split error", err);
    safeUnlink(file.path);
    res.status(500).json({ error: "PDF split failed", details: err.message });
  }
});

// Compress PDF (placeholder - stvarna kompresija zahteva ghostscript)
app.post("/api/compress", upload.single("file"), async (req, res) => {
  const file = req.file;
  if (!file) {
    return res.status(400).json({ error: "File required" });
  }
  
  console.log(`🔄 Compressing PDF: ${file.originalname}`);
  
  try {
    // Placeholder - vraća originalni fajl
    // Za stvarnu kompresiju trebate ghostscript ili slične alate
    const doc = await loadPdfDoc(file.path);
    const pageCount = doc.getPageCount();
    const originalSize = fs.statSync(file.path).size;
    
    console.log(`ℹ️  PDF has ${pageCount} pages, size: ${(originalSize/1024/1024).toFixed(2)}MB`);
    
    res.download(file.path, `compressed-${file.originalname}`, (err) => {
      safeUnlink(file.path);
      if (err) console.error("❌ Compress download error", err);
    });
    
  } catch (err) {
    console.error("❌ Compress error", err);
    safeUnlink(file.path);
    res.status(500).json({ error: "PDF compression failed", details: err.message });
  }
});

// Watermark (dodavanje teksta watermark)
app.post("/api/watermark", upload.single("file"), async (req, res) => {
  const { text = "WATERMARK", fontSize = 24, opacity = 0.5 } = req.body;
  const file = req.file;
  
  if (!file) {
    return res.status(400).json({ error: "File required" });
  }
  
  console.log(`🔄 Adding watermark "${text}" to PDF...`);
  
  try {
    const pdfDoc = await loadPdfDoc(file.path);
    const pages = pdfDoc.getPages();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    
    for (const page of pages) {
      const { width, height } = page.getSize();
      
      page.drawText(text, {
        x: width / 2 - (fontSize * text.length) / 4,
        y: height / 2,
        size: parseInt(fontSize),
        font,
        color: rgb(0.75, 0.75, 0.75),
        opacity: parseFloat(opacity),
      });
    }

    const pdfBytes = await pdfDoc.save();
    const basename = path.parse(file.filename).name;
    const outName = `watermark-${basename}-${Date.now()}.pdf`;
    const outPath = path.join(UPLOAD_DIR, outName);
    await fs.promises.writeFile(outPath, pdfBytes);

    console.log(`✅ Watermark added successfully`);

    res.download(outPath, outName, (err) => {
      safeUnlink(file.path);
      safeUnlink(outPath);
      if (err) console.error("❌ Watermark download error", err);
    });
    
  } catch (err) {
    console.error("❌ Watermark error", err);
    safeUnlink(file.path);
    res.status(500).json({ error: "Watermark failed", details: err.message });
  }
});

// Rotate PDF
app.post("/api/rotate", upload.single("file"), async (req, res) => {
  const { angle = 90 } = req.body;
  const file = req.file;
  
  if (!file) {
    return res.status(400).json({ error: "File required" });
  }
  
  console.log(`🔄 Rotating PDF by ${angle} degrees...`);
  
  try {
    const pdfDoc = await loadPdfDoc(file.path);
    const pages = pdfDoc.getPages();

    const angleInRadians = (parseInt(angle) * Math.PI) / 180;
    
    for (const page of pages) {
      const currentRotation = page.getRotation().angle || 0;
      page.setRotation({ angle: currentRotation + angleInRadians });
    }

    const pdfBytes = await pdfDoc.save();
    const basename = path.parse(file.filename).name;
    const outName = `rotated-${basename}-${Date.now()}.pdf`;
    const outPath = path.join(UPLOAD_DIR, outName);
    await fs.promises.writeFile(outPath, pdfBytes);

    console.log(`✅ PDF rotated successfully`);

    res.download(outPath, outName, (err) => {
      safeUnlink(file.path);
      safeUnlink(outPath);
      if (err) console.error("❌ Rotate download error", err);
    });
    
  } catch (err) {
    console.error("❌ Rotate error", err);
    safeUnlink(file.path);
    res.status(500).json({ error: "PDF rotation failed", details: err.message });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('🚨 Server error:', error.message);
  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ error: 'File too large. Maximum size is 200MB.' });
    }
    return res.status(400).json({ error: error.message });
  }
  
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    availableEndpoints: [
      'GET /api/health',
      'POST /api/convert', 
      'POST /api/merge',
      'POST /api/split',
      'POST /api/compress',
      'POST /api/watermark',
      'POST /api/rotate'
    ]
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🔄 SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🔄 SIGINT received, shutting down gracefully');
  process.exit(0);
});


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ PDF Tools server running at http://localhost:${PORT}`);
  console.log(`📁 Upload directory: ${UPLOAD_DIR}`);
  console.log(`🔧 Available endpoints: /api/health, /api/convert, /api/merge, /api/split, /api/compress, /api/watermark, /api/rotate`);
});
*/

import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import paymentRoutes from "./routes/payments.js";
import convertRoutes from "./routes/convert.js";
import profileRoutes from "./routes/profile.js";

import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(cors());
app.use(express.json());

// rute
app.use("/api/auth", authRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/convert", convertRoutes);
app.use("/api/profile", profileRoutes);

// global error handler
app.use(errorHandler);

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`✅ Server radi na http://localhost:${PORT}`)
);
