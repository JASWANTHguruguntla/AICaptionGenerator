import { useState } from 'react';
import { Sparkles, Trash2 } from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import ImageUploadZone from '@/components/ImageUploadZone';
import CaptionDisplay from '@/components/CaptionDisplay';
import HistoryCard from '@/components/HistoryCard';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import EmptyState from '@/components/EmptyState';
import ThemeToggle from '@/components/ThemeToggle';
import { apiRequest, queryClient } from '@/lib/queryClient';
import type { Caption } from '@shared/schema';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedCaption, setGeneratedCaption] = useState<string | null>(null);
  const [generatedHashtags, setGeneratedHashtags] = useState<string | null>(null);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null);
  const [currentCaptionId, setCurrentCaptionId] = useState<string | null>(null);
  const { toast } = useToast();

  const { data: history = [] } = useQuery<Caption[]>({
    queryKey: ['/api/captions'],
  });

  const generateMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      
      const response = await fetch('/api/generate-caption', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate caption');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      setGeneratedCaption(data.caption);
      setGeneratedHashtags(data.hashtags);
      setCurrentCaptionId(null);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate caption",
        variant: "destructive",
      });
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!previewUrl || !generatedCaption || !generatedHashtags) {
        throw new Error('Missing required data');
      }

      const res = await apiRequest('POST', '/api/captions', {
        imageUrl: previewUrl,
        captionText: generatedCaption,
        hashtags: generatedHashtags,
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/captions'] });
      setCurrentCaptionId(data.id);
      toast({
        title: "Saved!",
        description: "Caption saved to history",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to save caption",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/captions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/captions'] });
      if (selectedHistoryId === currentCaptionId) {
        setSelectedHistoryId(null);
        setGeneratedCaption(null);
        setGeneratedHashtags(null);
        setPreviewUrl(null);
        setCurrentCaptionId(null);
      }
      toast({
        title: "Deleted",
        description: "Caption removed from history",
      });
    },
  });

  const handleImageSelect = (file: File, url: string) => {
    setSelectedFile(file);
    setPreviewUrl(url);
    setGeneratedCaption(null);
    setGeneratedHashtags(null);
    setSelectedHistoryId(null);
    setCurrentCaptionId(null);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setGeneratedCaption(null);
    setGeneratedHashtags(null);
    setSelectedHistoryId(null);
    setCurrentCaptionId(null);
  };

  const handleGenerate = () => {
    if (selectedFile) {
      generateMutation.mutate(selectedFile);
    }
  };

  const handleRegenerate = () => {
    if (selectedFile) {
      generateMutation.mutate(selectedFile);
    }
  };

  const handleSave = () => {
    saveMutation.mutate();
  };

  const handleHistoryClick = (item: Caption) => {
    setSelectedHistoryId(item.id);
    setPreviewUrl(item.imageUrl);
    setGeneratedCaption(item.captionText);
    setGeneratedHashtags(item.hashtags);
    setCurrentCaptionId(item.id);
    setSelectedFile(null);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this caption?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="flex h-screen w-full">
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold" data-testid="text-app-title">
              Caption Generator
            </h1>
          </div>
          <ThemeToggle />
        </header>

        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <ImageUploadZone
              onImageSelect={handleImageSelect}
              previewUrl={previewUrl}
              onClear={handleClearImage}
            />

            {previewUrl && !generatedCaption && !generateMutation.isPending && (
              <Button
                onClick={handleGenerate}
                size="lg"
                className="w-full"
                data-testid="button-generate"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Caption
              </Button>
            )}

            {generateMutation.isPending && <LoadingSkeleton />}

            {generatedCaption && generatedHashtags && !generateMutation.isPending && (
              <CaptionDisplay
                caption={generatedCaption}
                hashtags={generatedHashtags}
                onRegenerate={handleRegenerate}
                onSave={handleSave}
                isRegenerating={generateMutation.isPending}
                isSaving={saveMutation.isPending}
                onCaptionEdit={setGeneratedCaption}
                onHashtagsEdit={setGeneratedHashtags}
              />
            )}
          </div>
        </main>
      </div>

      <aside className="w-96 border-l flex flex-col bg-card">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold" data-testid="text-history-title">
            Caption History
          </h2>
        </div>
        <ScrollArea className="flex-1">
          {history.length > 0 ? (
            <div className="p-4 space-y-3">
              {history.map((item) => (
                <div key={item.id} className="relative group">
                  <HistoryCard
                    id={item.id}
                    imageUrl={item.imageUrl}
                    captionText={item.captionText}
                    createdAt={new Date(item.createdAt)}
                    onClick={() => handleHistoryClick(item)}
                    isSelected={selectedHistoryId === item.id}
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => handleDelete(item.id, e)}
                    data-testid={`button-delete-${item.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No captions yet"
              description="Upload your first image to generate captions and build your caption library"
            />
          )}
        </ScrollArea>
      </aside>
    </div>
  );
}
