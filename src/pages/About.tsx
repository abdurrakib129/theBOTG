import { Target, Compass } from 'lucide-react';
import TeamCard from '@/components/TeamCard';
import { teamMembers } from '@/data/team';

const About = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-muted/50 to-background">
        <div className="container px-4 text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4 animate-fade-in-up">
            About Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            Get to know the passionate travelers behind Brother On The Globe
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto">
            {/* Mission */}
            <div className="travel-card p-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-sky text-primary-foreground">
                  <Target size={24} />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">Our Mission</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                At Brother On The Globe, our mission is to inspire wanderlust and showcase the breathtaking beauty of Bangladesh to the world. We believe that travel is not just about visiting new places, but about immersing oneself in diverse cultures, connecting with nature, and creating memories that last a lifetime.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Through our YouTube channel and social media presence, we aim to document authentic travel experiences that encourage others to step out of their comfort zones and explore the hidden gems of our beautiful country. We are committed to responsible tourism, supporting local communities, and promoting sustainable travel practices.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Our goal is to build a community of like-minded travelers who share our passion for adventure and discovery. Whether you're an experienced traveler or planning your first trip, we want to be your trusted companion on this incredible journey.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="travel-card p-8 text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}>
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-sunset text-primary-foreground">
                  <Compass size={24} />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">Our Values</h2>
              </div>
              <div className="grid sm:grid-cols-3 gap-6 mt-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Authenticity</h3>
                  <p className="text-sm text-muted-foreground">We share genuine experiences without filters, showing both the highs and challenges of travel.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Community</h3>
                  <p className="text-sm text-muted-foreground">We believe in the power of connection and building lasting relationships with our viewers.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Adventure</h3>
                  <p className="text-sm text-muted-foreground">We embrace the unknown and encourage everyone to seek new experiences beyond their comfort zone.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Meet The Team
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The passionate individuals behind every adventure, every frame, and every story
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <TeamCard
                key={member.id}
                member={member}
                delay={index * 150}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
