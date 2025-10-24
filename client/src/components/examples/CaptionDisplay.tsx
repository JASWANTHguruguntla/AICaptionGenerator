import CaptionDisplay from '../CaptionDisplay';
import { useState } from 'react';

export default function CaptionDisplayExample() {
  const [caption, setCaption] = useState("Sunset vibes and golden skies ✨\n\nThere's something magical about watching the day fade into night. The sky painted in hues of orange and pink, each moment more breathtaking than the last. Nature's own masterpiece, right before our eyes.\n\nDouble-tap if sunsets are your favorite! 🌅");
  const [hashtags, setHashtags] = useState("#SunsetLovers #NaturePhotography #GoldenHour #SkyPorn #BeautifulDestinations #TravelGram #Wanderlust #InstaGood #PicOfTheDay #NatureLover #SunsetChaser #EveningVibes");

  return (
    <CaptionDisplay
      caption={caption}
      hashtags={hashtags}
      onRegenerate={() => console.log('Regenerate clicked')}
      onSave={() => console.log('Save clicked')}
      onCaptionEdit={setCaption}
      onHashtagsEdit={setHashtags}
    />
  );
}
