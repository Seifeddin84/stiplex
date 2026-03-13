export type Reference = {
  id: string;
  author: string;
  year: number;
  title: string;
  journal?: string;
  publisher?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  url?: string;
  doi?: string;
};

export const bibliography: Record<string, Reference> = {
  freeman1987: {
    id: 'freeman1987',
    author: 'Freeman, C.',
    year: 1987,
    title: 'Technology Policy and Economic Performance: Lessons from Japan',
    publisher: 'Pinter',
  },
  lundvall2010: {
    id: 'lundvall2010',
    author: 'Lundvall, B.Å. (Ed.)',
    year: 2010,
    title: 'National Systems of Innovation: Towards a Theory of Innovation and Interactive Learning',
    publisher: 'Pinter',
  },
  nelson1993: {
    id: 'nelson1993',
    author: 'Nelson, R. (Ed.)',
    year: 1993,
    title: 'National Innovation Systems: A Comparative Analysis',
    publisher: 'Oxford University Press',
  },
  cooke1992: {
    id: 'cooke1992',
    author: 'Cooke, P.',
    year: 1992,
    title: 'Regional Innovation Systems: Competitive Regulation in the New Europe',
    journal: 'Geoforum',
    volume: '23',
    issue: '3',
    pages: '365–382',
  },
  asheim2005: {
    id: 'asheim2005',
    author: 'Asheim, B.T. & Gertler, M.S.',
    year: 2005,
    title: 'The Geography of Innovation: Regional Innovation Systems',
    publisher: 'Oxford University Press',
  },
  schumpeter1942: {
    id: 'schumpeter1942',
    author: 'Schumpeter, J.A.',
    year: 1942,
    title: 'Capitalism, Socialism and Democracy',
    publisher: 'Harper & Row',
  },
  nelson1982: {
    id: 'nelson1982',
    author: 'Nelson, R. & Winter, S.',
    year: 1982,
    title: 'An Evolutionary Theory of Economic Change',
    publisher: 'Harvard University Press',
  },
  dosi1982: {
    id: 'dosi1982',
    author: 'Dosi, G.',
    year: 1982,
    title: 'Technological Paradigms and Technological Trajectories',
    journal: 'Research Policy',
    volume: '11',
    issue: '3',
    pages: '147–162',
  },
  cohen1990: {
    id: 'cohen1990',
    author: 'Cohen, W.M. & Levinthal, D.A.',
    year: 1990,
    title: 'Absorptive Capacity: A New Perspective on Learning and Innovation',
    journal: 'Administrative Science Quarterly',
    volume: '35',
    issue: '1',
    pages: '128–152',
  },
  malerba2002: {
    id: 'malerba2002',
    author: 'Malerba, F.',
    year: 2002,
    title: 'Sectoral Systems of Innovation and Production',
    journal: 'Research Policy',
    volume: '31',
    issue: '2',
    pages: '247–264',
  },
  etzkowitz2000: {
    id: 'etzkowitz2000',
    author: 'Etzkowitz, H. & Leydesdorff, L.',
    year: 2000,
    title: 'The Dynamics of Innovation: From National Systems and Mode 2 to a Triple Helix of University–Industry–Government Relations',
    journal: 'Research Policy',
    volume: '29',
    issue: '2',
    pages: '109–123',
  },
  mazzucato2013: {
    id: 'mazzucato2013',
    author: 'Mazzucato, M.',
    year: 2013,
    title: 'The Entrepreneurial State: Debunking Public vs. Private Sector Myths',
    publisher: 'Anthem Press',
  },
  filippetti2011: {
    id: 'filippetti2011',
    author: 'Filippetti, A. & Archibugi, D.',
    year: 2011,
    title: 'Innovation in Times of Crisis: National Systems of Innovation, Structure, and Demand',
    journal: 'Research Policy',
    volume: '40',
    issue: '2',
    pages: '179–192',
  },
};