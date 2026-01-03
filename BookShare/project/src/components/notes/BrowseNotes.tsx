import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { Semester, Subject, NoteWithDetails } from '../../types';
import { NoteCard } from './NoteCard';

export function BrowseNotes() {
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [notes, setNotes] = useState<NoteWithDetails[]>([]);

  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  // 🔹 NEW: separate typing & submitted search
  const [tempSearch, setTempSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(true);

  /* ===================== LOAD SEMESTERS ===================== */
  useEffect(() => {
    loadSemesters();
  }, []);

  /* ===================== LOAD SUBJECTS ===================== */
  useEffect(() => {
    if (selectedSemester) {
      loadSubjects(selectedSemester);
    } else {
      setSubjects([]);
      setSelectedSubject('');
    }
  }, [selectedSemester]);

  /* ===================== LOAD NOTES ===================== */
  // ❗ Search is NOT included here
  useEffect(() => {
    loadNotes();
  }, [selectedSubject]);

  const loadSemesters = async () => {
    const { data } = await supabase
      .from('semesters')
      .select('*')
      .order('display_order');

    if (data) setSemesters(data);
  };

  const loadSubjects = async (semesterId: string) => {
    const { data } = await supabase
      .from('subjects')
      .select('*')
      .eq('semester_id', semesterId)
      .order('name');

    if (data) setSubjects(data);
  };

  const loadNotes = async () => {
  setLoading(true);

  // ❗ Don't load until subject is selected
  if (selectedSemester && !selectedSubject) {
    setNotes([]);
    setLoading(false);
    return;
  }

  let url = 'http://localhost:5000/api/notes';

  if (selectedSemester && selectedSubject) {
    url += `?semester=${selectedSemester}&subjectCode=${selectedSubject}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  setNotes(data);
  setLoading(false);
};


  /* ===================== SEARCH BUTTON ===================== */
  const handleSearch = () => {
    setSearchQuery(tempSearch);
    loadNotes();
  };

  const handleDownload = (noteId: string) => {
    setNotes(notes.map(note =>
      note.id === noteId
        ? { ...note, download_count: note.download_count + 1 }
        : note
    ));
  };

  return (
    <div className="space-y-6">
      {/* ===================== FILTER CARD ===================== */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-800">Filter Notes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* ===================== SEARCH ===================== */}
        

          {/* ===================== SEMESTER ===================== */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Semester
            </label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Semesters</option>
              {semesters.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* ===================== SUBJECT ===================== */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              disabled={!selectedSemester}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            >
              <option value="">All Subjects</option>
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

              <button
                onClick={handleSearch}
                className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Search
              </button>


        </div>
      </div>

      {/* ===================== RESULTS ===================== */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading notes...</p>
        </div>
      ) : notes.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">No notes found</p>
          <p className="text-gray-500 mt-2">
            Try adjusting filters or search again
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onDownload={handleDownload}
            />
          ))}
        </div>
      )}
    </div>
  );
}
