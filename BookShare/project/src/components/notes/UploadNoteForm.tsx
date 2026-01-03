import { useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { extractTextFromPDF } from '../../utils/pdfTextExtractor';
import { predictSubject } from '../../utils/subjectPrediction';

const SEMESTERS = [
  { value: '1', label: 'Semester 1' },
  { value: '2', label: 'Semester 2' },
  { value: '3', label: 'Semester 3' },
  { value: '4', label: 'Semester 4' },
  { value: '5', label: 'Semester 5' },
  { value: '6', label: 'Semester 6' },
  { value: '7', label: 'Semester 7' },
  { value: '8', label: 'Semester 8' },
];

const SUBJECTS_BY_SEMESTER: Record<
  string,
  { value: string; label: string }[]
> = {
  '1': [
    { value: 'M1', label: 'Mathematics I' },
    { value: 'PHY', label: 'Physics' },
    { value: 'CHEM', label: 'Chemistry' },
  ],
  '2': [
    { value: 'M2', label: 'Mathematics II' },
    { value: 'BEE', label: 'Basic Electrical Engineering' },
    { value: 'PPS', label: 'Programming for Problem Solving' },
  ],
  '3': [
    { value: 'DS', label: 'Data Structures' },
    { value: 'DLD', label: 'Digital Logic Design' },
    { value: 'OOPS', label: 'OOPS with Java' },
  ],
  '4': [
    { value: 'DBMS', label: 'Database Management Systems' },
    { value: 'OS', label: 'Operating Systems' },
    { value: 'CN', label: 'Computer Networks' },
  ],
  '5': [
    { value: 'SE', label: 'Software Engineering' },
    { value: 'WT', label: 'Web Technologies' },
    { value: 'AI', label: 'Artificial Intelligence' },
  ],
  '6': [
    { value: 'ML', label: 'Machine Learning' },
    { value: 'CD', label: 'Compiler Design' },
    { value: 'DAA', label: 'Design & Analysis of Algorithms' },
  ],
  '7': [
    { value: 'IOT', label: 'Internet of Things' },
    { value: 'CLOUD', label: 'Cloud Computing' },
    { value: 'BD', label: 'Big Data Analytics' },
  ],
  '8': [
    { value: 'PROJECT', label: 'Major Project' },
    { value: 'SEMINAR', label: 'Seminar' },
  ],
};

export function UploadNoteForm({ onClose, onSuccess }: any) {
  const { user } = useAuth();

  const [semester, setSemester] = useState('');
  const [subjectList, setSubjectList] = useState<
    { value: string; label: string }[]
  >([]);
  const [subject, setSubject] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  /* ✅ Semester change → reset subject */
  const handleSemesterChange = (value: string) => {
    setSemester(value);
    setSubject('');
    setSubjectList(SUBJECTS_BY_SEMESTER[value] || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file || !user || !semester || !subject || !title) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      /* 1️⃣ Validate PDF content */
      const extractedText = await extractTextFromPDF(file);
      const isValid = predictSubject(extractedText, subject);

      if (!isValid) {
        setError('PDF content does not match selected subject');
        setLoading(false);
        return;
      }

      /* 2️⃣ Prepare FormData */
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('semester', semester);
      formData.append('subject', subject);
      formData.append('uploadedBy', user.id);
      formData.append('file', file);

      /* 3️⃣ Upload to backend */
      const response = await axios.post(
        "http://localhost:5000/api/notes/upload",
        formData
      );

    console.log("Upload response:", response.data);

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      setError('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg w-full max-w-xl">
        <div className="flex justify-between mb-4">
          <h2 className="text-lg font-bold">Upload Notes</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {error && <p className="text-red-600 mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            className="border p-2 w-full"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            className="border p-2 w-full"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {/* Semester */}
          <select
            className="border p-2 w-full"
            value={semester}
            onChange={(e) => handleSemesterChange(e.target.value)}
            required
          >
            <option value="">Select Semester</option>
            {SEMESTERS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>

          {/* Subject */}
          <select
            className="border p-2 w-full"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          >
            <option value="">Select Subject</option>
            {subjectList.map((sub) => (
              <option key={sub.value} value={sub.value}>
                {sub.label}
              </option>
            ))}
          </select>

          {/* PDF */}
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            required
          />

          <button
            disabled={loading}
            className="bg-blue-600 text-white p-2 w-full rounded"
          >
            {loading ? 'Uploading...' : 'Upload Note'}
          </button>
        </form>
      </div>
    </div>
  );
}
