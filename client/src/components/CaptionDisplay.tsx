import { useState } from 'react';
import { Copy, RotateCw, Check, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface CaptionDisplayProps {
  caption: string;
  hashtags: string;
  onRegenerate: () => void;
  onSave: () => void;
  isRegenerating?: boolean;
  isSaving?: boolean;
  onCaptionEdit?: (newCaption: string) => void;
  onHashtagsEdit?: (newHashtags: string) => void;
}

export default function CaptionDisplay({
  caption,
  hashtags,
  onRegenerate,
  onSave,
  isRegenerating = false,
  isSaving = false,
  onCaptionEdit,
  onHashtagsEdit,
}: CaptionDisplayProps) {
  const [isEditingCaption, setIsEditingCaption] = useState(false);
  const [isEditingHashtags, setIsEditingHashtags] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedHashtags, setCopiedHashtags] = useState(false);
  const { toast } = useToast();

  const handleCopyCaption = async () => {
    await navigator.clipboard.writeText(caption);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
    toast({
      title: "Copied!",
      description: "Caption copied to clipboard",
    });
  };

  const handleCopyHashtags = async () => {
    await navigator.clipboard.writeText(hashtags);
    setCopiedHashtags(true);
    setTimeout(() => setCopiedHashtags(false), 2000);
    toast({
      title: "Copied!",
      description: "Hashtags copied to clipboard",
    });
  };

  return (
    <Card className="w-full" data-testid="card-caption-display">
      <CardHeader>
        <CardTitle className="text-xl">Generated Caption</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label className="text-sm font-medium">Caption</label>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleCopyCaption}
              data-testid="button-copy-caption"
            >
              {copiedCaption ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>
          {isEditingCaption ? (
            <Textarea
              value={caption}
              onChange={(e) => onCaptionEdit?.(e.target.value)}
              onBlur={() => setIsEditingCaption(false)}
              className="font-mono text-sm leading-relaxed min-h-32 resize-vertical"
              autoFocus
              data-testid="textarea-caption"
            />
          ) : (
            <div
              onClick={() => setIsEditingCaption(true)}
              className="p-4 rounded-lg bg-muted/50 cursor-text hover-elevate"
              data-testid="text-caption"
            >
              <p className="font-mono text-sm leading-relaxed whitespace-pre-wrap">
                {caption}
              </p>
            </div>
          )}
        </div>

        <div className="h-px bg-border" />

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label className="text-sm font-medium">Hashtags</label>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleCopyHashtags}
              data-testid="button-copy-hashtags"
            >
              {copiedHashtags ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>
          {isEditingHashtags ? (
            <Textarea
              value={hashtags}
              onChange={(e) => onHashtagsEdit?.(e.target.value)}
              onBlur={() => setIsEditingHashtags(false)}
              className="font-mono text-xs min-h-24 resize-vertical"
              autoFocus
              data-testid="textarea-hashtags"
            />
          ) : (
            <div
              onClick={() => setIsEditingHashtags(true)}
              className="p-4 rounded-lg bg-muted/50 cursor-text hover-elevate"
              data-testid="text-hashtags"
            >
              <p className="font-mono text-xs leading-relaxed">
                {hashtags}
              </p>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap items-center gap-2">
        <Button
          onClick={onRegenerate}
          disabled={isRegenerating}
          variant="outline"
          data-testid="button-regenerate"
        >
          <RotateCw className={`w-4 h-4 mr-2 ${isRegenerating ? 'animate-spin' : ''}`} />
          Regenerate
        </Button>
        <Button
          onClick={onSave}
          disabled={isSaving}
          data-testid="button-save"
        >
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
      </CardFooter>
    </Card>
  );
}
