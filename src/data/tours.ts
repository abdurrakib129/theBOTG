import coxsBazar from '@/assets/tours/coxs-bazar.jpg';
import sajekValley from '@/assets/tours/sajek-valley.jpg';
import sundarbans from '@/assets/tours/sundarban.jpg';
import saintMartins from '@/assets/tours/saint-martins.jpg';
import bandarban from '@/assets/tours/bandarban.jpg';
import sylhet from '@/assets/tours/sylhet.jpg';

import type { Tour } from '@/components/TourCard';

export const upcomingTours: Tour[] = [
  {
    id: '1',
    title: 'Cox\'s Bazar Beach Adventure',
    location: 'Cox\'s Bazar, Bangladesh',
    image: coxsBazar,
    description: 'Experience the world\'s longest natural sea beach! Enjoy sunrise views, beach activities, and local seafood delicacies.',
    date: 'March 15-18, 2026',
    status: 'upcoming',
  },
  {
    id: '2',
    title: 'Sajek Valley Cloud Hunt',
    location: 'Rangamati, Bangladesh',
    image: sajekValley,
    description: 'Witness the magical sea of clouds at Sajek! Trek through tribal villages and experience the serene hill beauty.',
    date: 'April 5-8, 2026',
    status: 'upcoming',
  },
  {
    id: '3',
    title: 'Sundarbans Wildlife Safari',
    location: 'Khulna, Bangladesh',
    image: sundarbans,
    description: 'Explore the largest mangrove forest and home of the Royal Bengal Tiger. Boat safari through mystical waterways.',
    date: 'May 10-14, 2026',
    status: 'upcoming',
  },
];

export const pastTours: Tour[] = [
  {
    id: '4',
    title: 'Saint Martin\'s Island Escape',
    location: 'Saint Martin\'s Island, Bangladesh',
    image: saintMartins,
    description: 'Our incredible journey to Bangladesh\'s only coral island! Crystal clear waters, coconut groves, and starry nights.',
    date: 'December 20-23, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
  {
    id: '5',
    title: 'Bandarban Hill Trek',
    location: 'Bandarban, Bangladesh',
    image: bandarban,
    description: 'Conquered the highest peaks of Bangladesh! Golden temples, waterfall hikes, and indigenous culture exploration.',
    date: 'November 8-12, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
  {
    id: '6',
    title: 'Sylhet Tea Garden Tour',
    location: 'Sylhet, Bangladesh',
    image: sylhet,
    description: 'Walked through endless tea gardens, visited Ratargul swamp forest, and experienced the hospitality of Sylhet.',
    date: 'October 1-4, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
];

// Additional past tours for "Show More" functionality
export const morePastTours: Tour[] = [
  {
    id: '7',
    title: 'Rangamati Lake Cruise',
    location: 'Rangamati, Bangladesh',
    image: sajekValley,
    description: 'Peaceful boat ride on Kaptai Lake, tribal village visits, and stunning sunset views from hanging bridge.',
    date: 'September 15-17, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
  {
    id: '8',
    title: 'Kuakata Sunrise Special',
    location: 'Kuakata, Bangladesh',
    image: coxsBazar,
    description: 'Witnessed both sunrise and sunset from the same beach! Rakhaine villages and local culture immersion.',
    date: 'August 20-22, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
  {
    id: '9',
    title: 'Nilgiri Mountain Camp',
    location: 'Bandarban, Bangladesh',
    image: bandarban,
    description: 'Camping at the highest resort of Bangladesh! Cloud touching experience and breathtaking valley views.',
    date: 'July 5-8, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
  {
    id: '10',
    title: 'Jaflong Adventure',
    location: 'Sylhet, Bangladesh',
    image: sylhet,
    description: 'Crystal clear waters meeting the Himalayas! Stone collection by Dawki river and zero-point exploration.',
    date: 'June 10-12, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
  {
    id: '11',
    title: 'Tanguar Haor Expedition',
    location: 'Sunamganj, Bangladesh',
    image: sundarbans,
    description: 'Boat camping in the wetlands! Bird watching, fishing with locals, and magical moonlit nights on water.',
    date: 'May 1-4, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
  {
    id: '12',
    title: 'Chittagong Hill Trail',
    location: 'Chittagong, Bangladesh',
    image: bandarban,
    description: 'Explored hidden waterfalls and ethnic villages. Street food crawl in the port city and heritage walk.',
    date: 'April 8-10, 2025',
    status: 'completed',
    youtubeUrl: 'https://youtu.be/-6DIaijyt08?si=uFgRlgsHLDtqLMI4',
  },
];
