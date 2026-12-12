
export interface SceneTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  environment: string;
  lighting: string;
  weather: string;
  timeOfDay: string[];
  suggestedStyles: string[];
}

export const sceneTemplates: SceneTemplate[] = [
  {
    id: 'school',
    name: 'School',
    category: 'Everyday Locations',
    description: 'A fictional school environment with classrooms and corridors.',
    environment: 'Classrooms, playground and school buildings',
    lighting: 'Natural daylight',
    weather: 'Clear',
    timeOfDay: ['Morning', 'Afternoon'],
    suggestedStyles: ['Realistic', '3D Animation', 'Cartoon'],
  },
  {
    id: 'home',
    name: 'Home',
    category: 'Everyday Locations',
    description: 'A comfortable residential environment.',
    environment: 'Living room, kitchen and bedrooms',
    lighting: 'Warm indoor lighting',
    weather: 'Any',
    timeOfDay: ['Morning', 'Afternoon', 'Evening'],
    suggestedStyles: ['Realistic', 'Cinematic'],
  },
  {
    id: 'office',
    name: 'Office',
    category: 'Everyday Locations',
    description: 'A modern professional workplace.',
    environment: 'Desks, meeting rooms and offices',
    lighting: 'Professional indoor lighting',
    weather: 'Any',
    timeOfDay: ['Morning', 'Afternoon'],
    suggestedStyles: ['Realistic', 'Commercial'],
  },
  {
    id: 'modern-city',
    name: 'Modern City',
    category: 'Urban Locations',
    description: 'A busy city with roads, buildings and traffic.',
    environment: 'Skyscrapers, streets and city squares',
    lighting: 'Dynamic city lighting',
    weather: 'Clear',
    timeOfDay: ['Morning', 'Afternoon', 'Night'],
    suggestedStyles: ['Cinematic', 'Realistic', 'Futuristic'],
  },
  {
    id: 'village',
    name: 'Village',
    category: 'Rural Locations',
    description: 'A peaceful rural community.',
    environment: 'Village homes, gardens and local roads',
    lighting: 'Natural sunlight',
    weather: 'Clear',
    timeOfDay: ['Morning', 'Afternoon', 'Evening'],
    suggestedStyles: ['Realistic', 'Documentary'],
  },
  {
    id: 'forest',
    name: 'Forest',
    category: 'Nature Locations',
    description: 'A forest with trees, plants and natural surroundings.',
    environment: 'Tall trees, pathways and vegetation',
    lighting: 'Filtered natural light',
    weather: 'Clear or cloudy',
    timeOfDay: ['Morning', 'Afternoon', 'Night'],
    suggestedStyles: ['Adventure', 'Fantasy', 'Cinematic'],
  },
  {
    id: 'beach',
    name: 'Beach',
    category: 'Nature Locations',
    description: 'A beautiful coastal environment.',
    environment: 'Sand, ocean and coastal scenery',
    lighting: 'Bright natural sunlight',
    weather: 'Sunny or cloudy',
    timeOfDay: ['Morning', 'Afternoon', 'Sunset'],
    suggestedStyles: ['Cinematic', 'Realistic', 'Adventure'],
  },
  {
    id: 'mountains',
    name: 'Mountains',
    category: 'Nature Locations',
    description: 'A dramatic mountainous landscape.',
    environment: 'Mountain peaks, valleys and cliffs',
    lighting: 'Natural atmospheric lighting',
    weather: 'Clear or misty',
    timeOfDay: ['Morning', 'Afternoon', 'Sunset'],
    suggestedStyles: ['Adventure', 'Cinematic', 'Fantasy'],
  },
  {
    id: 'countryside',
    name: 'Countryside',
    category: 'Rural Locations',
    description: 'Open fields and peaceful rural scenery.',
    environment: 'Green fields, farms and country roads',
    lighting: 'Soft natural daylight',
    weather: 'Clear',
    timeOfDay: ['Morning', 'Afternoon', 'Sunset'],
    suggestedStyles: ['Documentary', 'Realistic'],
  },
  {
    id: 'historical-world',
    name: 'Historical World',
    category: 'Imaginary Locations',
    description: 'A fictional historical setting.',
    environment: 'Ancient buildings, traditional markets and historic streets',
    lighting: 'Atmospheric cinematic lighting',
    weather: 'Custom',
    timeOfDay: ['Morning', 'Afternoon', 'Night'],
    suggestedStyles: ['Historical', 'Cinematic'],
  },
  {
    id: 'fantasy-kingdom',
    name: 'Fantasy Kingdom',
    category: 'Imaginary Locations',
    description: 'An imaginary kingdom with castles and magical scenery.',
    environment: 'Castles, magical forests and fantasy villages',
    lighting: 'Magical atmospheric lighting',
    weather: 'Custom',
    timeOfDay: ['Morning', 'Sunset', 'Night'],
    suggestedStyles: ['Fantasy', '3D Animation'],
  },
  {
    id: 'outer-space',
    name: 'Outer Space',
    category: 'Science Fiction',
    description: 'A fictional space environment.',
    environment: 'Planets, stars, spacecraft and space stations',
    lighting: 'Cosmic lighting',
    weather: 'None',
    timeOfDay: ['Custom'],
    suggestedStyles: ['Science Fiction', '3D Animation'],
  },
  {
    id: 'underwater',
    name: 'Underwater',
    category: 'Nature Locations',
    description: 'An underwater world with marine scenery.',
    environment: 'Coral reefs, fish and underwater landscapes',
    lighting: 'Blue underwater lighting',
    weather: 'None',
    timeOfDay: ['Daylight', 'Dark'],
    suggestedStyles: ['Fantasy', 'Documentary', '3D Animation'],
  },
  {
    id: 'stadium',
    name: 'Stadium',
    category: 'Public Locations',
    description: 'A large sports and entertainment venue.',
    environment: 'Playing field, spectator stands and stadium lights',
    lighting: 'Bright stadium lighting',
    weather: 'Clear',
    timeOfDay: ['Afternoon', 'Night'],
    suggestedStyles: ['Realistic', 'Cinematic'],
  },
  {
    id: 'custom',
    name: 'Custom Scene',
    category: 'Custom Locations',
    description: 'Design an original environment for your movie.',
    environment: 'User defined',
    lighting: 'Custom',
    weather: 'Custom',
    timeOfDay: ['Custom'],
    suggestedStyles: ['Custom'],
  },
];

export const getSceneById = (id: string) =>
  sceneTemplates.find((scene) => scene.id === id);

export const getScenesByCategory = (category: string) =>
  sceneTemplates.filter((scene) => scene.category === category);

export const sceneCategories = [
  'Everyday Locations',
  'Urban Locations',
  'Rural Locations',
  'Nature Locations',
  'Imaginary Locations',
  'Science Fiction',
  'Public Locations',
  'Custom Locations',
];
