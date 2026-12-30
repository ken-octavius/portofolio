export const profile = {
  name: 'Muhammad Kenzie Oktavian',
  firstName: 'Kenzie',
  displayName: 'Kenzie Oktavian',
  school: 'SMK Negeri 1 Sragi',
  major: 'Teknik Komputer dan Jaringan',
  kicker: 'NETWORKING ENTHUSIAST',
  tagline: 'Interested in networking, Linux, and IT infrastructure.',
  email: 'm.kenzie.oktavian@gmail.com',
  location: 'Pekalongan, Jawa Tengah, Indonesia',
  githubUrl: 'https://github.com/ken-octavius',
  githubLabel: 'github.com/ken-octavius',
  youtubeUrl: 'https://youtube.com/@ken4k7?si=CoIeY9MU3fQk7TYb',
};

export const navigation = [
  { name: 'Home', href: '/', key: 'home' },
  { name: 'About', href: '/about', key: 'about' },
  { name: 'Contact', href: '/contact', key: 'contact' },
] as const;

export const about = {
  eyebrow: '01 — ABOUT',
  heading: "Hi, I'm Ken.",
  intro:
    "I'm a Computer and Network Engineering student at SMK Negeri 1 Sragi (2025 — present), based in Pekalongan, Central Java. I explore computer networking, Linux systems, MikroTik, Cisco topologies, and cybersecurity fundamentals through school coursework and hands-on home labs.",
  skillsEyebrow: '02 — SKILLS',
  skillsHeading: 'Skills & Technologies',
  skillCards: [
    {
      name: 'Networking',
      icon: 'network',
      description: 'Core computer networking protocols, addressing, and router configuration.',
      tags: ['IPv4', 'Subnetting', 'Routing', 'ARP', 'DNS', 'DHCP', 'TCP/UDP', 'MikroTik', 'Cisco Packet Tracer'],
    },
    {
      name: 'Linux & Server',
      icon: 'terminal',
      description: 'Command-line administration, permissions, process management, and system logs.',
      tags: ['Linux CLI', 'Ubuntu', 'Kali Linux', 'Permissions', 'Processes', 'System Logs', 'Troubleshooting'],
    },
    {
      name: 'Security',
      icon: 'shield',
      description: 'Cybersecurity fundamentals, defensive monitoring, and structured threat concepts.',
      tags: ['CIA Triad', 'Threat Actors', 'Threat Intelligence', 'Cyber Kill Chain', 'MITRE ATT&CK', 'Blue Team'],
    },
    {
      name: 'Devices & Tools',
      icon: 'layers',
      description: 'Everyday tools for simulating topologies, configuring routers, and documenting labs.',
      tags: ['RouterOS', 'Winbox', 'NAT & Firewall', 'Wireless', 'Packet Tracer', 'Switching', 'Git & GitHub'],
    },
  ],
};

export const contact = {
  eyebrow: '01 — CONTACT',
  heading: "Let's connect.",
  subtitle: 'Have a question about networking, Linux, or want to collaborate on a project? Feel free to send a message.',
  reachEyebrow: '02 — REACH ME',
  topics: ['Collaboration', 'Networking or Linux', 'Sharing knowledge', 'Just saying hello'],
};
