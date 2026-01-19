import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface Tour {
  id: string;
  title: string;
  location: string;
  image: string;
  description: string;
  date: string;
  status: 'upcoming' | 'completed';
  youtubeUrl?: string;
}

interface TourCardProps {
  tour: Tour;
}

const TourCard = ({ tour }: TourCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();

  const handleImageClick = () => {
    setIsFlipped(!isFlipped);
  };

  const handleAction = () => {
    if (tour.status === 'upcoming') {
      navigate('/contact');
    } else if (tour.youtubeUrl) {
      window.open(tour.youtubeUrl, '_blank');
    }
  };

  return (
    <div className="travel-card group">
      <div 
        className="relative aspect-[4/3] cursor-pointer overflow-hidden"
        onClick={handleImageClick}
      >
        <img
          src={tour.image}
          alt={tour.title}
          className={`h-full w-full object-cover transition-all duration-500 ${
            isFlipped ? 'blur-sm scale-105' : 'group-hover:scale-105'
          }`}
        />
        
        {/* Status Badge */}
        <div className="absolute right-3 top-3">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              tour.status === 'upcoming'
                ? 'bg-gradient-sky text-primary-foreground'
                : 'bg-gradient-forest text-secondary-foreground'
            }`}
          >
            {tour.status === 'upcoming' ? 'Upcoming' : 'Completed'}
          </span>
        </div>

        {/* Action Button on Image */}
        <div className="absolute bottom-3 left-3">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAction();
            }}
            size="sm"
            className={`${
              tour.status === 'upcoming'
                ? 'bg-gradient-forest hover:opacity-90'
                : 'bg-gradient-sunset hover:opacity-90'
            } text-primary-foreground border-none`}
          >
            {tour.status === 'upcoming' ? (
              <>
                <Users size={14} className="mr-1" />
                Join With Us
              </>
            ) : (
              <>
                <Play size={14} className="mr-1" />
                Watch
              </>
            )}
          </Button>
        </div>

        {/* Description Overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center bg-foreground/60 p-4 transition-opacity duration-300 ${
            isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <p className="text-center text-sm text-primary-foreground">
            {tour.description}
          </p>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
          {tour.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{tour.location}</p>
        <p className="mt-1 text-xs text-muted-foreground/70">{tour.date}</p>
      </div>
    </div>
  );
};

export default TourCard;
