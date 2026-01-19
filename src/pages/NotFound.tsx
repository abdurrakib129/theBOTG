import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="container px-4 text-center">
        <div className="animate-fade-in-up">
          {/* 404 Text */}
          <h1 className="font-display text-8xl sm:text-9xl font-bold text-gradient-sky mb-4">
            404
          </h1>
          
          {/* Message */}
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Oops! Lost in the wilderness?
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            The page you're looking for seems to have wandered off the beaten path. 
            Let's get you back on track!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-sky hover:opacity-90 text-primary-foreground"
            >
              <Link to="/">
                <Home size={18} className="mr-2" />
                Back to Home
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
            >
              <Link to="/tours">
                <ArrowLeft size={18} className="mr-2" />
                Explore Tours
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
