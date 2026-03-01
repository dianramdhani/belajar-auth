import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create users with hashed password
  const hashedPassword = await bcrypt.hash('password', 10);

  const reader = await prisma.user.upsert({
    where: { email: 'reader@example.com' },
    update: {},
    create: {
      email: 'reader@example.com',
      password: hashedPassword,
      name: 'John Reader',
      role: 'READER',
    },
  });
  console.log('✅ Created reader user');

  const journalist = await prisma.user.upsert({
    where: { email: 'journalist@example.com' },
    update: {},
    create: {
      email: 'journalist@example.com',
      password: hashedPassword,
      name: 'Jane Journalist',
      role: 'JOURNALIST',
    },
  });
  console.log('✅ Created journalist user');

  const editor = await prisma.user.upsert({
    where: { email: 'editor@example.com' },
    update: {},
    create: {
      email: 'editor@example.com',
      password: hashedPassword,
      name: 'Bob Editor',
      role: 'EDITOR',
    },
  });
  console.log('✅ Created editor user');

  // Create categories
  const categoriesData = [
    { name: 'Technology', slug: 'technology' },
    { name: 'Business', slug: 'business' },
    { name: 'Sports', slug: 'sports' },
    { name: 'Entertainment', slug: 'entertainment' },
    { name: 'Health', slug: 'health' },
    { name: 'Science', slug: 'science' },
  ];

  const categories = await Promise.all(
    categoriesData.map((cat) =>
      prisma.category.upsert({
        where: { slug: cat.slug },
        update: {},
        create: cat,
      })
    )
  );
  console.log(`✅ Created ${categories.length} categories`);

  // Create sample articles
  const articlesData = [
    {
      title: 'The Future of Artificial Intelligence in 2026',
      content:
        'Artificial Intelligence continues to evolve at an unprecedented pace...',
      excerpt: 'Exploring how AI is transforming industries...',
      status: 'PUBLISHED',
      viewCount: 1523,
      publishedAt: new Date('2026-02-15'),
      categoryId: categories[0].id,
      authorId: journalist.id,
    },
    {
      title: 'Global Markets Rally Amid Economic Optimism',
      content: 'Global stock markets experienced significant gains...',
      excerpt: 'Stock markets worldwide show strong gains...',
      status: 'PUBLISHED',
      viewCount: 892,
      publishedAt: new Date('2026-02-20'),
      categoryId: categories[1].id,
      authorId: journalist.id,
    },
    {
      title: 'Championship Finals: Historic Victory',
      content: 'In one of the most exciting championship finals...',
      excerpt: 'Underdog team claims championship title...',
      status: 'PUBLISHED',
      viewCount: 2341,
      publishedAt: new Date('2026-02-25'),
      categoryId: categories[2].id,
      authorId: journalist.id,
    },
    {
      title: 'Remote Work Revolution Continues',
      content: 'The remote work revolution shows no signs of slowing down...',
      excerpt: 'Companies embrace hybrid models...',
      status: 'PENDING',
      viewCount: 0,
      categoryId: categories[1].id,
      authorId: journalist.id,
    },
    {
      title: 'Mental Health Awareness in the Digital Age',
      content: 'Mental health professionals are increasingly addressing...',
      excerpt: 'Experts discuss the impact of technology...',
      status: 'DRAFT',
      viewCount: 0,
      categoryId: categories[4].id,
      authorId: journalist.id,
    },
  ];

  const articles = await Promise.all(
    articlesData.map((article) => prisma.article.create({ data: article }))
  );
  console.log(`✅ Created ${articles.length} articles`);

  console.log('🎉 Database seeding completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`   - Users: 3 (reader, journalist, editor)`);
  console.log(`   - Categories: ${categories.length}`);
  console.log(`   - Articles: ${articles.length}`);
  console.log('\n🔐 Test Credentials:');
  console.log('   reader@example.com / password');
  console.log('   journalist@example.com / password');
  console.log('   editor@example.com / password');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
