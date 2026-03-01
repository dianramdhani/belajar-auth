import type { User, Article, Category } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'reader@example.com',
    name: 'John Reader',
    role: 'reader',
    avatarUrl: undefined,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-2',
    email: 'journalist@example.com',
    name: 'Jane Journalist',
    role: 'journalist',
    avatarUrl: undefined,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-3',
    email: 'editor@example.com',
    name: 'Bob Editor',
    role: 'editor',
    avatarUrl: undefined,
    createdAt: '2024-01-01T00:00:00Z',
  },
];

// Mock Categories
export const mockCategories: Category[] = [
  { id: 'cat-1', name: 'Technology', slug: 'technology' },
  { id: 'cat-2', name: 'Business', slug: 'business' },
  { id: 'cat-3', name: 'Sports', slug: 'sports' },
  { id: 'cat-4', name: 'Entertainment', slug: 'entertainment' },
  { id: 'cat-5', name: 'Health', slug: 'health' },
  { id: 'cat-6', name: 'Science', slug: 'science' },
];

// Mock Articles
export const mockArticles: Article[] = [
  {
    id: 'article-1',
    title: 'The Future of Artificial Intelligence in 2026',
    excerpt: 'Exploring how AI is transforming industries and what to expect in the coming years.',
    content: `Artificial Intelligence continues to evolve at an unprecedented pace. In 2026, we're seeing remarkable advancements in machine learning, natural language processing, and computer vision.

The integration of AI into everyday applications has become seamless. From virtual assistants to autonomous vehicles, AI is reshaping how we live and work.

Industry experts predict that by 2030, AI will contribute over $15 trillion to the global economy. Companies that embrace AI early are gaining significant competitive advantages.

However, with great power comes great responsibility. Ethical considerations around AI development remain at the forefront of industry discussions. Privacy, bias, and job displacement are key concerns that developers and policymakers must address.

The future looks promising, with quantum computing potentially unlocking new AI capabilities we can only imagine today.`,
    status: 'published',
    categoryId: 'cat-1',
    category: mockCategories[0],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 1523,
    publishedAt: '2026-02-15T10:00:00Z',
    createdAt: '2026-02-14T08:00:00Z',
    updatedAt: '2026-02-15T10:00:00Z',
  },
  {
    id: 'article-2',
    title: 'Global Markets Rally Amid Economic Optimism',
    excerpt: 'Stock markets worldwide show strong gains as economic indicators point to recovery.',
    content: `Global stock markets experienced significant gains this week as investors responded positively to encouraging economic data.

The S&P 500 reached new highs, while Asian and European markets also showed strong performance. Analysts attribute the rally to better-than-expected employment figures and controlled inflation rates.

Central banks worldwide are carefully balancing monetary policy to support growth while managing inflation. The Federal Reserve's recent statements suggest a measured approach to interest rate adjustments.

Corporate earnings have exceeded expectations across multiple sectors, with technology and healthcare leading the way. Investors remain cautiously optimistic about the economic outlook for the remainder of the year.

However, challenges remain. Geopolitical tensions and supply chain disruptions continue to pose risks to the global economic recovery.`,
    status: 'published',
    categoryId: 'cat-2',
    category: mockCategories[1],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 892,
    publishedAt: '2026-02-20T14:30:00Z',
    createdAt: '2026-02-20T09:00:00Z',
    updatedAt: '2026-02-20T14:30:00Z',
  },
  {
    id: 'article-3',
    title: 'Championship Finals: Historic Victory',
    excerpt: 'Underdog team claims championship title in stunning upset victory.',
    content: `In one of the most exciting championship finals in recent history, the underdog team claimed victory in a thrilling match that went down to the final minutes.

The game saw record-breaking attendance and viewership, with fans worldwide glued to their screens. The winning team's journey from near-relegation last season to championship glory is nothing short of remarkable.

Star player Michael Thompson scored the decisive goal in the 89th minute, sending the stadium into rapturous celebration. His performance throughout the tournament earned him the MVP award.

Coaches and analysts praised the team's tactical discipline and mental resilience. Their success story will inspire future generations of athletes.

Celebrations are expected to continue throughout the week as the team returns home to a hero's welcome.`,
    status: 'published',
    categoryId: 'cat-3',
    category: mockCategories[2],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 2341,
    publishedAt: '2026-02-25T20:00:00Z',
    createdAt: '2026-02-25T18:00:00Z',
    updatedAt: '2026-02-25T20:00:00Z',
  },
  {
    id: 'article-4',
    title: 'New Study Reveals Benefits of Mediterranean Diet',
    excerpt: 'Research shows significant health improvements for those following Mediterranean eating patterns.',
    content: `A comprehensive new study has reinforced the health benefits of the Mediterranean diet, showing improvements in cardiovascular health, cognitive function, and longevity.

Researchers followed over 10,000 participants for five years, comparing those who strictly followed Mediterranean dietary patterns with those who maintained typical Western diets.

The results were striking. Participants on the Mediterranean diet showed a 30% reduction in cardiovascular events, better memory retention, and lower rates of depression.

Key components of the diet include olive oil, fresh vegetables, fruits, whole grains, fish, and moderate wine consumption. Red meat and processed foods are limited.

Nutritionists emphasize that the diet's effectiveness comes from the combination of foods rather than any single ingredient. The social aspect of Mediterranean eating culture may also contribute to its benefits.`,
    status: 'published',
    categoryId: 'cat-5',
    category: mockCategories[4],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 756,
    publishedAt: '2026-02-28T11:00:00Z',
    createdAt: '2026-02-27T15:00:00Z',
    updatedAt: '2026-02-28T11:00:00Z',
  },
  {
    id: 'article-5',
    title: 'Breakthrough in Quantum Computing Announced',
    excerpt: 'Scientists achieve new milestone in quantum error correction, bringing practical quantum computers closer.',
    content: `Researchers at a leading technology institute have announced a major breakthrough in quantum error correction, a critical step toward building practical, large-scale quantum computers.

The team demonstrated a new error correction technique that reduces quantum computation errors by 99.9%, addressing one of the biggest challenges in quantum computing development.

Quantum computers promise to revolutionize fields from drug discovery to cryptography by solving problems that are impossible for classical computers. However, quantum states are notoriously fragile and prone to errors.

This breakthrough could accelerate the timeline for commercially viable quantum computers from decades to years. Major tech companies are already investing billions in quantum research.

Applications range from optimizing supply chains and financial portfolios to simulating molecular interactions for new materials and medicines.`,
    status: 'published',
    categoryId: 'cat-6',
    category: mockCategories[5],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 1876,
    publishedAt: '2026-02-27T16:00:00Z',
    createdAt: '2026-02-27T10:00:00Z',
    updatedAt: '2026-02-27T16:00:00Z',
  },
  {
    id: 'article-6',
    title: 'Streaming Wars: New Platform Launches',
    excerpt: 'Major studio enters streaming market with exclusive content and competitive pricing.',
    content: `The streaming wars intensified this week as another major entertainment studio launched its dedicated streaming platform, offering exclusive content and aggressive pricing.

The new service boasts over 500 hours of original programming, classic films, and live sports coverage. Subscription prices start at $7.99 per month, undercutting major competitors.

Industry analysts predict further consolidation in the streaming market as competition intensifies. Some smaller platforms may struggle to compete with deep-pocketed studios.

Consumers face a growing dilemma: subscribe to multiple services to access all desired content, or accept limited options. Some experts predict a return to cable-like bundles.

The platform's launch included several high-profile premieres and announcements of upcoming projects featuring A-list talent.`,
    status: 'published',
    categoryId: 'cat-4',
    category: mockCategories[3],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 634,
    publishedAt: '2026-02-26T13:00:00Z',
    createdAt: '2026-02-26T09:00:00Z',
    updatedAt: '2026-02-26T13:00:00Z',
  },
  {
    id: 'article-7',
    title: 'Electric Vehicle Sales Surge Past Expectations',
    excerpt: 'EV adoption accelerates as prices drop and charging infrastructure expands.',
    content: `Electric vehicle sales have exceeded all projections in the first quarter of 2026, with EVs now representing 35% of all new car sales globally.

The surge is attributed to falling battery costs, expanded model availability, and improved charging infrastructure. Government incentives continue to play a significant role in many markets.

Traditional automakers are rapidly transitioning their production lines to electric, with several announcing plans to go fully electric within the decade.

Charging network expansion has accelerated, with new fast-charging stations appearing along major highways and in urban centers. Charging times have decreased significantly with new technology.

Environmental groups welcome the trend but emphasize the need for sustainable battery production and recycling programs to maximize the environmental benefits.`,
    status: 'published',
    categoryId: 'cat-1',
    category: mockCategories[0],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 1245,
    publishedAt: '2026-02-24T10:00:00Z',
    createdAt: '2026-02-23T14:00:00Z',
    updatedAt: '2026-02-24T10:00:00Z',
  },
  {
    id: 'article-8',
    title: 'Space Tourism Takes Off',
    excerpt: 'First commercial space station welcomes tourists as space travel becomes more accessible.',
    content: `The era of space tourism has officially begun as the first commercial space station welcomed its inaugural group of tourists for a week-long stay.

The passengers, who each paid approximately $5 million for the experience, underwent six months of training before their journey. They conducted experiments and enjoyed unprecedented views of Earth.

Multiple companies are now competing in the space tourism market, offering suborbital flights, orbital experiences, and lunar flybys. Prices are expected to decrease as technology improves and competition increases.

Safety remains the top priority, with rigorous training and multiple backup systems. The success of these missions could pave the way for more ambitious space ventures.

NASA and other space agencies see commercial partnerships as crucial for expanding human presence in space while focusing government resources on deep space exploration.`,
    status: 'published',
    categoryId: 'cat-6',
    category: mockCategories[5],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 3421,
    publishedAt: '2026-02-22T18:00:00Z',
    createdAt: '2026-02-22T12:00:00Z',
    updatedAt: '2026-02-22T18:00:00Z',
  },
  {
    id: 'article-9',
    title: 'Remote Work Revolution Continues',
    excerpt: 'Companies embrace hybrid models as employees demand flexibility.',
    content: `The remote work revolution shows no signs of slowing down, with new data showing 60% of knowledge workers now operate in hybrid or fully remote arrangements.

Companies that embrace flexibility report higher employee satisfaction, reduced turnover, and access to global talent pools. However, some organizations are pushing for return-to-office mandates.

The debate continues over productivity, collaboration, and company culture. Studies show mixed results, with outcomes varying by industry and company size.

Technology companies are leading the flexibility trend, while traditional industries lag behind. Real estate markets in major cities continue to adapt to reduced office demand.

Workers increasingly view flexibility as a non-negotiable benefit, with many willing to change jobs for better work-life balance.`,
    status: 'pending',
    categoryId: 'cat-2',
    category: mockCategories[1],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 0,
    publishedAt: undefined,
    createdAt: '2026-02-28T10:00:00Z',
    updatedAt: '2026-02-28T10:00:00Z',
  },
  {
    id: 'article-10',
    title: 'Mental Health Awareness in the Digital Age',
    excerpt: 'Experts discuss the impact of technology on mental wellbeing and strategies for balance.',
    content: `Mental health professionals are increasingly addressing the complex relationship between technology use and psychological wellbeing.

While digital tools offer new therapy options and support communities, concerns about social media, screen time, and digital addiction persist.

New apps and platforms are emerging to help users manage their digital habits, set boundaries, and practice mindfulness. Some schools are implementing digital wellness curricula.

Research suggests that intentional technology use, rather than complete disconnection, is the key to maintaining mental health in the digital age.

Employers are recognizing digital wellness as part of overall employee wellbeing programs, offering resources and setting expectations around after-hours communication.`,
    status: 'draft',
    categoryId: 'cat-5',
    category: mockCategories[4],
    authorId: 'user-2',
    author: mockUsers[1],
    viewCount: 0,
    publishedAt: undefined,
    createdAt: '2026-02-28T15:00:00Z',
    updatedAt: '2026-02-28T15:00:00Z',
  },
];

// Helper functions
export function getUserById(id: string): User | undefined {
  return mockUsers.find(u => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return mockUsers.find(u => u.email === email);
}

export function getCategoryById(id: string): Category | undefined {
  return mockCategories.find(c => c.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return mockCategories.find(c => c.slug === slug);
}

export function getArticleById(id: string): Article | undefined {
  return mockArticles.find(a => a.id === id);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return [];
  return mockArticles.filter(a => a.categoryId === category.id && a.status === 'published');
}

export function getPublishedArticles(): Article[] {
  return mockArticles.filter(a => a.status === 'published');
}

export function getPendingArticles(): Article[] {
  return mockArticles.filter(a => a.status === 'pending');
}

export function getArticlesByAuthor(authorId: string): Article[] {
  return mockArticles.filter(a => a.authorId === authorId);
}
