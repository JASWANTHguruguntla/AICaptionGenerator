import { useCallback, useState } from 'react';
import { CloudUpload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageUploadZoneProps {
  onImageSelect: (file: File, previewUrl: string) => void;
  previewUrl: string | null;
  onClear: () => void;
}

export default function ImageUploadZone({ onImageSelect, previewUrl, onClear }: ImageUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      onImageSelect(file, url);
    }
  }, [onImageSelect]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onImageSelect(file, url);
    }
  }, [onImageSelect]);

  if (previewUrl) {
    return (
      <div className="relative w-full">
        <img 
          src={previewUrl} 
          alt="Preview" 
          className="w-full max-h-[500px] object-contain rounded-lg"
          data-testid="img-preview"
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 right-2"
          onClick={onClear}
          data-testid="button-clear-image"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <div
      className={`border-2 border-dashed rounded-lg min-h-96 flex flex-col items-center justify-center gap-4 transition-colors hover-elevate ${
        isDragging ? 'border-primary bg-accent/20' : 'border-border'
      }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      data-testid="zone-upload"
    >
      <CloudUpload className="w-12 h-12 text-muted-foreground" />
      <div className="text-center">
        <p className="text-base font-medium text-foreground">
          Drag & drop your image or click to browse
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          JPG, PNG, or WebP
        </p>
      </div>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
        id="file-input"
        data-testid="input-file"
      />
      <Button asChild variant="outline" data-testid="button-browse">
        <label htmlFor="file-input" className="cursor-pointer">
          Browse Files
        </label>
      </Button>
    </div>
  );
}
