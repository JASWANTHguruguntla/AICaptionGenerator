import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import ImageUploadZone from '@/components/ImageUploadZone';
import CaptionDisplay from '@/components/CaptionDisplay';
import HistoryCard from '@/components/HistoryCard';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import EmptyState from '@/components/EmptyState';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCaption, setGeneratedCaption] = useState<string | null>(null);
  const [generatedHashtags, setGeneratedHashtags] = useState<string | null>(null);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null);

  const mockHistory = [
    {
      id: '1',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
      captionText: "Mountain mornings hit different ⛰️\n\nThe crisp air, the stunning views, and the sense of peace that comes with being above the clouds. This is what living feels like.\n\nTag someone who needs a mountain escape! 🏔️",
      hashtags: '#MountainLife #NatureLovers #HikingAdventures #MountainViews #OutdoorLife #AdventureTime #NaturePhotography #MountainMorning #GetOutside #ExploreMore',
      createdAt: new Date(Date.now() - 1000 * 60 * 30),
    },
    {
      id: '2',
      imageUrl: 'https://images.unsplash.com/photo-1540206395-68808572332f?w=300&h=300&fit=crop',
      captionText: "Coffee and contemplation ☕\n\nStarting the day right with a warm cup and a moment of stillness. Sometimes the best mornings are the quiet ones.\n\nWhat's your go-to morning ritual? Let me know below! 👇",
      hashtags: '#CoffeeLover #MorningVibes #CoffeeTime #MorningRitual #CoffeeAddict #CozyMorning #SimplePleasures #CoffeeGram #MorningCoffee #CafeLife',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    },
    {
      id: '3',
      imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=300&fit=crop',
      captionText: "Lost in the wilderness 🌲\n\nWhere the trees are tall and the worries are small. Nature has a way of putting everything into perspective.\n\nDouble-tap if you're craving a forest escape! 💚",
      hashtags: '#ForestVibes #NatureEscape #WoodlandWalks #ForestLife #NatureLover #TreeHugger #IntoTheWild #NatureTherapy #ForestBathing #WildernessAdventure',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    },
  ];

  const handleImageSelect = (file: File, url: string) => {
    setSelectedFile(file);
    setPreviewUrl(url);
    setGeneratedCaption(null);
    setGeneratedHashtags(null);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setGeneratedCaption(null);
    setGeneratedHashtags(null);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedCaption(
        "Sunset vibes and golden skies ✨\n\nThere's something magical about watching the day fade into night. The sky painted in hues of orange and pink, each moment more breathtaking than the last. Nature's own masterpiece, right before our eyes.\n\nDouble-tap if sunsets are your favorite! 🌅"
      );
      setGeneratedHashtags(
        '#SunsetLovers #NaturePhotography #GoldenHour #SkyPorn #BeautifulDestinations #TravelGram #Wanderlust #InstaGood #PicOfTheDay #NatureLover #SunsetChaser #EveningVibes'
      );
      setIsGenerating(false);
    }, 2000);
  };

  const handleRegenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedCaption(
        "Chasing light at golden hour 🌇\n\nWhen the sun dips low and the world glows warm. Every sunset is proof that endings can be beautiful too.\n\nWhat's your favorite time of day? Comment below! 💬"
      );
      setGeneratedHashtags(
        '#GoldenHourMagic #SunsetMagic #NatureGram #SkyLovers #TravelTheWorld #BeautifulSunset #NatureAddict #PhotoOfTheDay #InstaTravel #SunsetPorn'
      );
      setIsGenerating(false);
    }, 2000);
  };

  const handleSave = () => {
    console.log('Saving caption...');
  };

  const handleHistoryClick = (item: typeof mockHistory[0]) => {
    setSelectedHistoryId(item.id);
    setPreviewUrl(item.imageUrl);
    setGeneratedCaption(item.captionText);
    setGeneratedHashtags(item.hashtags);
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

            {previewUrl && !generatedCaption && !isGenerating && (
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

            {isGenerating && <LoadingSkeleton />}

            {generatedCaption && generatedHashtags && !isGenerating && (
              <CaptionDisplay
                caption={generatedCaption}
                hashtags={generatedHashtags}
                onRegenerate={handleRegenerate}
                onSave={handleSave}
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
          {mockHistory.length > 0 ? (
            <div className="p-4 space-y-3">
              {mockHistory.map((item) => (
                <HistoryCard
                  key={item.id}
                  id={item.id}
                  imageUrl={item.imageUrl}
                  captionText={item.captionText}
                  createdAt={item.createdAt}
                  onClick={() => handleHistoryClick(item)}
                  isSelected={selectedHistoryId === item.id}
                />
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
