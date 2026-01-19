import { Facebook, Instagram, Mail, Phone } from 'lucide-react';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  social: {
    facebook?: string;
    instagram?: string;
    whatsapp?: string;
    email?: string;
  };
}

interface TeamCardProps {
  member: TeamMember;
  delay?: number;
}

const TeamCard = ({ member, delay = 0 }: TeamCardProps) => {
  return (
    <div
      className="travel-card text-center opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      {/* Profile Image */}
      <div className="relative mx-auto -mt-0 overflow-hidden">
        <div className="aspect-square overflow-hidden">
          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          />
        </div>
        {/* Gradient Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-card to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-foreground">
          {member.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>

        {/* Social Links */}
        <div className="mt-4 flex justify-center gap-3">
          {member.social.facebook && (
            <a
              href={member.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          )}
          {member.social.instagram && (
            <a
              href={member.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all duration-200 hover:bg-gradient-sunset hover:text-primary-foreground hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
          )}
          {member.social.whatsapp && (
            <a
              href={member.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-secondary-foreground hover:scale-110"
              aria-label="WhatsApp"
            >
              <Phone size={18} />
            </a>
          )}
          {member.social.email && (
            <a
              href={`mailto:${member.social.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground hover:scale-110"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
