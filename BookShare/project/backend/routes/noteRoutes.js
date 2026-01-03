import express from 'express';
import multer from 'multer';
import Note from '../models/Note.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const note = new Note({
      title: req.body.title,
      description: req.body.description,
      semester: req.body.semester,
      subjectCode: req.body.subjectCode,
      subjectName: req.body.subjectName,
      filePath: req.file.path,
      uploadedBy: req.body.uploadedBy,
    });

    await note.save();
    res.json({ message: 'Note uploaded successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Upload failed' });
  }
});

router.get('/', async (req, res) => {
  const { semester, subjectCode } = req.query;
  let filter = {};

  if (semester) filter.semester = semester;
  if (subjectCode) filter.subjectCode = subjectCode;

  const notes = await Note.find(filter).sort({ createdAt: -1 });
  res.json(notes);
});

export default router;
