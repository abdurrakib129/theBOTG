import { Youtube } from 'lucide-react';

interface SocialEmbedProps {
  type: 'facebook' | 'youtube';
  title: string;
  videoId?: string;
}

const SocialEmbed = ({ type, title, videoId }: SocialEmbedProps) => {
  // Default to playlist if no videoId provided
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}`
    : 'https://www.youtube.com/embed/videoseries?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf';
  return (
    <div className="travel-card overflow-hidden">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Youtube size={20} className="text-[#FF0000]" />
          <h3 className="font-semibold text-foreground">{title}</h3>
        </div>
      </div>
      
      <div className="aspect-video bg-muted">
        <iframe
          src={embedUrl}
          className="h-full w-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title}
        />
      </div>
    </div>
  );
};

export default SocialEmbed;
