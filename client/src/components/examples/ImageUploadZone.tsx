import ImageUploadZone from '../ImageUploadZone';
import { useState } from 'react';

export default function ImageUploadZoneExample() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  return (
    <ImageUploadZone
      onImageSelect={(file, url) => {
        console.log('Image selected:', file.name);
        setPreviewUrl(url);
      }}
      previewUrl={previewUrl}
      onClear={() => setPreviewUrl(null)}
    />
  );
}
