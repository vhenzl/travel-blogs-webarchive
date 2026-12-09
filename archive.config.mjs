export const archives = [
  {
    id: 'madrid11',
    title: 'Madrid 2011',
    description: 'Zápisky z cesty do Madridu na světové setkání mládeže',
    url: 'https://madrid11.henal.net',
    accent: '#e01b32',
    port: 4321,
    previewBanner: 'cs-es-map.jpg',
    banners: [
      { file: 'puerta-de-alcala.jpg', alt: 'Brána Puerta de Alcalá v Madridu' },
      { file: 'torres-madrid.jpg', alt: 'Mrakodrapy Cuatro Torres v Madridu' },
      { file: 'sagrada-familia.jpg', alt: 'Věže baziliky Sagrada Família v Barceloně' },
      { file: 'carcassonne.jpg', alt: 'Opevněné město Carcassonne' },
      { file: 'cs-es-map.jpg', alt: 'Mapa trasy z Česka do Madridu' },
      { file: 'jmj-2011.png', alt: 'Světové dny mládeže v Madridu, 16.–21. srpna 2011' },
      { file: 'jmj11.png', alt: 'Logo Světových dnů mládeže v Madridu 2011' },
    ],
  },
  {
    id: 'norsko12',
    title: 'Norsko 2012',
    description: 'cesta do země fjordů a trollů',
    url: 'https://norsko12.henal.net',
    accent: '#0158a2',
    port: 4322,
    previewBanner: 'geiranger.jpg',
    banners: [{ file: 'geiranger.jpg', alt: 'Geirangerfjord v Norsku' }],
  },
  {
    id: 'italie13',
    title: 'Itálie 2013',
    description: 'Zápisky z cest po Toskánsku',
    url: 'https://italie13.henal.net',
    accent: '#ed4609',
    linkColor: '#d84008',
    port: 4323,
    previewBanner: '6914403716_firenze.jpg',
    banners: [{ file: '6914403716_firenze.jpg', alt: 'Panorama Florencie' }],
  },
];

export function getArchive(id = process.env.TRAVEL_ARCHIVE_BLOG ?? archives[0].id) {
  const archive = archives.find((candidate) => candidate.id === id);
  if (!archive) {
    throw new Error(`Unknown blog "${id}". Choose ${archives.map((blog) => blog.id).join(', ')}.`);
  }
  return archive;
}
