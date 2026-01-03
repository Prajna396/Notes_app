import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  title: String,
  description: String,
  semester: String,
  subjectCode: String,
  subjectName: String,
  filePath: String,
  uploadedBy: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Note', noteSchema);
