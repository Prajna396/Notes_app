import Note from '../models/Note.js';

/* ========== UPLOAD NOTE ========== */
export const uploadNote = async (req, res) => {
  try {
    const {
      title,
      description,
      semesterId,
      subjectId,
      uploadedBy,
      isApproved
    } = req.body;

    const note = new Note({
      title,
      description,
      semesterId,
      subjectId,
      uploadedBy,
      fileUrl: `/uploads/${req.file.filename}`,
      isApproved
    });

    await note.save();
    res.status(201).json({ message: 'Note uploaded', note });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ========== GET APPROVED NOTES ========== */
export const getApprovedNotes = async (req, res) => {
  try {
    const notes = await Note.find({ isApproved: true });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ========== APPROVE NOTE (OPTIONAL) ========== */
export const approveNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
