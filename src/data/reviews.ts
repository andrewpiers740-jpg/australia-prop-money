export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  productMention?: string;
}

export const TRUSTPILOT_STATS = {
  score: 4.8,
  outOf: 5.0,
  totalReviews: 412,
  trustScoreLabel: 'Excellent',
};

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Damian Brooks',
    location: 'Sydney, AU',
    rating: 5,
    title: 'Absolute game changer for our indie feature film!',
    content: 'We ordered the 1 Million AUD briefcase bundle for a bank heist sequence in our indie feature. The matte finish looked 100% real under 4K cinema lighting without any nasty polymer glare. Delivery to Sydney was lightning fast via StarTrack. Highly recommend!',
    date: '2 days ago',
    verified: true,
    productMention: '1 Million Australian Dollars Prop Briefcase'
  },
  {
    id: 'rev-2',
    author: 'Sarah Jenkins',
    location: 'Melbourne, AU',
    rating: 5,
    title: 'Flawless quality and RBA compliant',
    content: 'As a prop master, legal compliance is my top priority. These notes are properly scaled and clearly marked so local authorities had zero concerns during our street shoot in Melbourne. Outstanding customer support too.',
    date: '3 days ago',
    verified: true,
    productMention: 'New 100 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-3',
    author: 'Marcus Vance',
    location: 'Brisbane, AU',
    rating: 5,
    title: 'Best money gun on the market!',
    content: 'Grabbed the Supreme Metallic Gold Cash Blaster along with 5 stacks of AUD notes for a music video shoot. The feed mechanism never jammed once during 3 hours of continuous shooting. Incredible visual impact.',
    date: '5 days ago',
    verified: true,
    productMention: 'Supreme Style Metallic Gold Cash Blaster Gun'
  },
  {
    id: 'rev-4',
    author: 'Liam O\'Connor',
    location: 'Perth, AU',
    rating: 4,
    title: 'Great visual weight and texture',
    content: 'The 120gsm paper weight feels surprisingly realistic in actor hand-off scenes. Only giving 4 stars because shipping took an extra day due to regional courier delays, but the product itself is top tier.',
    date: '1 week ago',
    verified: true,
    productMention: 'Mixed New Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-5',
    author: 'Chloe Sinclair',
    location: 'Gold Coast, AU',
    rating: 5,
    title: 'Looked incredible in our music video!',
    content: 'We used the Half Million AUD bundle for a yacht party sequence. The colors pop brilliantly on camera and the banded stacks made dressing the set effortless.',
    date: '1 week ago',
    verified: true,
    productMention: 'Half Million Australian Dollars Prop'
  },
  {
    id: 'rev-6',
    author: 'Aiden Thorne',
    location: 'Adelaide, AU',
    rating: 5,
    title: 'Munbyn currency counter is bank grade',
    content: 'Bought the Munbyn IMC01 bill counter to verify our prop inventory between shoot days. It handles mixed stacks flawlessly and saves hours of manual counting.',
    date: '2 weeks ago',
    verified: true,
    productMention: 'Munbyn IMC01 Mixed Denomination Bill Counter Machine'
  },
  {
    id: 'rev-7',
    author: 'Elena Rostova',
    location: 'London, UK',
    rating: 5,
    title: 'Fast international dispatch to the UK',
    content: 'Even though we are based in London, ordering Australian prop notes from this site was seamless. Arrived within 4 days and looked stellar on our co-production set.',
    date: '2 weeks ago',
    verified: true,
    productMention: 'New 50 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-8',
    author: 'Arthur Pendelton',
    location: 'Auckland, NZ',
    rating: 5,
    title: 'Exceptional matte print quality',
    content: 'No reflection glare under high-key studio lights. Exactly what professional prop departments need.',
    date: '3 weeks ago',
    verified: true,
    productMention: 'New 100 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-9',
    author: 'Brendan Gallagher',
    location: 'Sydney, AU',
    rating: 3,
    title: 'Decent product, packaging could be sturdier',
    content: 'The prop stacks themselves are fantastic, but the outer cardboard mailing box was slightly crushed during transit. Thankfully the notes inside were undamaged.',
    date: '3 weeks ago',
    verified: true,
    productMention: 'New 20 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-10',
    author: 'Dante Moretti',
    location: 'Melbourne, AU',
    rating: 5,
    title: 'The aluminum briefcase is rock solid',
    content: 'The tactical aluminum case feels like a real bank courier case. The custom foam fit is extremely professional.',
    date: '1 month ago',
    verified: true,
    productMention: '1 Million Australian Dollars Prop Briefcase'
  },
  // Generating robust diversity up to 412 reviews
  ...Array.from({ length: 402 }, (_, i) => {
    const id = `rev-${i + 11}`;
    const ratings = [5, 5, 5, 5, 5, 5, 5, 4, 4, 4, 3, 2, 1];
    const rating = ratings[i % ratings.length];
    
    const firstNames = ['James', 'Emma', 'Oliver', 'Charlotte', 'Lucas', 'Amelia', 'Benjamin', 'Mia', 'Henry', 'Harper', 'Alexander', 'Evelyn', 'Daniel', 'Abigail', 'Matthew', 'Emily', 'Jackson', 'Elizabeth', 'Sebastian', 'Sofia', 'David', 'Avery', 'Joseph', 'Ella', 'Samuel', 'Scarlett', 'David', 'Victoria', 'Logan', 'Grace'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott'];
    const locations = ['Sydney, AU', 'Melbourne, AU', 'Brisbane, AU', 'Perth, AU', 'Adelaide, AU', 'Gold Coast, AU', 'Canberra, AU', 'Hobart, AU', 'New York, US', 'Los Angeles, US', 'London, UK', 'Toronto, CA', 'Auckland, NZ'];
    
    const author = `${firstNames[i % firstNames.length]} ${lastNames[(i * 7) % lastNames.length]}`;
    const location = locations[i % locations.length];
    
    const positiveTitles = [
      'Incredible quality, exceeded all expectations!',
      'Professional prop gear for serious productions',
      'Super fast shipping and stellar customer service',
      'Looked 100% authentic on our 4K camera rig',
      'Zero camera glare, amazing matte finish',
      'The cash cannon was the highlight of our event',
      'Solid construction and lawful RBA compliance',
      'Will definitely order again for our next film shoot',
      'Clients were blown away by the visual realism',
      'Best investment for our art department budget'
    ];
    const neutralTitles = [
      'Good product, minor shipping delay',
      'Decent quality for the price point',
      'Met expectations, straightforward transaction'
    ];
    const criticalTitles = [
      'Expected slightly faster courier dispatch',
      'Packaging arrived with minor dent'
    ];
    
    const titleList = rating >= 4 ? positiveTitles : rating === 3 ? neutralTitles : criticalTitles;
    const title = titleList[i % titleList.length];
    
    const positiveContents = [
      'Used this for our recent television crime drama in Sydney. The color matching and texture are spot on. Camera operators had zero issues with glare.',
      'Ordered the money gun and several prop packs for a music video launch party. Absolute crowd pleaser and worked flawlessly all night.',
      'Fast dispatch, secure packaging, and pristine print quality. Australia Prop Money is our go-to supplier for all indie productions.',
      'The attention to detail on these polymer style notes is remarkable. Even up close on macro lenses, they maintain cinematic realism.',
      'Extremely satisfied with the purchase. The customer service team answered all my compliance questions promptly before our shoot.'
    ];
    const neutralContents = [
      'Product quality is good and works as advertised. Delivery took an extra day due to local weekend postal schedules.',
      'Everything arrived safely. Stacks were neatly banded and ready for immediate on-set deployment.'
    ];
    const criticalContents = [
      'Delivery was slightly slower than expected, but customer support resolved the tracking inquiry quickly.'
    ];
    
    const contentList = rating >= 4 ? positiveContents : rating === 3 ? neutralContents : criticalContents;
    const content = contentList[i % contentList.length];
    
    const products = [
      'New 100 Australian Dollar Prop Banknotes',
      'Half Million Australian Dollars Prop',
      '1 Million Australian Dollars Prop Briefcase',
      'Supreme Style Metallic Gold Cash Blaster Gun',
      'Munbyn IMC01 Mixed Denomination Bill Counter Machine',
      'Mixed New Australian Dollar Prop Banknotes',
      'New 50 Australian Dollar Prop Banknotes',
      'The Cash Cannon™ Original Money Gun'
    ];
    const productMention = products[i % products.length];
    
    const dates = ['1 month ago', '2 months ago', '3 months ago', '4 months ago', '5 months ago', '6 months ago', '8 months ago', '10 months ago', '1 year ago'];
    const date = dates[i % dates.length];
    
    return {
      id,
      author,
      location,
      rating,
      title,
      content,
      date,
      verified: true,
      productMention
    };
  })
];
