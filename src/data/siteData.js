export const APP_STORE_URL =
  'https://apps.apple.com/us/app/emerald-coast-beach-flags/id6782753571';

export const APP_STORE_BADGE_URL =
  'https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg';

export const REPO_URL =
  'https://github.com/PaulRosenthal/Floridas-Emerald-Coast';

export const DESTINATIONS = {
  destin: {
    id: 'destin',
    route: '#/destin',
    name: 'Destin',
    shortName: 'Destin',
    region: 'Okaloosa County, Florida',
    tagline: 'Emerald-green surf, white quartz sand, Destin Harbor, and East Pass boating.',
    summary:
      'Destin anchors the heart of Florida’s Emerald Coast. Because surf and rip current conditions can change rapidly—especially near East Pass and offshore sandbars—always check the beach warning flags before swimming or heading out toward Crab Island.',
    highlights: [
      'Known for sugar-white quartz sand and clear emerald Gulf waters',
      'Home to Henderson Beach State Park, James Lee Park, and June White Decker Park',
      'Destin beaches are patrolled by Okaloosa County Beach Safety and Destin Fire Control District',
      'Easy access to Destin Harbor, charter fishing, and sheltered bay waters',
    ],
    safetyTips: [
      'Text "BEACH" to 44144 for official daily Okaloosa County beach flag alerts.',
      'Note: Okaloosa County no longer flies green flags—yellow indicates the lowest posted hazard level locally.',
      'Entering the Gulf during double red flag conditions is prohibited by county ordinance.',
      'Beach wheelchairs are available seasonally at James Lee Park, Shirah Street, June White Decker Park, and Henderson Beach State Park.',
    ],
    resources: [
      {
        title: 'Okaloosa County Beach Safety',
        description: 'Official beach flag program, lifeguard info, and beach wheelchair reservations.',
        url: 'https://myokaloosa.com/ps/beach-safety',
        type: 'Official',
      },
      {
        title: 'Destin-Fort Walton Beach Flags & Safety',
        description: 'Visitor guide covering rip currents, flag meanings, and Gulf safety reminders.',
        url: 'https://www.destinfwb.com/explore/beaches/beach-flags-and-safety/',
        type: 'Safety Guide',
      },
      {
        title: 'What the Beach Flags Mean (Destin-FWB)',
        description: 'Detailed explanation of Okaloosa County’s flag system from local lifeguards.',
        url: 'https://www.destinfwb.com/blog/what-do-the-beach-flags-mean-in-destin-fort-walton-beach/',
        type: 'Article',
      },
    ],
  },
  '30a': {
    id: '30a',
    route: '#/30a',
    name: '30A & South Walton',
    shortName: '30A',
    region: 'Walton County, Florida',
    tagline: 'Scenic Highway 30A beach towns, coastal dune lakes, and quiet Gulf shorelines.',
    summary:
      'Stretching along County Highway 30A in South Walton, this corridor connects distinct coastal communities—from Grayton Beach and Seaside to WaterColor, Alys Beach, and Rosemary Beach—alongside rare coastal dune lakes.',
    highlights: [
      'Scenic 20+ mile coastal drive featuring 16 beach neighborhoods',
      'Rare coastal dune lakes that intermittently open to the Gulf',
      'Regional beach accesses including Ed Walline, Santa Clara, and Inlet Beach',
      'Strict Leave No Trace policies keeping the shoreline clean and turtle-friendly',
    ],
    safetyTips: [
      'Text "SAFETY" to 31279 for official daily Visit South Walton surf and flag updates.',
      'Entering the Gulf during double red flag conditions can result in a $500 fine and criminal charges.',
      'Fill in any holes dug in the sand (max 3 ft × 3 ft, no deeper than 2 ft) and never leave them unattended.',
      'Stay off the dunes, keep glass containers off the sand, and note that tents larger than 10\'×10\' are prohibited.',
    ],
    resources: [
      {
        title: 'Visit South Walton Beach Safety',
        description: 'Official flag meanings, beach rules, Leave No Trace guidelines, and rip current tips.',
        url: 'https://www.visitsouthwalton.com/beach-safety/',
        type: 'Official',
      },
      {
        title: 'SoWal Live Beachcams',
        description: 'Live webcams showing Gulf conditions and beach scenes across South Walton and 30A.',
        url: 'https://sowal.com/beachcam',
        type: 'Webcams',
      },
      {
        title: '30A Current Beach Conditions',
        description: 'Local beach flag status paired with links to the 30A Live Beach Cam Network.',
        url: 'https://30a.com/beachflag/',
        type: 'Webcams & Flags',
      },
    ],
  },
  'panama-city-beach': {
    id: 'panama-city-beach',
    route: '#/panama-city-beach',
    name: 'Panama City Beach',
    shortName: 'PCB',
    region: 'Bay County, Florida',
    tagline: '27 miles of wide Gulf shoreline, piers, state parks, and live beachfront views.',
    summary:
      'Panama City Beach spans Bay County’s western Gulf coast, offering wide sandy beaches, fishing piers, and St. Andrews State Park. Because wave energy and currents can shift quickly along this open stretch of Gulf, check flags at every beach access.',
    highlights: [
      'M.B. Miller County Pier and Russell-Fields (City) Pier for fishing and panoramic sunset views',
      'Extensive public beach access points along Front Beach Road and Thomas Drive',
      'Family-friendly attractions, marinas, and Grand Lagoon boating access',
      'Frequent live webcams from piers, resorts, and beachfront restaurants',
    ],
    safetyTips: [
      'Check the beach flag flying at your access point every time you arrive—conditions can change mid-day.',
      'Double red flags mean the water is completely closed to the public.',
      'If caught in a rip current, stay calm, float to conserve energy, and swim parallel to the shore.',
      'Watch for purple flags indicating stinging marine life such as jellyfish or Portuguese man o’ war.',
    ],
    resources: [
      {
        title: 'Visit Panama City Beach Webcams',
        description: 'Official live webcam views from M.B. Miller County Pier plus beach access maps.',
        url: 'https://www.visitpanamacitybeach.com/webcam/',
        type: 'Official Webcams',
      },
      {
        title: 'PCB Chamber Live Beach Webcams',
        description: 'Directory of live beachfront restaurant, resort, and marina streams around PCB.',
        url: 'https://pcbeach.org/live-beach-webcams/',
        type: 'Webcams',
      },
      {
        title: 'Sandpiper Beacon Live Webcams',
        description: '24/7 East, West, and beachfront HD streams along Front Beach Road.',
        url: 'https://www.sandpiperbeacon.com/panama-city-beach/panama-city-beach-webcams/',
        type: 'Webcams',
      },
    ],
  },
};

export const WEBCAM_GROUPS = [
  {
    area: 'Panama City Beach',
    region: 'Bay County',
    items: [
      {
        title: 'Visit Panama City Beach — M.B. Miller Pier Cam',
        description: 'Official tourism webcam overlooking the pier, surf, and sunsets.',
        url: 'https://www.visitpanamacitybeach.com/webcam/',
        tag: 'Official Cam',
      },
      {
        title: 'PCB Chamber of Commerce Webcam Directory',
        description: 'Multi-camera directory including piers, beachfront resorts, and Grand Lagoon.',
        url: 'https://pcbeach.org/live-beach-webcams/',
        tag: 'Directory',
      },
      {
        title: 'Sandpiper Beacon Live Beach Cams',
        description: 'Three live HD angles along Front Beach Road for checking surf and weather.',
        url: 'https://www.sandpiperbeacon.com/panama-city-beach/panama-city-beach-webcams/',
        tag: 'Live Stream',
      },
    ],
  },
  {
    area: '30A & South Walton',
    region: 'Walton County',
    items: [
      {
        title: 'SoWal Live Beachcams',
        description: 'Curated live views of the Gulf, beaches, and towns across South Walton.',
        url: 'https://sowal.com/beachcam',
        tag: 'Webcam Hub',
      },
      {
        title: '30A Live Beach Cam Network & Conditions',
        description: 'Live 30A beach cam links paired with current South Walton flag status.',
        url: 'https://30a.com/beachflag/',
        tag: 'Cams & Flags',
      },
      {
        title: 'Visit South Walton Beach Safety',
        description: 'Official county beach safety guide, flag system, and rules.',
        url: 'https://www.visitsouthwalton.com/beach-safety/',
        tag: 'Official Guide',
      },
    ],
  },
  {
    area: 'Destin & Fort Walton Beach',
    region: 'Okaloosa County',
    items: [
      {
        title: 'Okaloosa County Beach Safety',
        description: 'Official local beach safety division, alert signup, and beach access details.',
        url: 'https://myokaloosa.com/ps/beach-safety',
        tag: 'Official Guide',
      },
      {
        title: 'Destin-FWB Beach Flags & Safety',
        description: 'Rip current safety, tide reminders, and visitor planning guidance.',
        url: 'https://www.destinfwb.com/explore/beaches/beach-flags-and-safety/',
        tag: 'Safety Guide',
      },
    ],
  },
];

export const FLAG_GUIDE_ITEMS = [
  {
    tone: 'green',
    name: 'Green Flag',
    description: 'Low hazard, calm conditions — exercise caution.',
  },
  {
    tone: 'yellow',
    name: 'Yellow Flag',
    description: 'Medium hazard, moderate surf and/or currents.',
  },
  {
    tone: 'red',
    name: 'Red Flag',
    description: 'High hazard, high surf and/or strong currents.',
  },
  {
    tone: 'double',
    name: 'Double Red',
    description: 'Water closed to the public — stay out of the Gulf.',
  },
  {
    tone: 'purple',
    name: 'Purple Flag',
    description: 'Dangerous marine life such as jellyfish or stingrays.',
  },
];
