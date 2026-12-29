export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SafetyDrillScenario {
  id: number;
  title: string;
  situation: string;
  choices: {
    label: string;
    verdict: 'safe' | 'risky' | 'unsafe';
    feedback: string;
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Traffic Lights',
    question: 'What does a glowing YELLOW (amber) traffic light tell drivers to do?',
    options: [
      'Speed up quickly to beat the red light',
      'Slow down and prepare to stop before the white line',
      'Blow the horn loudly and keep driving',
      'Turn off the engine in the middle of the road',
    ],
    correctIndex: 1,
    explanation: 'Yellow means get ready to stop safely. Speeding up at a yellow light causes dangerous crashes with pedestrians and turning vehicles.',
  },
  {
    id: 2,
    topic: 'Zebra Crossing',
    question: 'Where is the safest place to cross a busy Indian city road on foot?',
    options: [
      'Between two parked auto-rickshaws',
      'Wherever you feel like running fast',
      'At a zebra crossing, foot overbridge, or pedestrian subway',
      'Right behind a reversing school bus',
    ],
    correctIndex: 2,
    explanation: 'Zebra crossings, foot overbridges, and subways are specially made so drivers expect pedestrians and you can cross safely.',
  },
  {
    id: 3,
    topic: 'Helmets',
    question: 'When riding as a pillion passenger on a parent’s scooter or motorbike, what should you wear?',
    options: [
      'Only a school cap to block the sun',
      'A properly fitted, buckled ISI-marked helmet',
      'Sunglasses and earphones',
      'Nothing is needed for short trips to tuition',
    ],
    correctIndex: 1,
    explanation: 'An ISI-marked helmet with its chin strap fastened protects your head even on short rides near home or school.',
  },
  {
    id: 4,
    topic: 'Seat Belts',
    question: 'Who needs to wear a seat belt when travelling inside a family car?',
    options: [
      'Only the driver in the front seat',
      'Only adults sitting in the front row',
      'Only when driving on a national highway',
      'Everyone — both front-seat and back-seat passengers',
    ],
    correctIndex: 3,
    explanation: 'In a sudden brake or crash, seat belts keep every passenger safely in their seat, whether in the front or the back row.',
  },
  {
    id: 5,
    topic: 'Pedestrian Rules',
    question: 'Before stepping off the footpath onto a zebra crossing in India, which way should you look?',
    options: [
      'Look right, then left, then right again',
      'Look straight down at your shoes',
      'Look only to the left side',
      'Check your mobile phone while walking',
    ],
    correctIndex: 0,
    explanation: 'Because vehicles in India drive on the left, the first danger comes from your right. Looking right, left, and right again keeps you alert.',
  },
  {
    id: 6,
    topic: 'Footpath Safety',
    question: 'If a road has NO footpath, which side of the road should you walk on?',
    options: [
      'Right down the middle of the road',
      'On the right side, facing the oncoming traffic',
      'On the left side, with your back to the vehicles',
      'Close to the fast lane so cars move aside',
    ],
    correctIndex: 1,
    explanation: 'Walking on the right edge lets you see vehicles coming toward you so you can step safely aside if needed.',
  },
  {
    id: 7,
    topic: 'Road Signs',
    question: 'What does a red-bordered triangular Indian road sign usually show?',
    options: [
      'A restaurant or petrol pump nearby',
      'A warning or caution about a hazard ahead',
      'A place to park your bicycle',
      'The distance to the next railway station',
    ],
    correctIndex: 1,
    explanation: 'Red-bordered triangles are Warning (Cautionary) signs — like School Ahead, Speed Breaker, or Railway Crossing.',
  },
  {
    id: 8,
    topic: 'School Bus Rules',
    question: 'How should students board and get down from a yellow school bus?',
    options: [
      'Run and push to get the best window seat',
      'Jump out while the bus is still slowly rolling',
      'Stand in a neat queue and wait until the bus stops completely',
      'Stand on the footboard near the open door',
    ],
    correctIndex: 2,
    explanation: 'Waiting in a calm queue until the bus comes to a complete stop prevents falls and keeps you out of the driver’s blind spot.',
  },
  {
    id: 9,
    topic: 'Bicycle Safety',
    question: 'You are cycling along the left side of the road and want to turn right. What should you do first?',
    options: [
      'Turn suddenly without looking behind',
      'Check behind you, stretch your right arm out clearly, and turn when safe',
      'Close your eyes and pedal faster',
      'Ride straight onto the footpath',
    ],
    correctIndex: 1,
    explanation: 'A clear right-hand signal lets drivers and cyclists behind you know your turn early so they can slow down safely.',
  },
  {
    id: 10,
    topic: 'Emergency Help',
    question: 'In India, which single toll-free number can you dial for any emergency, including road accidents?',
    options: [
      '112 (and 108 for ambulance)',
      '1000',
      '555',
      '900',
    ],
    correctIndex: 0,
    explanation: '112 is India’s single national emergency helpline for police, ambulance, and fire. You can also dial 108 directly for an ambulance.',
  },
];

export const SAFETY_DRILL_SCENARIOS: SafetyDrillScenario[] = [
  {
    id: 1,
    title: 'Situation 1: Crossing a Road',
    situation: 'You are crossing a road. What should you do?',
    choices: [
      {
        label: 'Run quickly between moving auto-rickshaws so you reach school faster.',
        verdict: 'unsafe',
        feedback: 'Running between moving vehicles hides you from drivers. Even a small auto-rickshaw cannot stop in a split second.',
      },
      {
        label: 'Stop at the kerb near a zebra crossing, look right, left, and right again, wait for vehicles to stop, then walk across briskly.',
        verdict: 'safe',
        feedback: 'Great choice! Stopping at the kerb, making eye contact with drivers, and crossing steadily inside the zebra stripes is the safest habit.',
      },
      {
        label: 'Step onto the road while checking your phone because you are near a school sign.',
        verdict: 'risky',
        feedback: 'A School Ahead sign warns drivers, but phones distract you from horns and approaching bikes. Always put screens away before crossing.',
      },
    ],
  },
  {
    id: 2,
    title: 'Situation 2: After Getting Off the School Bus',
    situation: 'Your school bus stops and drops you on the opposite side of the road from your colony gate. What should you do?',
    choices: [
      {
        label: 'Walk right in front of the parked bus and dash across.',
        verdict: 'unsafe',
        feedback: 'Danger! The bus blocks your view and the bus driver cannot see right below the bumper. Passing scooters will not see you either.',
      },
      {
        label: 'Wait on the footpath until the bus drives away, then use the zebra crossing when the road is clear.',
        verdict: 'safe',
        feedback: 'Spot on! Once the bus moves away, you have a clear view of traffic in both directions and drivers can clearly see you.',
      },
      {
        label: 'Peek around the back end of the bus and wave at friends.',
        verdict: 'risky',
        feedback: 'Standing behind a big bus puts you in a blind spot where overtaking cars cannot spot a Class 6 student in time.',
      },
    ],
  },
  {
    id: 3,
    title: 'Situation 3: Short Ride on a Scooter',
    situation: 'Your parent offers to drop you at a friend’s house five minutes away on a scooter. What is the smartest action?',
    choices: [
      {
        label: 'Sit without a helmet because the lane is quiet and very close.',
        verdict: 'unsafe',
        feedback: 'Most two-wheeler injuries happen on familiar neighbourhood roads close to home. Distance never replaces head protection.',
      },
      {
        label: 'Put on your fitted ISI helmet, fasten the chin strap, and hold the grab handle or your parent’s shoulder.',
        verdict: 'safe',
        feedback: 'Perfect Road Hero habit! A buckled helmet plus a steady grip keeps you balanced over speed breakers and sudden turns.',
      },
      {
        label: 'Carry the helmet on your arm just in case you see traffic police.',
        verdict: 'risky',
        feedback: 'A helmet held on your arm cannot protect your head. Wear it for your own safety, not just to avoid a fine.',
      },
    ],
  },
  {
    id: 4,
    title: 'Situation 4: Walking in Monsoon Rain',
    situation: 'It is raining heavily on your way home from school and you have an umbrella. There is no footpath on the left. What should you do?',
    choices: [
      {
        label: 'Hold the umbrella low over your eyes so your uniform stays dry.',
        verdict: 'unsafe',
        feedback: 'Covering your eyes blocks oncoming bikes, potholes, and open drains in the rain. Always keep your line of sight clear.',
      },
      {
        label: 'Keep the umbrella tilted up so you can see, avoid deep puddles, and walk on the right edge facing oncoming traffic.',
        verdict: 'safe',
        feedback: 'Well done! Rain lowers visibility and makes tyres slippery. Facing traffic, staying visible, and steering clear of puddles keeps you safe.',
      },
      {
        label: 'Walk side-by-side with three friends spread across the road to share one umbrella.',
        verdict: 'risky',
        feedback: 'Walking three or four abreast pushes someone into the moving lane. Walk in single file along the safe edge instead.',
      },
    ],
  },
];
