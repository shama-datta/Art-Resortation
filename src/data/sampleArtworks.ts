/**
 * Sample Artworks & Style Reference Presets
 * Contains sample damaged masterworks and famous style references.
 */

import { SampleArtwork } from '../types';

export const DAMAGED_ARTWORKS: SampleArtwork[] = [
  // Fine Art Paintings
  {
    id: 'mona_lisa_damaged',
    title: 'Mona Lisa (Cracked & Faded)',
    artist: 'Leonardo da Vinci',
    year: 'c. 1503',
    type: 'damaged',
    category: 'painting',
    damageType: 'cracks',
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    description: 'Renaissance oil masterpiece showing severe craquelure (surface cracks), varnish yellowing, and pigment oxidation across facial features.',
  },
  {
    id: 'starry_night_faded',
    title: 'The Starry Night (Pigment Fading)',
    artist: 'Vincent van Gogh',
    year: '1889',
    type: 'damaged',
    category: 'painting',
    damageType: 'fading',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    description: 'Post-Impressionist canvas suffering from severe UV degradation, blue/yellow color desaturation, and micro-flaking.',
  },
  {
    id: 'fresco_torn',
    title: 'Renaissance Fresco (Tear & Water Stain)',
    artist: 'Unknown Italian Master',
    year: 'c. 1480',
    type: 'damaged',
    category: 'painting',
    damageType: 'tear_stain',
    imageUrl: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=800&q=80',
    description: 'Plaster fresco panel with severe structural tearing, humidity salt efflorescence, and lost paint layers along the perimeter.',
  },
  {
    id: 'de_gogh_scratches',
    title: 'Vintage Portrait (Severe Scratches)',
    artist: '19th Century Atelier',
    year: 'c. 1865',
    type: 'damaged',
    category: 'painting',
    damageType: 'scratches',
    imageUrl: 'https://images.unsplash.com/photo-1578926375605-eaf7559b1458?auto=format&fit=crop&w=800&q=80',
    description: 'Victorian oil portrait with physical gouges, abrasive scratches across central subject, and missing gesso substrate.',
  },

  // Architectural Heritage & Monuments
  {
    id: 'parthenon_weathered',
    title: 'Classical Greco-Roman Temple Colonnade',
    artist: 'Ancient Hellenic Architects',
    year: '447 BCE',
    type: 'damaged',
    category: 'architecture',
    damageType: 'stone_weathering',
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    description: 'Pentelic marble temple colonnade showing severe atmospheric acid erosion, structural stone weathering, and fluted column fractures.',
  },
  {
    id: 'gothic_cathedral_cracks',
    title: 'Gothic Cathedral Rose Arch & Facade',
    artist: 'Medieval Master Masons',
    year: 'c. 1220',
    type: 'damaged',
    category: 'architecture',
    damageType: 'masonry_crack',
    imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80',
    description: 'High Gothic stone portal with deep masonry mortar cracks, crumbling decorative gargoyles, and stone spalling along arch vaults.',
  },
  {
    id: 'colosseum_erosion',
    title: 'Ancient Amphitheater Travertine Wall',
    artist: 'Imperial Roman Builders',
    year: '80 CE',
    type: 'damaged',
    category: 'architecture',
    damageType: 'spalling',
    imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
    description: 'Travertine masonry wall featuring seismic stress fractures, iron clamp oxidation holes, soot accumulation, and missing voussoirs.',
  },
  {
    id: 'temple_relief_salt',
    title: 'Ancient Carved Stone Temple Facade',
    artist: 'Ancient Dynasty Sculptors',
    year: 'c. 1100',
    type: 'damaged',
    category: 'architecture',
    damageType: 'salt_efflorescence',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    description: 'Sandstone relief wall suffering from salt efflorescence crystallization, wind-blown abrasion, and micro-cracking across decorative friezes.',
  }
];

export const STYLE_PRESETS: SampleArtwork[] = [
  // Fine Art Painter Styles
  {
    id: 'style_van_gogh',
    title: 'Starry Night Impasto Style',
    artist: 'Vincent van Gogh',
    year: '1889',
    type: 'style',
    category: 'painting',
    imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
    description: 'Dynamic swirling brushstrokes, thick impasto texture, vibrant cobalt blues and brilliant chrome yellow swirls.',
  },
  {
    id: 'style_picasso',
    title: 'Cubist Geometric Synthesis',
    artist: 'Pablo Picasso',
    year: '1910',
    type: 'style',
    category: 'painting',
    imageUrl: 'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?auto=format&fit=crop&w=800&q=80',
    description: 'Analytical Cubism with fractured facets, sharp geometric angles, monochrome earth tones and multi-view perspective.',
  },
  {
    id: 'style_monet',
    title: 'Water Lilies Impressionism',
    artist: 'Claude Monet',
    year: '1916',
    type: 'style',
    category: 'painting',
    imageUrl: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80',
    description: 'Luminous impressionistic light play, dappled pastel brushwork, soft atmospheric haze and organic water reflections.',
  },
  {
    id: 'style_hokusai',
    title: 'Ukiyo-e Woodblock Wave',
    artist: 'Katsushika Hokusai',
    year: '1831',
    type: 'style',
    category: 'painting',
    imageUrl: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80',
    description: 'Traditional Japanese printmaking with bold indigo contours, clawed foam crests, flat color planes and minimalist gradients.',
  },

  // Architectural Styles
  {
    id: 'style_greco_roman',
    title: 'Classical Greco-Roman Marble Order',
    artist: 'Classical Antiquity',
    year: '500 BCE',
    type: 'style',
    category: 'architecture',
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    description: 'Pentelic white marble, fluted Corinthian capital details, symmetrical pediment proportions, and serene alabaster stone illumination.',
  },
  {
    id: 'style_gothic_revival',
    title: 'Gothic Pointed Arch & Stone Tracery',
    artist: 'Medieval Masonry Guilds',
    year: 'c. 1350',
    type: 'style',
    category: 'architecture',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    description: 'Soaring verticality, rib-vaulted stone arches, rose-window geometry, dark weathered basalt tones and dramatic chiaroscuro shadow.',
  },
  {
    id: 'style_moorish_tile',
    title: 'Moorish Mosaic Tile & Arch Symmetry',
    artist: 'Andalusian Artisans',
    year: '1338',
    type: 'style',
    category: 'architecture',
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    description: 'Zellij intricate geometric tile mosaic, horseshoe arch contours, cobalt and gold plaster arabesques, and courtyard reflections.',
  }
];
