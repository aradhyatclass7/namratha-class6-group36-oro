export type SignCategory = 'mandatory' | 'warning' | 'informatory';

export interface RoadSign {
  id: string;
  name: string;
  category: SignCategory;
  shapeLabel: string;
  meaning: string;
  indianExample: string;
  safetyTip: string;
}

export const SIGN_CATEGORIES: {
  id: 'all' | SignCategory;
  label: string;
  shapeHint: string;
}[] = [
  { id: 'all', label: 'All Signs', shapeHint: '18 common signs seen on Indian roads' },
  { id: 'mandatory', label: 'Mandatory', shapeHint: 'Octagon, triangle, or circle — rules you must obey' },
  { id: 'warning', label: 'Warning', shapeHint: 'Red-bordered triangle — alerts you to danger ahead' },
  { id: 'informatory', label: 'Informatory', shapeHint: 'Blue rectangle — shows helpful places nearby' },
];

export const INDIAN_ROAD_SIGNS: RoadSign[] = [
  // MANDATORY (6)
  {
    id: 'stop',
    name: 'Stop',
    category: 'mandatory',
    shapeLabel: 'Red Octagon',
    meaning: 'Come to a complete stop before the white line. Check both ways and move only when the road is clear.',
    indianExample: 'At busy crossroads near your school or railway barrier gates before crossing.',
    safetyTip: 'A rolling stop is unsafe. Wheels must fully pause first.',
  },
  {
    id: 'give-way',
    name: 'Give Way',
    category: 'mandatory',
    shapeLabel: 'Inverted Red Triangle',
    meaning: 'Slow down and let vehicles on the main road pass before you enter.',
    indianExample: 'Where a small colony lane joins a wider main road or roundabout.',
    safetyTip: 'Wait politely for buses and cars already inside the roundabout.',
  },
  {
    id: 'no-entry',
    name: 'No Entry',
    category: 'mandatory',
    shapeLabel: 'Red Circle',
    meaning: 'Vehicles and bicycles must not enter this road from this direction.',
    indianExample: 'One-way market streets during evening rush hour in Indian towns.',
    safetyTip: 'Going the wrong way surprises oncoming drivers and causes crashes.',
  },
  {
    id: 'no-horn',
    name: 'Horn Prohibited',
    category: 'mandatory',
    shapeLabel: 'Red Circle',
    meaning: 'Do not blow the horn in this silent zone to keep the area peaceful.',
    indianExample: 'Outside government hospitals, libraries, courts, and schools.',
    safetyTip: 'Remind parents not to honk when dropping you at the school gate.',
  },
  {
    id: 'speed-limit-40',
    name: 'Speed Limit 40',
    category: 'mandatory',
    shapeLabel: 'Red Circle',
    meaning: 'Do not drive faster than 40 kilometres per hour on this stretch of road.',
    indianExample: 'City neighbourhood roads, school zones, and narrow flyovers.',
    safetyTip: 'Lower speed gives drivers more time to stop for children crossing.',
  },
  {
    id: 'keep-left',
    name: 'Compulsory Keep Left',
    category: 'mandatory',
    shapeLabel: 'Blue Circle',
    meaning: 'Stay on the left side of the road or traffic island as directed by the arrow.',
    indianExample: 'In India, we drive on the left side of every road and divider.',
    safetyTip: 'Always cycle along the far left edge in the same direction as traffic.',
  },

  // WARNING / CAUTIONARY (6)
  {
    id: 'school-ahead',
    name: 'School Ahead',
    category: 'warning',
    shapeLabel: 'Warning Triangle',
    meaning: 'A school is close by. Drivers must slow down and watch carefully for students.',
    indianExample: 'Painted poles placed about 100 metres before school gates across India.',
    safetyTip: 'Even when you see this sign, still look right and left before crossing.',
  },
  {
    id: 'pedestrian-crossing',
    name: 'Pedestrian Crossing',
    category: 'warning',
    shapeLabel: 'Warning Triangle',
    meaning: 'A zebra crossing is ahead where people walk across the road.',
    indianExample: 'Placed right before zebra crossings near bus stands, parks, and malls.',
    safetyTip: 'Cross only inside the white stripes after drivers slow down and stop.',
  },
  {
    id: 'speed-breaker',
    name: 'Speed Breaker Ahead',
    category: 'warning',
    shapeLabel: 'Warning Triangle',
    meaning: 'There is a raised hump on the road ahead to slow vehicles down.',
    indianExample: 'Common outside housing societies, school lanes, and village highways.',
    safetyTip: 'Hold onto handles carefully in an auto-rickshaw over speed breakers.',
  },
  {
    id: 'right-curve',
    name: 'Right Hand Curve',
    category: 'warning',
    shapeLabel: 'Warning Triangle',
    meaning: 'The road bends sharply to the right ahead. Slow down and stay in your lane.',
    indianExample: 'Hilly roads in Shimla, Ooty, or winding state highways.',
    safetyTip: 'Never overtake or race around a blind bend on a bicycle.',
  },
  {
    id: 'railway-crossing',
    name: 'Unguarded Level Crossing',
    category: 'warning',
    shapeLabel: 'Warning Triangle',
    meaning: 'A railway track crosses the road ahead without a gatekeeper or barrier.',
    indianExample: 'Rural roads crossing local passenger train lines outside towns.',
    safetyTip: 'Stop, look both ways, and listen for the train whistle before crossing.',
  },
  {
    id: 'men-at-work',
    name: 'Men at Work',
    category: 'warning',
    shapeLabel: 'Warning Triangle',
    meaning: 'Road repair or metro construction is happening ahead. Be extra alert.',
    indianExample: 'Near dug-up footpaths, drainage work, or new metro pillar zones.',
    safetyTip: 'Walk carefully away from open pits, barricades, and construction trucks.',
  },

  // INFORMATORY (6)
  {
    id: 'hospital',
    name: 'Hospital',
    category: 'informatory',
    shapeLabel: 'Blue Rectangle',
    meaning: 'Shows that a hospital or medical centre is nearby for emergency care.',
    indianExample: 'Guides ambulances and families quickly to the nearest city hospital.',
    safetyTip: 'Keep the hospital zone quiet and let ambulances pass immediately.',
  },
  {
    id: 'petrol-pump',
    name: 'Petrol Pump',
    category: 'informatory',
    shapeLabel: 'Blue Rectangle',
    meaning: 'A fuel station is available a short distance ahead on the road.',
    indianExample: 'Seen along national highways and outer ring roads before long trips.',
    safetyTip: 'Never light matches or run inside a petrol pump area.',
  },
  {
    id: 'parking',
    name: 'Parking',
    category: 'informatory',
    shapeLabel: 'Blue Rectangle',
    meaning: 'This is a safe, approved space to park cars, scooters, or cycles.',
    indianExample: 'Outside metro stations, public parks, and shopping complexes.',
    safetyTip: 'Parking only in marked spots keeps footpaths free for pedestrians.',
  },
  {
    id: 'bus-stop',
    name: 'Bus Stop',
    category: 'informatory',
    shapeLabel: 'Blue Rectangle',
    meaning: 'Marks the spot where city buses or school buses stop to pick up passengers.',
    indianExample: 'DTC, BEST, BMTC, and school bus pickup bays across Indian cities.',
    safetyTip: 'Stand in a neat queue behind the kerb until the bus stops completely.',
  },
  {
    id: 'first-aid',
    name: 'First Aid Post',
    category: 'informatory',
    shapeLabel: 'Blue Rectangle',
    meaning: 'A small medical post is nearby to treat minor injuries right away.',
    indianExample: 'Found along highways, tourist hills, and large public fairgrounds.',
    safetyTip: 'Call 108 for an ambulance or 112 for any road emergency in India.',
  },
  {
    id: 'eating-place',
    name: 'Eating Place',
    category: 'informatory',
    shapeLabel: 'Blue Rectangle',
    meaning: 'A restaurant, canteen, or highway dhaba is close by for food and rest.',
    indianExample: 'Useful during long family road trips so drivers can rest safely.',
    safetyTip: 'Park away from the fast highway lane before stepping out to eat.',
  },
];
