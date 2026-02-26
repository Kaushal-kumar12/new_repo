import multer from 'multer';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`)
});

export const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }
});
