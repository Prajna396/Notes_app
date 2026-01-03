import { Download, FileText, Calendar, User } from 'lucide-react';
import { useState } from 'react';

interface NoteCardProps {
  note: any;
}

export function NoteCard({ note }: NoteCardProps) {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-3 mb-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <FileText className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-lg">{note.title}</h3>
          <p className="text-sm text-gray-600">
            {note.subjectName} ({note.subjectCode})
          </p>
        </div>
      </div>

      {note.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {note.description}
        </p>
      )}

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <User className="w-4 h-4" />
          <span>{note.uploadedBy || 'Unknown'}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(note.createdAt)}</span>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-200">
        <a
          href={`http://localhost:5000/${note.filePath}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Download className="w-4 h-4" />
          Download
        </a>
      </div>
    </div>
  );
}
