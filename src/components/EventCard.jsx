import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, ArrowUpRight } from 'lucide-react';
import EventCountdown from './EventCountdown';

const images = {
  Technical: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85',
  Workshop: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85',
  Hackathon: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=85',
  Cultural: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85',
  Sports: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=85',
  Entrepreneurship: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85',
};
const fallbackImage = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85';

function EventCard({ event }) {
  return <article className="event-card">
    <Link to={`/events/${event.id}`} className="event-card-image-link" aria-label={`View ${event.title}`}>
      <img className="event-card-image" src={event.image || images[event.category] || fallbackImage} alt={`${event.category} event`} loading="lazy" onError={(e) => { e.currentTarget.src = fallbackImage; }} />
      <span className="image-category">{event.category}</span>
    </Link>
    <div className="event-card-body">
      <div className="event-card-date"><CalendarDays size={15} /> {new Date(`${event.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
      <h3>{event.title}</h3>
      <p className="event-description">{event.description.length > 112 ? `${event.description.slice(0, 112)}...` : event.description}</p>
      <div className="event-card-location"><MapPin size={15} /> {event.venue}</div>
      <div className="card-countdown-label">Starts in</div>
      <EventCountdown date={event.date} compact />
      <Link to={`/events/${event.id}`} className="card-link">Explore event <ArrowUpRight size={16} /></Link>
    </div>
  </article>;
}
export default EventCard;
