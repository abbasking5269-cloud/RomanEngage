import CollectionCard from '../CollectionCard';
import techImage from '@assets/generated_images/Tech_accessories_collection_cae110dc.png';

export default function CollectionCardExample() {
  return (
    <div className="p-8 max-w-md">
      <CollectionCard
        title="Tech Accessories"
        image={techImage}
        itemCount={24}
        onClick={() => console.log('Collection clicked')}
      />
    </div>
  );
}
