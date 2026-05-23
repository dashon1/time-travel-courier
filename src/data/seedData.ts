// Seed Data for Time-Travel Courier MVP
import { Civilization, Mission, Artifact, Badge, Quiz, KnowledgeCard, LearningObject, Avatar, MiniGame } from '../types';

// Civilizations
export const civilizations: Civilization[] = [
  {
    id: 'egypt',
    name: 'Ancient Egypt',
    description: 'Discover the land of pyramids, pharaohs, and the great Nile River!',
    map_image: '/images/egypt-map.svg',
    time_period_label: 'About 3000 years ago',
    unlock_status: true,
    color: '#D4A574',
    icon: 'pyramid'
  },
  {
    id: 'rome',
    name: 'Ancient Rome',
    description: 'Explore the mighty Roman Empire with its roads, aqueducts, and great builders!',
    map_image: '/images/rome-map.svg',
    time_period_label: 'About 2000 years ago',
    unlock_status: true,
    color: '#8B4513',
    icon: 'column'
  },
  {
    id: 'maya',
    name: 'Mayan Civilization',
    description: 'Visit the amazing Mayan cities and learn about their stars, calendars, and cities!',
    map_image: '/images/maya-map.svg',
    time_period_label: 'About 1500 years ago',
    unlock_status: true,
    color: '#228B22',
    icon: 'calendar'
  }
];

// Missions
export const missions: Mission[] = [
  // Egypt Missions
  {
    id: 'egypt-1',
    civilization_id: 'egypt',
    title: 'The Missing Papyrus',
    description: 'Help an Egyptian scribe who needs papyrus to write important records for the pharaoh.',
    delivery_item: 'Papyrus scroll',
    recipient_name: 'Egyptian Scribe',
    recipient_type: 'Scribe',
    location: 'Scribe School',
    learning_goal: 'Learn how Egyptians used papyrus and hieroglyphics to record information',
    difficulty_level: 1,
    estimated_minutes: 10,
    order_num: 1,
    image_url: '/images/missions/papyrus.svg'
  },
  {
    id: 'egypt-2',
    civilization_id: 'egypt',
    title: "Pyramid Builder's Measuring Rope",
    description: 'The pyramid builders need their special measuring rope to make sure the pyramid sides are perfectly straight!',
    delivery_item: 'Measuring rope',
    recipient_name: 'Pyramid Architect',
    recipient_type: 'Architect',
    location: 'Pyramid Site',
    learning_goal: 'Discover how ancient Egyptians used math and measuring tools to build pyramids',
    difficulty_level: 1,
    estimated_minutes: 10,
    order_num: 2,
    image_url: '/images/missions/rope.svg'
  },
  {
    id: 'egypt-3',
    civilization_id: 'egypt',
    title: "Nile Farmer's Seed Basket",
    description: 'The Nile farmer needs special seeds and a basket to grow food along the river banks.',
    delivery_item: 'Seed basket',
    recipient_name: 'Nile Farmer',
    recipient_type: 'Farmer',
    location: 'Nile River',
    learning_goal: 'Learn how the Nile River helped ancient Egyptians grow food',
    difficulty_level: 1,
    estimated_minutes: 10,
    order_num: 3,
    image_url: '/images/missions/basket.svg'
  },
  // Rome Missions
  {
    id: 'rome-1',
    civilization_id: 'rome',
    title: "Road Builder's Message",
    description: 'A Roman engineer needs an important road plan to help build straight roads across the empire!',
    delivery_item: 'Road plan',
    recipient_name: 'Roman Engineer',
    recipient_type: 'Engineer',
    location: 'Forum',
    learning_goal: 'Discover how Roman roads helped people travel and connect the empire',
    difficulty_level: 1,
    estimated_minutes: 10,
    order_num: 1,
    image_url: '/images/missions/road-plan.svg'
  },
  {
    id: 'rome-2',
    civilization_id: 'rome',
    title: 'Aqueduct Stone Delivery',
    description: 'Help deliver a special stone for the new aqueduct that will bring water into the city!',
    delivery_item: 'Aqueduct stone',
    recipient_name: 'Aqueduct Builder',
    recipient_type: 'Builder',
    location: 'Aqueduct',
    learning_goal: 'Learn how Romans built amazing water systems called aqueducts',
    difficulty_level: 2,
    estimated_minutes: 12,
    order_num: 2,
    image_url: '/images/missions/stone.svg'
  },
  {
    id: 'rome-3',
    civilization_id: 'rome',
    title: 'Roman Market Coin Mix-Up',
    description: 'Help a Roman merchant sort out the coins so everyone gets paid fairly at the market!',
    delivery_item: 'Coin sorting guide',
    recipient_name: 'Market Merchant',
    recipient_type: 'Merchant',
    location: 'Market',
    learning_goal: 'Learn about Roman money and how trade worked in ancient Rome',
    difficulty_level: 1,
    estimated_minutes: 10,
    order_num: 3,
    image_url: '/images/missions/coins.svg'
  },
  // Mayan Missions
  {
    id: 'maya-1',
    civilization_id: 'maya',
    title: 'Star Calendar Rescue',
    description: 'A Mayan astronomer needs their special calendar stone to track the stars and planets!',
    delivery_item: 'Calendar tablet',
    recipient_name: 'Mayan Astronomer',
    recipient_type: 'Astronomer',
    location: 'Astronomy Tower',
    learning_goal: 'Discover how the Maya tracked time using amazing calendar systems',
    difficulty_level: 2,
    estimated_minutes: 12,
    order_num: 1,
    image_url: '/images/missions/calendar.svg'
  },
  {
    id: 'maya-2',
    civilization_id: 'maya',
    title: 'Maize Harvest Helper',
    description: 'Help a Mayan farmer deliver maize (corn) seeds to plant at the right time of year!',
    delivery_item: 'Maize basket',
    recipient_name: 'Mayan Farmer',
    recipient_type: 'Farmer',
    location: 'Farming Field',
    learning_goal: 'Learn how maize (corn) was the most important food for the Maya',
    difficulty_level: 1,
    estimated_minutes: 10,
    order_num: 2,
    image_url: '/images/missions/maize.svg'
  },
  {
    id: 'maya-3',
    civilization_id: 'maya',
    title: 'Glyph Decoder Delivery',
    description: 'A Mayan scribe needs a special glyph decoder to help read and write important messages!',
    delivery_item: 'Glyph tablet',
    recipient_name: 'Mayan Scribe',
    recipient_type: 'Scribe',
    location: 'Scribe Hut',
    learning_goal: 'Learn how the Maya created a special writing system using glyphs',
    difficulty_level: 2,
    estimated_minutes: 12,
    order_num: 3,
    image_url: '/images/missions/glyphs.svg'
  }
];

// Artifacts
export const artifacts: Artifact[] = [
  // Egypt Artifacts
  {
    id: 'art-egypt-1',
    civilization_id: 'egypt',
    name: 'Papyrus Scroll',
    description: 'A scroll made from papyrus plants that Egyptians used to write on.',
    image_url: '/images/artifacts/papyrus.svg',
    fact_text: 'Papyrus was made from a water plant that grew along the Nile River. Ancient Egyptians wrote on it using pens made from reed stems!',
    related_mission_id: 'egypt-1'
  },
  {
    id: 'art-egypt-2',
    civilization_id: 'egypt',
    name: 'Measuring Rope',
    description: 'A special rope with knots used to measure and build pyramids.',
    image_url: '/images/artifacts/rope.svg',
    fact_text: 'Egyptian builders used ropes with knots to measure distances. The word "pyramid" might even come from an ancient word meaning "measure of bread"!',
    related_mission_id: 'egypt-2'
  },
  {
    id: 'art-egypt-3',
    civilization_id: 'egypt',
    name: 'Seed Basket',
    description: 'A woven basket used to carry seeds for planting along the Nile.',
    image_url: '/images/artifacts/basket.svg',
    fact_text: 'The Nile River flooded every year and left behind rich soil perfect for farming. Egyptian farmers planted seeds in this fertile soil!',
    related_mission_id: 'egypt-3'
  },
  // Rome Artifacts
  {
    id: 'art-rome-1',
    civilization_id: 'rome',
    name: 'Road Plan',
    description: 'An important map showing where Roman roads should be built.',
    image_url: '/images/artifacts/road-plan.svg',
    fact_text: 'The Romans built over 250,000 miles of roads! Their famous saying was "All roads lead to Rome" because so many roads connected to their capital city.',
    related_mission_id: 'rome-1'
  },
  {
    id: 'art-rome-2',
    civilization_id: 'rome',
    name: 'Aqueduct Stone',
    description: 'A special carved stone from the Roman aqueduct.',
    image_url: '/images/artifacts/aqueduct-stone.svg',
    fact_text: 'Roman aqueducts carried water for miles using gravity. Some aqueducts were over 100 miles long and still worked perfectly!',
    related_mission_id: 'rome-2'
  },
  {
    id: 'art-rome-3',
    civilization_id: 'rome',
    name: 'Roman Coin',
    description: 'A coin from ancient Rome with the emperor on it.',
    image_url: '/images/artifacts/roman-coin.svg',
    fact_text: 'Roman coins were made of silver or gold. The emperor\'s face on the coin showed that the emperor was in charge of making the money!',
    related_mission_id: 'rome-3'
  },
  // Maya Artifacts
  {
    id: 'art-maya-1',
    civilization_id: 'maya',
    name: 'Calendar Tablet',
    description: 'A stone tablet showing the Mayan calendar system.',
    image_url: '/images/artifacts/calendar-tablet.svg',
    fact_text: 'The Maya had two calendars - one with 365 days for the sun and one with 260 days for religious ceremonies. They could predict eclipses years in advance!',
    related_mission_id: 'maya-1'
  },
  {
    id: 'art-maya-2',
    civilization_id: 'maya',
    name: 'Maize Basket',
    description: 'A basket filled with maize (corn) - the most important Maya food.',
    image_url: '/images/artifacts/maize-basket.svg',
    fact_text: 'The Maya believed humans were made from maize! Maize was so important that it was part of their religion, stories, and daily life.',
    related_mission_id: 'maya-2'
  },
  {
    id: 'art-maya-3',
    civilization_id: 'maya',
    name: 'Glyph Tablet',
    description: 'A stone tablet with Mayan writing glyphs.',
    image_url: '/images/artifacts/glyph-tablet.svg',
    fact_text: 'Mayan glyphs could represent sounds, ideas, or whole words. Only special scribes learned to read and write with these complex symbols!',
    related_mission_id: 'maya-3'
  }
];

// Badges
export const badges: Badge[] = [
  {
    id: 'badge-egypt-1',
    name: 'Scribe Helper',
    description: 'Helped deliver papyrus to an Egyptian scribe',
    image_url: '/images/badges/scribe.svg',
    unlock_rule: 'Complete The Missing Papyrus mission',
    civilization_id: 'egypt'
  },
  {
    id: 'badge-egypt-2',
    name: 'Pyramid Builder',
    description: 'Helped deliver measuring tools for the pyramids',
    image_url: '/images/badges/pyramid.svg',
    unlock_rule: "Complete Pyramid Builder's Measuring Rope mission",
    civilization_id: 'egypt'
  },
  {
    id: 'badge-egypt-3',
    name: 'Nile Helper',
    description: 'Helped a farmer along the great Nile River',
    image_url: '/images/badges/nile.svg',
    unlock_rule: "Complete Nile Farmer's Seed Basket mission",
    civilization_id: 'egypt'
  },
  {
    id: 'badge-rome-1',
    name: 'Road Engineer',
    description: 'Helped build Roman roads',
    image_url: '/images/badges/road.svg',
    unlock_rule: "Complete Road Builder's Message mission",
    civilization_id: 'rome'
  },
  {
    id: 'badge-rome-2',
    name: 'Water Master',
    description: 'Helped build an aqueduct',
    image_url: '/images/badges/aqueduct.svg',
    unlock_rule: 'Complete Aqueduct Stone Delivery mission',
    civilization_id: 'rome'
  },
  {
    id: 'badge-rome-3',
    name: 'Market Trader',
    description: 'Helped sort coins at the Roman market',
    image_url: '/images/badges/market.svg',
    unlock_rule: 'Complete Roman Market Coin Mix-Up mission',
    civilization_id: 'rome'
  },
  {
    id: 'badge-maya-1',
    name: 'Star Watcher',
    description: 'Helped a Mayan astronomer study the stars',
    image_url: '/images/badges/star-watcher.svg',
    unlock_rule: 'Complete Star Calendar Rescue mission',
    civilization_id: 'maya'
  },
  {
    id: 'badge-maya-2',
    name: 'Harvest Helper',
    description: 'Helped with the maize harvest',
    image_url: '/images/badges/harvest.svg',
    unlock_rule: 'Complete Maize Harvest Helper mission',
    civilization_id: 'maya'
  },
  {
    id: 'badge-maya-3',
    name: 'Glyph Decoder',
    description: 'Learned to decode Mayan writing',
    image_url: '/images/badges/glyph.svg',
    unlock_rule: 'Complete Glyph Decoder Delivery mission',
    civilization_id: 'maya'
  },
  {
    id: 'badge-special-1',
    name: 'History Hero',
    description: 'Completed all missions in one civilization',
    image_url: '/images/badges/history-hero.svg',
    unlock_rule: 'Complete all missions in any civilization',
    civilization_id: null
  },
  {
    id: 'badge-special-2',
    name: 'Master Courier',
    description: 'Completed all MVP missions!',
    image_url: '/images/badges/master-courier.svg',
    unlock_rule: 'Complete all 9 MVP missions',
    civilization_id: null
  }
];

// Quiz Questions
export const quizzes: Quiz[] = [
  // Egypt Quiz 1 - The Missing Papyrus
  {
    id: 'quiz-egypt-1-1',
    mission_id: 'egypt-1',
    question_text: 'What was papyrus used for?',
    answer_choices: ['Building houses', 'Writing and drawing', 'Cooking food', 'Making clothes'],
    correct_answer: 'Writing and drawing',
    feedback_text: 'Correct! Papyrus was a type of paper that Egyptians made from a plant. They wrote important records on it!',
    image_url: '/images/quizzes/papyrus.svg'
  },
  {
    id: 'quiz-egypt-1-2',
    mission_id: 'egypt-1',
    question_text: 'What kind of writing did Egyptians use?',
    answer_choices: ['Letters and numbers', 'Hieroglyphics', 'Emoji symbols', 'Musical notes'],
    correct_answer: 'Hieroglyphics',
    feedback_text: 'Right! Hieroglyphics were picture symbols that stood for sounds or ideas. It took years to learn how to read and write them!',
    image_url: '/images/quizzes/hieroglyphics.svg'
  },
  {
    id: 'quiz-egypt-1-3',
    mission_id: 'egypt-1',
    question_text: 'Who wrote on papyrus in ancient Egypt?',
    answer_choices: ['Farmers', 'Soldiers', 'Scribes', 'Pharaohs'],
    correct_answer: 'Scribes',
    feedback_text: 'Exactly! Scribes were trained writers who learned to read and write hieroglyphics. Only a few people knew how to write!',
    image_url: '/images/quizzes/scribe.svg'
  },
  // Egypt Quiz 2 - Pyramid Builder's Measuring Rope
  {
    id: 'quiz-egypt-2-1',
    mission_id: 'egypt-2',
    question_text: 'What were pyramids built as?',
    answer_choices: ['Homes for people', 'Temples for gods', 'Tombs for pharaohs', 'Schools for scribes'],
    correct_answer: 'Tombs for pharaohs',
    feedback_text: 'Correct! Pharaohs were like kings in Egypt. When they died, their bodies were buried in pyramids to keep them safe forever.',
    image_url: '/images/quizzes/pyramid.svg'
  },
  {
    id: 'quiz-egypt-2-2',
    mission_id: 'egypt-2',
    question_text: 'How did builders measure the pyramid sides?',
    answer_choices: ['Using measuring ropes', 'Guessing', 'Using rulers', 'Counting steps'],
    correct_answer: 'Using measuring ropes',
    feedback_text: 'Exactly! The measuring ropes had knots at regular intervals. Builders used these to make sure all sides were equal.',
    image_url: '/images/quizzes/measuring.svg'
  },
  {
    id: 'quiz-egypt-2-3',
    mission_id: 'egypt-2',
    question_text: 'How many sides does a pyramid usually have?',
    answer_choices: ['Three', 'Four', 'Five', 'Three (with a flat bottom)'],
    correct_answer: 'Three (with a flat bottom)',
    feedback_text: 'Right! A pyramid has four triangular sides and a flat bottom - that makes five sides total! The flat bottom is called the base.',
    image_url: '/images/quizzes/pyramid-sides.svg'
  },
  // Egypt Quiz 3 - Nile Farmer's Seed Basket
  {
    id: 'quiz-egypt-3-1',
    mission_id: 'egypt-3',
    question_text: 'What river helped Egyptian farmers grow food?',
    answer_choices: ['Amazon River', 'Nile River', 'Mississippi River', 'Yangtze River'],
    correct_answer: 'Nile River',
    feedback_text: 'Correct! The Nile River flooded every year and left behind rich soil. This soil was perfect for growing crops!',
    image_url: '/images/quizzes/nile.svg'
  },
  {
    id: 'quiz-egypt-3-2',
    mission_id: 'egypt-3',
    question_text: 'What did the Nile flooding leave behind?',
    answer_choices: ['Sand', 'Rocks', 'Rich soil', 'Fish'],
    correct_answer: 'Rich soil',
    feedback_text: 'Exactly! The floodwaters carried soil from upstream and deposited it along the banks. This soil was full of nutrients for plants!',
    image_url: '/images/quizzes/soil.svg'
  },
  {
    id: 'quiz-egypt-3-3',
    mission_id: 'egypt-3',
    question_text: 'What was the most important food crop in Egypt?',
    answer_choices: ['Rice', 'Wheat', 'Corn', 'Barley'],
    correct_answer: 'Wheat',
    feedback_text: 'Right! Egyptians grew wheat and used it to make bread - a staple food that people ate every day!',
    image_url: '/images/quizzes/wheat.svg'
  },
  // Rome Quiz 1 - Road Builder's Message
  {
    id: 'quiz-rome-1-1',
    mission_id: 'rome-1',
    question_text: 'What did Roman roads help people do?',
    answer_choices: ['Swim faster', 'Travel and trade', 'Sing songs', 'Paint pictures'],
    correct_answer: 'Travel and trade',
    feedback_text: 'Correct! Roman roads made it easy for people to travel to different cities and trade goods with each other.',
    image_url: '/images/quizzes/roads.svg'
  },
  {
    id: 'quiz-rome-1-2',
    mission_id: 'rome-1',
    question_text: 'How many miles of roads did the Romans build?',
    answer_choices: ['1,000 miles', '10,000 miles', '250,000 miles', '1 million miles'],
    correct_answer: '250,000 miles',
    feedback_text: 'Wow! The Romans built about 250,000 miles of roads - that\'s like going around the Earth 10 times!',
    image_url: '/images/quizzes/roman-roads.svg'
  },
  {
    id: 'quiz-rome-1-3',
    mission_id: 'rome-1',
    question_text: 'What famous saying talks about Roman roads?',
    answer_choices: ['All roads lead to Rome', 'Rome wasn\'t built in a day', 'When in Rome, do as the Romans do', 'Rome is eternal'],
    correct_answer: 'All roads lead to Rome',
    feedback_text: 'Exactly! "All roads lead to Rome" means no matter which road you take, you can find your way to Rome. It shows how well-connected the roads were!',
    image_url: '/images/quizzes/rome-saying.svg'
  },
  // Rome Quiz 2 - Aqueduct Stone Delivery
  {
    id: 'quiz-rome-2-1',
    mission_id: 'rome-2',
    question_text: 'What did aqueducts carry into Roman cities?',
    answer_choices: ['Food', 'Animals', 'Water', 'Coins'],
    correct_answer: 'Water',
    feedback_text: 'Correct! Aqueducts were special channels that carried water from mountains and rivers into Roman cities. Some were over 100 miles long!',
    image_url: '/images/quizzes/aqueduct.svg'
  },
  {
    id: 'quiz-rome-2-2',
    mission_id: 'rome-2',
    question_text: 'How did aqueducts move water without pumps?',
    answer_choices: ['Magic', 'Wind power', 'Gravity', 'Animals'],
    correct_answer: 'Gravity',
    feedback_text: 'Exactly! Aqueducts were built with a slight downward slope. Gravity pulled the water through the channels naturally!',
    image_url: '/images/quizzes/gravity.svg'
  },
  {
    id: 'quiz-rome-2-3',
    mission_id: 'rome-2',
    question_text: 'What shape were Roman aqueduct arches?',
    answer_choices: ['Square', 'Triangle', 'Round', 'Rectangle'],
    correct_answer: 'Round',
    feedback_text: 'Right! Roman arches were round and curved. This shape was very strong and is still used in buildings today!',
    image_url: '/images/quizzes/arches.svg'
  },
  // Rome Quiz 3 - Roman Market Coin Mix-Up
  {
    id: 'quiz-rome-3-1',
    mission_id: 'rome-3',
    question_text: 'What was Roman money called?',
    answer_choices: ['Dollars', 'Pesos', 'Denarius', 'Pounds'],
    correct_answer: 'Denarius',
    feedback_text: 'Correct! The denarius was a silver coin used in ancient Rome. It was the main coin for everyday buying and selling.',
    image_url: '/images/quizzes/denarius.svg'
  },
  {
    id: 'quiz-rome-3-2',
    mission_id: 'rome-3',
    question_text: 'What could you buy at a Roman market?',
    answer_choices: ['Spaceships', 'Clothes, food, and tools', 'Cars', 'Computers'],
    correct_answer: 'Clothes, food, and tools',
    feedback_text: 'Exactly! Roman markets sold all kinds of things including food, clothes, pottery, tools, and even animals!',
    image_url: '/images/quizzes/market.svg'
  },
  {
    id: 'quiz-rome-3-3',
    mission_id: 'rome-3',
    question_text: 'Who was on Roman coins?',
    answer_choices: ['Gods only', 'The emperor', 'Animals', 'No one'],
    correct_answer: 'The emperor',
    feedback_text: 'Right! Roman coins usually showed the emperor\'s face. This reminded people who was in charge of making the money!',
    image_url: '/images/quizzes/emperor-coin.svg'
  },
  // Maya Quiz 1 - Star Calendar Rescue
  {
    id: 'quiz-maya-1-1',
    mission_id: 'maya-1',
    question_text: 'What did the Maya study to create their calendars?',
    answer_choices: ['Mountains', 'Rivers', 'The stars and planets', 'Clouds'],
    correct_answer: 'The stars and planets',
    feedback_text: 'Correct! The Maya were amazing astronomers. They watched the stars and planets very carefully to create their calendar systems.',
    image_url: '/images/quizzes/maya-stars.svg'
  },
  {
    id: 'quiz-maya-1-2',
    mission_id: 'maya-1',
    question_text: 'How many calendars did the Maya have?',
    answer_choices: ['One', 'Two', 'Three', 'Ten'],
    correct_answer: 'Two',
    feedback_text: 'Exactly! The Maya had two calendars. One had 365 days for the sun and farming. The other had 260 days for religious ceremonies.',
    image_url: '/images/quizzes/maya-calendar.svg'
  },
  {
    id: 'quiz-maya-1-3',
    mission_id: 'maya-1',
    question_text: 'What could the Maya predict using their calendars?',
    answer_choices: ['The weather', 'Eclipses', 'Rain', 'Earthquakes'],
    correct_answer: 'Eclipses',
    feedback_text: 'Wow! The Maya could predict solar and lunar eclipses years in advance. Their calendar was one of the most accurate ever made!',
    image_url: '/images/quizzes/eclipse.svg'
  },
  // Maya Quiz 2 - Maize Harvest Helper
  {
    id: 'quiz-maya-2-1',
    mission_id: 'maya-2',
    question_text: 'What is maize?',
    answer_choices: ['Rice', 'Corn', 'Wheat', 'Barley'],
    correct_answer: 'Corn',
    feedback_text: 'Correct! Maize is another word for corn. It was the most important food crop for the Maya civilization.',
    image_url: '/images/quizzes/maize.svg'
  },
  {
    id: 'quiz-maya-2-2',
    mission_id: 'maya-2',
    question_text: 'What did the Maya believe humans were made from?',
    answer_choices: ['Stone', 'Water', 'Maize', 'Fire'],
    correct_answer: 'Maize',
    feedback_text: 'Exactly! In Mayan stories, the gods created humans from maize dough. This shows how important corn was to their culture!',
    image_url: '/images/quizzes/maize-story.svg'
  },
  {
    id: 'quiz-maya-2-3',
    mission_id: 'maya-2',
    question_text: 'Where did the Maya build their cities?',
    answer_choices: ['In deserts', 'In mountains', 'In jungles', 'In oceans'],
    correct_answer: 'In jungles',
    feedback_text: 'Right! Maya cities were built in the tropical jungles of Central America. They cleared land to farm maize and build their amazing cities!',
    image_url: '/images/quizzes/jungle.svg'
  },
  // Maya Quiz 3 - Glyph Decoder Delivery
  {
    id: 'quiz-maya-3-1',
    mission_id: 'maya-3',
    question_text: 'What were Mayan glyphs?',
    answer_choices: ['Musical instruments', 'Picture symbols for writing', 'Food recipes', 'Weather signs'],
    correct_answer: 'Picture symbols for writing',
    feedback_text: 'Correct! Mayan glyphs were picture symbols that could represent sounds, ideas, or whole words. It was a very complex writing system!',
    image_url: '/images/quizzes/glyphs.svg'
  },
  {
    id: 'quiz-maya-3-2',
    mission_id: 'maya-3',
    question_text: 'Who learned to read and write glyphs in Maya society?',
    answer_choices: ['Everyone', 'Farmers', 'Scribes', 'Children'],
    correct_answer: 'Scribes',
    feedback_text: 'Exactly! Scribes were trained readers and writers who spent years learning the complex glyph system. Only a few people knew how to do it!',
    image_url: '/images/quizzes/maya-scribe.svg'
  },
  {
    id: 'quiz-maya-3-3',
    mission_id: 'maya-3',
    question_text: 'Where did the Maya write their glyphs?',
    answer_choices: ['On paper only', 'On stone, wood, and shells', 'Only on walls', 'Only in books'],
    correct_answer: 'On stone, wood, and shells',
    feedback_text: 'Right! The Maya wrote on many different materials including stone monuments, wooden tablets, shells, and bark paper books called codices!',
    image_url: '/images/quizzes/maya-writing.svg'
  }
];

// Knowledge Cards
export const knowledgeCards: KnowledgeCard[] = [
  {
    id: 'card-egypt-1',
    civilization: 'Ancient Egypt',
    item: 'Papyrus Scroll',
    person: 'Egyptian Scribe',
    contribution: 'Writing and Record Keeping',
    fun_fact: 'The longest papyrus scroll ever found was over 130 feet long!',
    map_location: 'Scribe School',
    timeline_period: 'About 3000 years ago',
    quiz_question: 'What was papyrus used for?',
    quiz_answer: 'Writing and drawing'
  },
  {
    id: 'card-egypt-2',
    civilization: 'Ancient Egypt',
    item: 'Measuring Rope',
    person: 'Pyramid Architect',
    contribution: 'Architecture and Math',
    fun_fact: 'The Great Pyramid is so accurate that you could fit a football field inside it!',
    map_location: 'Pyramid Site',
    timeline_period: 'About 3000 years ago',
    quiz_question: 'How did builders measure the pyramid sides?',
    quiz_answer: 'Using measuring ropes'
  },
  {
    id: 'card-egypt-3',
    civilization: 'Ancient Egypt',
    item: 'Seed Basket',
    person: 'Nile Farmer',
    contribution: 'Agriculture and Food',
    fun_fact: 'Egyptians grew so much food that they could trade with other countries!',
    map_location: 'Nile River',
    timeline_period: 'About 3000 years ago',
    quiz_question: 'What river helped Egyptian farmers grow food?',
    quiz_answer: 'Nile River'
  },
  {
    id: 'card-rome-1',
    civilization: 'Ancient Rome',
    item: 'Road Plan',
    person: 'Roman Engineer',
    contribution: 'Roads and Transportation',
    fun_fact: 'Roman roads were so well-built that some are still used today!',
    map_location: 'Forum',
    timeline_period: 'About 2000 years ago',
    quiz_question: 'What did Roman roads help people do?',
    quiz_answer: 'Travel and trade'
  },
  {
    id: 'card-rome-2',
    civilization: 'Ancient Rome',
    item: 'Aqueduct Stone',
    person: 'Aqueduct Builder',
    contribution: 'Engineering and Water',
    fun_fact: 'Some Roman aqueducts carried water for over 100 miles!',
    map_location: 'Aqueduct',
    timeline_period: 'About 2000 years ago',
    quiz_question: 'What did aqueducts carry into Roman cities?',
    quiz_answer: 'Water'
  },
  {
    id: 'card-rome-3',
    civilization: 'Ancient Rome',
    item: 'Roman Coin',
    person: 'Market Merchant',
    contribution: 'Trade and Economy',
    fun_fact: 'Roman coins were so good that they were used in other countries too!',
    map_location: 'Market',
    timeline_period: 'About 2000 years ago',
    quiz_question: 'What was Roman money called?',
    quiz_answer: 'Denarius'
  },
  {
    id: 'card-maya-1',
    civilization: 'Mayan Civilization',
    item: 'Calendar Tablet',
    person: 'Mayan Astronomer',
    contribution: 'Astronomy and Time Tracking',
    fun_fact: 'The Mayan calendar was more accurate than any calendar used in Europe at the time!',
    map_location: 'Astronomy Tower',
    timeline_period: 'About 1500 years ago',
    quiz_question: 'What did the Maya study to create their calendars?',
    quiz_answer: 'The stars and planets'
  },
  {
    id: 'card-maya-2',
    civilization: 'Mayan Civilization',
    item: 'Maize Basket',
    person: 'Mayan Farmer',
    contribution: 'Agriculture',
    fun_fact: 'The Maya developed maize farming techniques that are still used today!',
    map_location: 'Farming Field',
    timeline_period: 'About 1500 years ago',
    quiz_question: 'What is maize?',
    quiz_answer: 'Corn'
  },
  {
    id: 'card-maya-3',
    civilization: 'Mayan Civilization',
    item: 'Glyph Tablet',
    person: 'Mayan Scribe',
    contribution: 'Writing System',
    fun_fact: 'It could take 10-15 years to become a master scribe who could read all the glyphs!',
    map_location: 'Scribe Hut',
    timeline_period: 'About 1500 years ago',
    quiz_question: 'What were Mayan glyphs?',
    quiz_answer: 'Picture symbols for writing'
  }
];

// Learning Objects for Tap-to-Learn
export const learningObjects: LearningObject[] = [
  // Egypt Learning Objects
  {
    id: 'learn-egypt-1',
    civilization_id: 'egypt',
    name: 'Pyramid',
    fact_text: 'Pyramids were huge stone tombs built for Egyptian pharaohs. The biggest one, the Great Pyramid, took about 20 years to build!',
    x_position: 30,
    y_position: 25,
    image_key: 'pyramid'
  },
  {
    id: 'learn-egypt-2',
    civilization_id: 'egypt',
    name: 'Nile River',
    fact_text: 'The Nile River is one of the longest rivers in the world. It flows through Egypt and was very important for farming and transportation.',
    x_position: 50,
    y_position: 60,
    image_key: 'nile'
  },
  {
    id: 'learn-egypt-3',
    civilization_id: 'egypt',
    name: 'Hieroglyphics',
    fact_text: 'Hieroglyphics were picture symbols that Egyptians used to write. Each symbol could represent a sound or a whole idea!',
    x_position: 70,
    y_position: 40,
    image_key: 'hieroglyphics'
  },
  {
    id: 'learn-egypt-4',
    civilization_id: 'egypt',
    name: 'Pharaoh',
    fact_text: 'Pharaohs were like kings in ancient Egypt. People believed they were sent by the gods to rule the land.',
    x_position: 45,
    y_position: 35,
    image_key: 'pharaoh'
  },
  {
    id: 'learn-egypt-5',
    civilization_id: 'egypt',
    name: 'Papyrus Plant',
    fact_text: 'Papyrus was a tall water plant that grew along the Nile. Egyptians made it into a type of paper for writing!',
    x_position: 55,
    y_position: 70,
    image_key: 'papyrus'
  },
  // Rome Learning Objects
  {
    id: 'learn-rome-1',
    civilization_id: 'rome',
    name: 'Colosseum',
    fact_text: 'The Colosseum was a huge stone stadium in Rome. It could hold 50,000 people who came to watch games and shows!',
    x_position: 40,
    y_position: 30,
    image_key: 'colosseum'
  },
  {
    id: 'learn-rome-2',
    civilization_id: 'rome',
    name: 'Roman Road',
    fact_text: 'Romans built straight roads using stones. Their roads were so well-made that they lasted for thousands of years!',
    x_position: 60,
    y_position: 55,
    image_key: 'road'
  },
  {
    id: 'learn-rome-3',
    civilization_id: 'rome',
    name: 'Aqueduct',
    fact_text: 'Aqueducts were bridges and channels that carried water from mountains to Roman cities. They used gravity to move the water!',
    x_position: 35,
    y_position: 45,
    image_key: 'aqueduct'
  },
  {
    id: 'learn-rome-4',
    civilization_id: 'rome',
    name: 'Roman Temple',
    fact_text: 'Romans built temples to worship their gods. They often had columns and a special room inside where they kept statues of the gods.',
    x_position: 70,
    y_position: 40,
    image_key: 'temple'
  },
  {
    id: 'learn-rome-5',
    civilization_id: 'rome',
    name: 'Market',
    fact_text: 'Roman markets were busy places where people bought and sold food, clothes, tools, and other goods. Merchants came from all over the empire!',
    x_position: 50,
    y_position: 65,
    image_key: 'market'
  },
  // Maya Learning Objects
  {
    id: 'learn-maya-1',
    civilization_id: 'maya',
    name: 'Temple',
    fact_text: 'Mayan temples were tall pyramid-shaped buildings. Priests and astronomers used the top to watch the stars and hold ceremonies.',
    x_position: 40,
    y_position: 25,
    image_key: 'temple'
  },
  {
    id: 'learn-maya-2',
    civilization_id: 'maya',
    name: 'Calendar Stone',
    fact_text: 'The Maya had one of the most accurate calendars in the ancient world. They could predict eclipses years in advance!',
    x_position: 55,
    y_position: 50,
    image_key: 'calendar'
  },
  {
    id: 'learn-maya-3',
    civilization_id: 'maya',
    name: 'Jungle',
    fact_text: 'Maya cities were built in tropical jungles. The hot, wet climate was perfect for growing maize (corn) and other crops.',
    x_position: 30,
    y_position: 60,
    image_key: 'jungle'
  },
  {
    id: 'learn-maya-4',
    civilization_id: 'maya',
    name: 'Glyphs',
    fact_text: 'Mayan glyphs were complex picture symbols. Some represent sounds, others represent ideas, and some are numbers!',
    x_position: 65,
    y_position: 45,
    image_key: 'glyphs'
  },
  {
    id: 'learn-maya-5',
    civilization_id: 'maya',
    name: 'Observatory',
    fact_text: 'Mayan astronomers built special towers to watch the sky. They tracked the movements of the sun, moon, and planets very carefully.',
    x_position: 50,
    y_position: 35,
    image_key: 'observatory'
  }
];

// Avatars
export const avatars: Avatar[] = [
  {
    id: 'avatar-1',
    name: 'Explorer Alex',
    image_url: '/images/avatars/explorer-alex.svg',
    outfit_color: '#FF6B6B',
    unlock_level: 'starter'
  },
  {
    id: 'avatar-2',
    name: 'Courier Clara',
    image_url: '/images/avatars/courier-clara.svg',
    outfit_color: '#4ECDC4',
    unlock_level: 'starter'
  },
  {
    id: 'avatar-3',
    name: 'Time Traveler Tom',
    image_url: '/images/avatars/traveler-tom.svg',
    outfit_color: '#45B7D1',
    unlock_level: 'starter'
  },
  {
    id: 'avatar-4',
    name: 'History Hero Hana',
    image_url: '/images/avatars/hero-hana.svg',
    outfit_color: '#96CEB4',
    unlock_level: '5_stars'
  },
  {
    id: 'avatar-5',
    name: 'Adventure Ace',
    image_url: '/images/avatars/adventure-ace.svg',
    outfit_color: '#DDA0DD',
    unlock_level: '10_stars'
  },
  {
    id: 'avatar-6',
    name: 'Chrono Captain',
    image_url: '/images/avatars/chrono-captain.svg',
    outfit_color: '#FFD700',
    unlock_level: 'master'
  }
];

// Mini-games Configuration
export const miniGames: MiniGame[] = [
  {
    id: 'game-symbol-match',
    type: 'symbol_match',
    name: 'Symbol Match',
    description: 'Match the ancient symbols to their meanings!',
    instructions: 'Tap the symbol that matches the meaning shown at the top.',
    data: {
      egyptian: [
        { symbol: '𓂀', meaning: 'Eye', name: 'Eye of Horus' },
        { symbol: '𓋹', meaning: 'Life', name: 'Ankh - Symbol of Life' },
        { symbol: '𓇋', meaning: 'Reed', name: 'Reed' },
        { symbol: '𓎛', meaning: 'Sun', name: 'Sun Disk' }
      ],
      mayan: [
        { symbol: '𔐗', meaning: 'Star', name: 'Star Glyph' },
        { symbol: '𔐕', meaning: 'Sun', name: 'Sun God' },
        { symbol: '𔐖', meaning: 'Moon', name: 'Moon' },
        { symbol: '𔐗', meaning: 'Corn', name: 'Maize Glyph' }
      ]
    }
  },
  {
    id: 'game-build-path',
    type: 'build_path',
    name: 'Build the Path',
    description: 'Connect the roads to help travelers reach their destination!',
    instructions: 'Tap the tiles to build a path from start to finish.',
    data: {
      levels: [
        { difficulty: 1, moves: 5, path: [[0,0], [1,0], [2,0], [2,1], [3,1]] },
        { difficulty: 2, moves: 7, path: [[0,0], [0,1], [1,1], [2,1], [2,2], [3,2], [4,2]] }
      ]
    }
  },
  {
    id: 'game-artifact-sort',
    type: 'artifact_sort',
    name: 'Artifact Sort',
    description: 'Sort the artifacts into the correct civilization baskets!',
    instructions: 'Drag each artifact to the basket of the civilization it belongs to.',
    data: {
      artifacts: [
        { name: 'Papyrus Scroll', civilization: 'egypt' },
        { name: 'Roman Coin', civilization: 'rome' },
        { name: 'Calendar Tablet', civilization: 'maya' },
        { name: 'Measuring Rope', civilization: 'egypt' },
        { name: 'Road Plan', civilization: 'rome' },
        { name: 'Maize Basket', civilization: 'maya' }
      ]
    }
  },
  {
    id: 'game-timeline-order',
    type: 'timeline_order',
    name: 'Timeline Order',
    description: 'Put the inventions in the order they happened!',
    instructions: 'Tap the items to move them into the correct order from earliest to latest.',
    data: {
      civilizations: [
        { civilization: 'egypt', items: ['Papyrus invented', 'Pyramids built', 'Hieroglyphics created'] },
        { civilization: 'rome', items: ['Roman roads built', 'Aqueducts constructed', 'Colosseum built'] },
        { civilization: 'maya', items: ['Calendar created', 'Cities built', 'Glyph writing developed'] }
      ]
    }
  },
  {
    id: 'game-decode-message',
    type: 'decode_message',
    name: 'Decode the Message',
    description: 'Use the cipher key to decode the secret message!',
    instructions: 'Match each symbol to its letter to reveal the message.',
    data: {
      cipher: {
        '𓋹': 'H',
        '𓇋': 'I',
        '𓂀': 'S',
        '𓎛': 'T',
        '𔐗': 'O',
        '𔐕': 'R',
        '𔐖': 'Y'
      },
      messages: [
        'HI',
        'HISTORY',
        'ROME'
      ]
    }
  },
  {
    id: 'game-map-navigation',
    type: 'map_navigation',
    name: 'Map Navigation',
    description: 'Follow the clues to find the right location!',
    instructions: 'Read the clue and tap the correct location on the map.',
    data: {
      egypt: [
        { clue: 'I am where scribes learn to write.', location: 'Scribe School' },
        { clue: 'I am very tall and made of stone blocks.', location: 'Pyramid Site' },
        { clue: 'I flow through the land and help farmers grow food.', location: 'Nile River' }
      ],
      rome: [
        { clue: 'I am a gathering place for people to talk about important things.', location: 'Forum' },
        { clue: 'I carry water into the city using arches.', location: 'Aqueduct' },
        { clue: 'People come here to buy and sell goods.', location: 'Market' }
      ],
      maya: [
        { clue: 'I watch the stars and track time with calendars.', location: 'Astronomy Tower' },
        { clue: 'Farmers grow maize in my fields.', location: 'Farming Field' },
        { clue: 'Scribes write and read glyphs here.', location: 'Scribe Hut' }
      ]
    }
  },
  {
    id: 'game-hidden-object',
    type: 'hidden_object',
    name: 'Find the Hidden Items',
    description: 'Search the scene and find all the hidden items!',
    instructions: 'Tap all the hidden items in the picture. Look carefully!',
    data: {
      egypt: [
        { items: ['Chisel', 'Measuring Rope', 'Scroll', 'Basket'] },
        { items: ['Papyrus', 'Reed Pen', 'Ink Pot', 'Stone Slab'] }
      ],
      rome: [
        { items: ['Coin', 'Hammer', 'Blueprint', 'Water Jug'] },
        { items: ['Stone Block', 'Tool', 'Lantern', 'Message Scroll'] }
      ],
      maya: [
        { items: ['Calendar Stone', 'Maize Seeds', 'Jade Bead', 'Glyph Tablet'] },
        { items: ['Star Chart', 'Basket', 'Feather', 'Shell'] }
      ]
    }
  }
];

// Courier Ranks
export const courierRanks = [
  { rank: 'New Courier', stars: 0, icon: 'star-empty' },
  { rank: 'Time Helper', stars: 10, icon: 'star-half' },
  { rank: 'Artifact Runner', stars: 25, icon: 'star' },
  { rank: 'History Explorer', stars: 50, icon: 'trophy' },
  { rank: 'Timeline Guardian', stars: 100, icon: 'shield' },
  { rank: 'Master Courier', stars: 200, icon: 'crown' }
];

// Get missions by civilization
export const getMissionsByCivilization = (civilizationId: string) => {
  return missions.filter(m => m.civilization_id === civilizationId);
};

// Get artifacts by civilization
export const getArtifactsByCivilization = (civilizationId: string) => {
  return artifacts.filter(a => a.civilization_id === civilizationId);
};

// Get quizzes by mission
export const getQuizzesByMission = (missionId: string) => {
  return quizzes.filter(q => q.mission_id === missionId);
};

// Get badges by civilization
export const getBadgesByCivilization = (civilizationId: string) => {
  return badges.filter(b => b.civilization_id === civilizationId);
};