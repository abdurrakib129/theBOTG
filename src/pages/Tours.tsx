import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import TourCard from '@/components/TourCard';
import { upcomingTours, pastTours, morePastTours } from '@/data/tours';
import { Button } from '@/components/ui/button';

const Tours = () => {
  const [showMore, setShowMore] = useState(false);
  const [visibleMoreTours, setVisibleMoreTours] = useState(0);

  const handleShowMore = () => {
    if (!showMore) {
      setShowMore(true);
      setVisibleMoreTours(6);
    } else {
      setVisibleMoreTours((prev) => Math.min(prev + 6, morePastTours.length));
    }
  };

  const displayedMoreTours = morePastTours.slice(0, visibleMoreTours);
  const hasMoreToShow = visibleMoreTours < morePastTours.length;

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-muted/50 to-background">
        <div className="container px-4 text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4 animate-fade-in-up">
            Our Tours
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            Discover all our upcoming adventures and relive past journeys
          </p>
        </div>
      </section>

      {/* Upcoming Tours */}
      <section className="py-12">
        <div className="container px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-1 bg-gradient-sky rounded-full" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Upcoming Adventures
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingTours.map((tour, index) => (
              <div
                key={tour.id}
                className="opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <TourCard tour={tour} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Tours */}
      <section className="py-12 bg-muted/20">
        <div className="container px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-1 bg-gradient-forest rounded-full" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Past Journeys
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastTours.map((tour, index) => (
              <div
                key={tour.id}
                className="opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <TourCard tour={tour} />
              </div>
            ))}
          </div>

          {/* More Past Tours */}
          {showMore && displayedMoreTours.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {displayedMoreTours.map((tour, index) => (
                <div
                  key={tour.id}
                  className="opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <TourCard tour={tour} />
                </div>
              ))}
            </div>
          )}

          {/* Show More Button */}
          {(!showMore || hasMoreToShow) && (
            <div className="text-center mt-10">
              <Button
                onClick={handleShowMore}
                size="lg"
                className="bg-gradient-forest hover:opacity-90 text-secondary-foreground px-8"
              >
                Show More
                <ChevronDown size={18} className="ml-2" />
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Tours;
