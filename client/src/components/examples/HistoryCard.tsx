import HistoryCard from '../HistoryCard';

export default function HistoryCardExample() {
  return (
    <div className="space-y-4 max-w-sm">
      <HistoryCard
        id="1"
        imageUrl="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop"
        captionText="Mountain mornings hit different ⛰️ The crisp air, the stunning views, and the sense of peace that comes with being above the clouds."
        createdAt={new Date(Date.now() - 1000 * 60 * 30)}
        onClick={() => console.log('Card clicked')}
      />
      <HistoryCard
        id="2"
        imageUrl="https://images.unsplash.com/photo-1540206395-68808572332f?w=300&h=300&fit=crop"
        captionText="Coffee and contemplation ☕ Starting the day right with a warm cup and a moment of stillness."
        createdAt={new Date(Date.now() - 1000 * 60 * 60 * 2)}
        onClick={() => console.log('Card clicked')}
        isSelected={true}
      />
    </div>
  );
}
