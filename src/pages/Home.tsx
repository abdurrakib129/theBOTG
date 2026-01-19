import TourCard from '@/components/TourCard';
import SocialEmbed from '@/components/SocialEmbed';
import { upcomingTours, pastTours } from '@/data/tours';
import teamImage from '@/assets/team.png';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={teamImage}
            alt="Travel Team"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container text-center px-4 py-20">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
            Welcome to
            <span className="block mt-2 text-highlight">Brother On The Globe</span>
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/90 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Explore the beauty of Bangladesh with us. Join our adventures, watch our journeys, and become part of our travel family.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-300">
            <a
              href="#tours"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-gradient-sky text-primary-foreground font-semibold transition-all duration-300 hover:scale-105 hover:shadow-elevated"
            >
              Explore Tours
            </a>
            <a
              href="#social"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full glass-effect text-primary-foreground font-semibold border border-primary-foreground/30 transition-all duration-300 hover:scale-105"
            >
              Subscribe Us
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-2">
            <div className="w-1 h-2 rounded-full bg-primary-foreground/50" />
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="social" className="py-16 bg-muted/30">
        <div className="container px-4">
          {/* Animated Text */}
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Stay Connected
            </h2>
            <div className="flex items-center justify-center text-lg font-medium">
              <span className="text-gradient-forest animate-pulse-slow">Subscribe Us</span>
            </div>
          </div>

          {/* Social Embeds - Mobile/Tablet: Single, Desktop: Double */}
          <div className="max-w-5xl mx-auto">
            {/* Mobile and Tablet View - Single Video */}
            <div className="md:hidden animate-slide-in-right">
              <SocialEmbed type="youtube" title="YouTube Channel" videoId="gpmU23WnLi8" />
            </div>

            {/* Desktop View - Double Videos */}
            <div className="hidden md:grid md:grid-cols-2 gap-6">
              <div className="animate-slide-in-left">
                <SocialEmbed type="youtube" title="Beauty of Bandarban" videoId="6KMiCl-BgJ4" />
              </div>
              <div className="animate-slide-in-right">
                <SocialEmbed type="youtube" title="The Great Sada-pathor" videoId="gcL79iHKP18" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tours Preview Section */}
      <section id="tours" className="py-16">
        <div className="container px-4">
          {/* Upcoming Tours */}
          <div className="mb-16">
            <h2 className="font-display text-3xl font-bold text-foreground mb-2 text-center">
              Upcoming Adventures
            </h2>
            <p className="text-muted-foreground text-center mb-8">
              Join us on our next exciting journey
            </p>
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

          {/* Past Tours */}
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-2 text-center">
              Past Journeys
            </h2>
            <p className="text-muted-foreground text-center mb-8">
              Relive our completed adventures
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastTours.map((tour, index) => (
                <div
                  key={tour.id}
                  className="opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100 + 300}ms`, animationFillMode: 'forwards' }}
                >
                  <TourCard tour={tour} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
