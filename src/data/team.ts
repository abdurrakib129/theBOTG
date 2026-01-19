import founder from '@/assets/team/founder.jpg';
import editor from '@/assets/team/editor.jpg';
import cameraman from '@/assets/team/cameraman.jpg';

import type { TeamMember } from '@/components/TeamCard';

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Abdur Rashid',
    role: 'Founder',
    image: founder,
    social: {
      facebook: 'https://www.facebook.com/consulateboyrasel',
      instagram: 'https://instagram.com/consulateboyrasel',
      whatsapp: 'https://wa.link/1h746r',
      email: 'rakibraihan129@gmail.com',
    },
  },
  {
    id: '2',
    name: 'Akash Ahmed',
    role: 'Editor',
    image: editor,
    social: {
      facebook: 'https://www.facebook.com/profile.php?id=61581490980248',
      instagram: 'https://instagram.com/consulateboyrasel',
      whatsapp: 'https://wa.link/1h746r',
      email: 'rakibraihan129@gmail.com',
    },
  },
  {
    id: '3',
    name: 'Rasib Islam',
    role: 'Camera Man',
    image: cameraman,
    social: {
      facebook: 'https://www.facebook.com/rashib.islam.116552',
      instagram: 'https://instagram.com/consulateboyrasel',
      whatsapp: 'https://wa.link/1h746r',
      email: 'rakibraihan129@gmail.com',
    },
  },
];
