import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Upload, X, Image } from 'lucide-react';

interface Note {
  id: string;
  text: string;
  timestamp: Date;
}

interface Photo {
  id: string;
  url: string;
  name: string;
  timestamp: Date;
}

export const NotesSection = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [currentNote, setCurrentNote] = useState('');

  const addNote = () => {
    if (currentNote.trim()) {
      const note: Note = {
        id: Date.now().toString(),
        text: currentNote.trim(),
        timestamp: new Date()
      };
      setNotes(prev => [note, ...prev]);
      setCurrentNote('');
    }
  };

  const removeNote = (noteId: string) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const photo: Photo = {
              id: Date.now().toString() + Math.random(),
              url: e.target?.result as string,
              name: file.name,
              timestamp: new Date()
            };
            setPhotos(prev => [photo, ...prev]);
          };
          reader.readAsDataURL(file);
        }
      });
    }
  };

  const removePhoto = (photoId: string) => {
    setPhotos(prev => prev.filter(photo => photo.id !== photoId));
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-4">
      {/* Add Note */}
      <div className="space-y-2">
        <Label htmlFor="workout-note" className="text-sm font-medium">Daily Notes</Label>
        <Textarea
          id="workout-note"
          placeholder="How did your workout feel? Any thoughts about your day..."
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          className="bg-secondary border-wellness-border resize-none"
          rows={3}
        />
        <Button onClick={addNote} className="w-full" disabled={!currentNote.trim()}>
          Add Note
        </Button>
      </div>

      {/* Photo Upload */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Upload Photos</Label>
        <div className="border-2 border-dashed border-wellness-border rounded-lg p-4 text-center">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="hidden"
            id="photo-upload"
          />
          <label
            htmlFor="photo-upload"
            className="cursor-pointer flex flex-col items-center space-y-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Upload className="h-6 w-6" />
            <span className="text-sm">Upload progress photos or meals</span>
          </label>
        </div>
      </div>

      {/* Photos Grid */}
      {photos.length > 0 && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">Photos ({photos.length})</Label>
          <div className="grid grid-cols-2 gap-2">
            {photos.slice(0, 4).map((photo) => (
              <div key={photo.id} className="relative group">
                <img
                  src={photo.url}
                  alt={photo.name}
                  className="w-full h-20 object-cover rounded-lg border border-wellness-border"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removePhoto(photo.id)}
                >
                  <X className="h-3 w-3" />
                </Button>
                <div className="absolute bottom-1 left-1 bg-black/70 text-white text-xs px-1 rounded">
                  {formatTime(photo.timestamp)}
                </div>
              </div>
            ))}
          </div>
          {photos.length > 4 && (
            <p className="text-xs text-muted-foreground text-center">
              +{photos.length - 4} more photos
            </p>
          )}
        </div>
      )}

      {/* Notes List */}
      {notes.length > 0 && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">Recent Notes</Label>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {notes.map((note) => (
              <Card key={note.id} className="p-3 bg-secondary/50 border-wellness-border">
                <div className="flex justify-between items-start space-x-2">
                  <div className="flex-1">
                    <p className="text-sm">{note.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatTime(note.timestamp)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeNote(note.id)}
                    className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {notes.length === 0 && photos.length === 0 && (
        <div className="text-center py-6 text-muted-foreground">
          <Image className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">Start logging your wellness journey</p>
        </div>
      )}
    </div>
  );
};