import prisma from '../config/database';

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { name: 'asc' },
  });
}

export async function getCategoryById(id: string) {
  return prisma.category.findUnique({
    where: { id },
  });
}

export async function createCategory(data: { name: string }) {
  const slug = data.name.toLowerCase().replace(/\s+/g, '-');

  return prisma.category.create({
    data: {
      name: data.name,
      slug,
    },
  });
}

export async function updateCategory(id: string, data: { name?: string }) {
  const updateData: any = { ...data };

  if (data.name) {
    updateData.slug = data.name.toLowerCase().replace(/\s+/g, '-');
  }

  return prisma.category.update({
    where: { id },
    data: updateData,
  });
}

export async function deleteCategory(id: string) {
  return prisma.category.delete({
    where: { id },
  });
}
