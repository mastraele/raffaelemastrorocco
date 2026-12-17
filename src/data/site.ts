// Tutti i contenuti del sito stanno qui: per aggiornare il sito basta modificare questo file.

export const profile = {
  name: 'Raffaele Mastrorocco',
  role: 'Postdoctoral Researcher',
  affiliation: 'Institute of Security and Global Affairs, Leiden University',
  group: 'Diplomacy and Global Affairs research group',
  email: ['r.m.mastrorocco', 'fgga.leidenuniv.nl'], // composta via script per evitare spam
  intro:
    'I study how the rise and electoral success of far-right parties reshape European security, with a focus on Italy and its role in EU defence policy and NATO.',
  bio: [
    'I am a Postdoctoral Researcher in the Diplomacy and Global Affairs research group at the Institute of Security and Global Affairs (ISGA), Faculty of Governance and Global Affairs, Leiden University (The Hague campus). I recently completed my PhD at the European University Institute (EUI) in Florence.',
    'My research looks at how the emergence and election of far-right parties in democratic systems shape trends in European security. My doctoral work follows Italy from 2013 to 2025 and its influence on the EU’s Common Security and Defence Policy (CSDP) and on NATO.',
    'Before Leiden I worked as a research assistant on a project on ad hoc crisis responses, and on far-right influence in global environmental politics at Johns Hopkins SAIS Europe. I have also written on EU enlargement in light of the war in Ukraine, I follow security dynamics in Central and South-Eastern Europe, and I recently joined the academic board of the EUI Security Initiative.',
  ],
  interests: [
    'Far right & European security',
    'International politics of the far right',
    'Party politics & foreign policy',
    'CSDP & NATO',
    'Multilateralism',
    'EU enlargement',
    'Central & South-Eastern Europe',
  ],
  links: [
    { label: 'ORCID', href: 'https://orcid.org/0000-0001-6517-013X' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/raffaele-mastrorocco' },
    { label: 'Bluesky', href: 'https://bsky.app/profile/raffaelemstr.bsky.social' },
    { label: 'Leiden profile', href: 'https://www.universiteitleiden.nl/en/staffmembers/raffaele-mastrorocco' },
    { label: 'EUI profile', href: 'https://www.eui.eu/people?id=raffaele-mastrorocco' },
  ],
  spotify: 'https://open.spotify.com/playlist/3YTQjznJmUnfdqXXloUiWN',
  cv: 'https://drive.google.com/file/d/1Ma_07dvD8VSD5vj8Fbs8iYb_-1bVorRr/view',
  cvDownload: 'https://drive.google.com/uc?id=1Ma_07dvD8VSD5vj8Fbs8iYb_-1bVorRr&export=download',
};

export const news = [
  {
    tag: 'Event',
    title: 'Chairing a panel at the ISGA Jubilee',
    text: 'I chair the second panel organised by the Diplomacy and Global Affairs group during the ISGA Jubilee celebrations.',
    links: [{ label: 'Programme', href: 'https://heyzine.com/flip-book/189ac86c0c.html#page/13' }],
  },
  {
    tag: 'Call for papers',
    title: 'Two panels at IPSA 2027 in Rome',
    text: 'I am organising two panels at the IPSA World Congress 2027 and welcome paper proposals. Deadline: 4 November.',
    links: [
      { label: 'Far-Right Politics and European Security Changes', href: 'https://wc2027.ipsa.org/wc/panel/far-right-politics-and-european-security-changes-0' },
      { label: 'The EU and Global Governance Complexity', href: 'https://wc2027.ipsa.org/wc/panel/eu-and-global-governance-complexity' },
    ],
  },
  {
    tag: 'Media',
    title: 'Interviewed by The Parliament Magazine',
    text: '“Strategic rift: right-wing forces struggle to find a united front on defense”, by Paula Soler.',
    links: [{ label: 'Read the article', href: 'https://www.theparliamentmagazine.eu/news/article/strategic-rift-rightwing-forces-struggle-to-find-a-united-front-on-defense' }],
  },
];

export type Pub = {
  type: 'Journal article' | 'Book chapter' | 'Policy & outreach' | 'Work in progress';
  year?: number;
  authors?: string;
  title: string;
  venue?: string;
  note?: string;
  url?: string;
  oa?: boolean;
};

export const publications: Pub[] = [
  { type: 'Journal article', year: 2026, authors: 'Zimmermann, L., & Mastrorocco, R.', title: 'Beyond rejection and renegotiation: How the far right shapes international organizations', venue: 'Politics, OnlineFirst', url: 'https://doi.org/10.1177/02633957261512393', oa: true },
  { type: 'Journal article', year: 2026, authors: 'Hofmann, S. C., Mastrorocco, R., & Prokhorova, A.', title: 'Ad hoc coalitions across time: Shaping international cooperation amid political rivalry', venue: 'Review of International Studies, 1–22', url: 'https://doi.org/10.1017/S0260210526101995', oa: true },
  { type: 'Journal article', year: 2026, authors: 'Mastrorocco, R.', title: 'Politics defying threats: how political entrepreneurs reconfigure national security agendas', venue: 'Journal of International Relations and Development, 29(15)', url: 'https://doi.org/10.1057/s41268-026-00379-8', oa: true },
  { type: 'Journal article', year: 2025, authors: 'Mastrorocco, R.', title: 'What kind of vision(s)? The far-right and European security', venue: 'International Politics, 62, 1058–1069', url: 'https://doi.org/10.1057/s41311-024-00642-0' },
  { type: 'Book chapter', year: 2020, authors: 'Mastrorocco, R.', title: 'OSCE and Civil Society in the Western Balkans: The Road to Reconciliation', venue: 'In A. Mihr (ed.), Transformation and Development. Springer, Cham', url: 'https://doi.org/10.1007/978-3-030-42775-7_6' },
  { type: 'Policy & outreach', year: 2024, authors: 'Mastrorocco, R.', title: 'Italy in the EU and NATO: Muddling through the changing European security landscape', venue: 'inResponse Blog Series', url: 'https://projectinresponse.com/index.php/2024/12/09/italy-in-the-eu-and-nato-muddling-through-the-changing-european-security-landscape/' },
  { type: 'Policy & outreach', year: 2024, authors: 'Mastrorocco, R., & Bonomi, M.', title: 'Reforming by Hope, Will or Necessity? EU Integration in Times of Enlargement', venue: 'IAI Commentaries 24|64, Istituto Affari Internazionali', url: 'https://www.iai.it/it/pubblicazioni/c05/reforming-hope-will-or-necessity' },
  { type: 'Policy & outreach', year: 2024, authors: 'Mastrorocco, R., & Bonomi, M.', title: 'Negotiating EU Enlargement: Scenarios for Future Integration', venue: 'IAI Papers, Istituto Affari Internazionali', url: 'https://www.iai.it/it/pubblicazioni/c09/negotiating-eu-enlargement-scenarios-future-integration' },
  { type: 'Policy & outreach', year: 2020, authors: 'Mastrorocco, R.', title: 'Allargamento dell’UE: un’opportunità di riscatto per l’Italia', venue: 'Policy Commentary, European Council on Foreign Relations', url: 'https://ecfr.eu/it/article/allargamento_dellue_unopportunita_di_riscatto_per_litalia/' },
  { type: 'Work in progress', authors: 'With Lisbeth Zimmermann (co-ed.)', title: 'The International Politics of the Far Right', note: 'Under review' },
  { type: 'Work in progress', title: 'Far-Right Politics in Security Organizations: Italy in the EU and NATO' },
  { type: 'Work in progress', title: 'Normalization of Far-Right Preferences in Foreign and Security Policy', note: 'Provisional title' },
];

export const teaching = [
  { when: 'Spring 2025', level: 'PhD seminar', title: 'Elite Interviews in Fieldwork: Techniques, Tools, and Practices', where: 'European University Institute', role: 'Facilitator with Nina Lopez Uroz, Pablo Canete. Seminar instructors: Nele Kortendiek and Mariam Salehi.' },
  { when: 'Fall, Spring, a.y. 2024/2025', level: 'MA seminar', title: 'Theories of International Relations', where: 'Johns Hopkins University SAIS Europe (Bologna, Italy)', role: 'TA position working with Prof. Nina Hall.' },
  { when: 'Fall 2022', level: 'MA', title: 'Global Security', where: 'European University Institute (School of Transnational Governance)', role: 'TA position working with Prof. Teija Tiilikainen.' },
];

export const talks = [
  { date: '25 March 2025', kind: 'Guest seminar', title: 'Political Entrepreneurs, Domestic Political Changes, and Security Policy in Bulgaria', where: 'University of Bologna. Part of the Workshops on Central and Eastern Europe (MIREES).' },
  { date: '5 March 2025', kind: 'Guest lecture', title: 'The Foreign and Security Policy of Italy', where: 'Syracuse University, Florence. Part of the course “European Security in the 21st Century”.' },
  { date: '28 June 2024', kind: 'Roundtable participant', title: 'Inclusion and Security Studies', where: 'European Initiative for Security Studies Annual Conference.' },
  { date: '27 November 2023', kind: 'Roundtable participant', title: 'Are the Eurosceptics taking over?', where: 'Deutsches Historisches Institut in Rom.', url: 'http://dhi-roma.it/fileadmin/user_upload/pdf-dateien/Veranstaltungsprogramme/2023/20231127_Invito_Roundtable_WEB.pdf' },
];

export const path = [
  { kind: 'now', title: 'Postdoctoral Researcher', where: 'ISGA, Leiden University' },
  { kind: 'edu', title: 'PhD', where: 'European University Institute, Florence' },
  { kind: 'work', title: 'Research assistant', where: 'Ad hoc crisis responses project; far right in global environmental politics, Johns Hopkins SAIS Europe' },
  { kind: 'edu', title: 'MA', where: 'College of Europe, Natolin' },
  { kind: 'edu', title: 'MA', where: 'University of Bologna, Forlì campus' },
  { kind: 'edu', title: 'BA', where: 'University of Florence' },
];
