import SmartImage from './SmartImage';
import Reveal from './Reveal';

export default function DestinationCard({ destination, onSelect }) {
  const d = destination;
  return (
    <Reveal
      className="dest-card"
      data-name={d.name.toLowerCase()}
      data-country={d.country.toLowerCase()}
      data-cat={d.category}
      onClick={() => onSelect(d)}
      role="button"
      tabIndex={0}
    >
      <SmartImage
        src={d.image}
        fallbackSrc={d.fallbackImage}
        alt={`${d.name}, ${d.country}`}
        className="dest-card-img"
        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
      />
      <div className="dest-card-overlay"></div>
      <div className="dest-card-info">
        <p className="dest-card-country">{d.country}</p>
        <h3 className="dest-card-name">{d.name}</h3>
        <span className="dest-card-tag">{d.tag}</span>
      </div>
    </Reveal>
  );
}
