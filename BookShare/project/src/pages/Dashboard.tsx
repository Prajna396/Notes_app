import { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { BrowseNotes } from '../components/notes/BrowseNotes';
import { UploadNoteForm } from '../components/notes/UploadNoteForm';
import { AddSubjectModal } from '../components/notes/AddSubjectModal';

export function Dashboard() {
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleSubjectAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        onUploadClick={() => setShowUploadForm(true)}
        onAddSubjectClick={() => setShowAddSubject(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BrowseNotes key={refreshKey} />
      </main>

      {showUploadForm && (
        <UploadNoteForm
          onClose={() => setShowUploadForm(false)}
          onSuccess={handleUploadSuccess}
        />
      )}

      {showAddSubject && (
        <AddSubjectModal
          onClose={() => setShowAddSubject(false)}
          onSuccess={handleSubjectAdded}
        />
      )}
    </div>
  );
}
