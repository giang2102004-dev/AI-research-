// The GreenCompute team, shown in "Meet the team" on the home page.
// photo: a 4:5 portrait in /public/team. face: where the face sits in that photo (fractions of width and height),
// used to frame the round photo on each card.
export type Member = {
  name: string;
  nationality: string;
  major: string;
  university: string;
  photo: string;
  face: [number, number];
  bio: string;
  linkedin: string;
};

export const TEAM: Member[] = [
  {
    name: 'Le Nguyen Huong Giang',
    nationality: 'Vietnam',
    major: 'Business Administration',
    university: 'International University – Vietnam National University HCMC',
    photo: '/team-giang.webp',
    face: [0.47, 0.27],
    linkedin: 'https://www.linkedin.com/in/le-nguyen-huong-giang-b0a783247/',
    bio: 'Le Nguyen Huong Giang is a final-year Business Administration student at International University – Vietnam National University HCMC (VNU-HCMC) with hands-on experience and a strong passion for driving sustainability for society and communities. Combining a business foundation with an interdisciplinary interest in the Sustainable Development Goals (SDGs), policy context and data-driven solutions, she focuses on turning sustainability principles into practical, community-centered impact.',
  },
  {
    name: 'Indah Kalila Zia',
    nationality: 'Indonesia',
    major: 'International Relations',
    university: 'Islamic State University of Sunan Ampel Surabaya',
    photo: '/team-indah.webp',
    face: [0.51, 0.27],
    linkedin: 'https://www.linkedin.com/in/indahkalilaz/',
    bio: 'Indah Kalila Zia is a final-year International Relations undergraduate student from Indonesia, currently undertaking an exchange semester at the International Master Program of Agriculture, National Chung Hsing University (NCHU), Taiwan, under the New Southbound Policy Elite Study Program (NSPESP). Her academic interests include humanitarian issues and the Sustainable Development Goals (SDGs). She is currently exploring Taiwan’s New Southbound Policy through academic research, with a particular interest in its institutional development and regional engagement.',
  },
  {
    name: 'Regan I. Santiago',
    nationality: 'The Philippines',
    major: 'Industrial Engineering',
    university: 'Bulacan State University',
    photo: '/team-regan.webp',
    face: [0.51, 0.17],
    linkedin: 'https://www.linkedin.com/in/rs221998/',
    bio: 'Regan Ignacio Santiago is an industrial engineer, Certified DFSS Green Belt, and Master of Public Administration candidate at Bulacan State University. Currently an Environmental Engineering exchange scholar at National Chung Hsing University, he led the design and build of the GreenCompute website and interactive application to turn complex infrastructure data into clear, actionable insights.',
  },
];

export const CONTACT = {
  name: 'Le Nguyen Huong Giang',
  phone: '0901 004 606',
  tel: '+84901004606',
};
