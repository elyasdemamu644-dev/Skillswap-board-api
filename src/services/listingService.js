import prisma from "../lib/prisma.js";

const skillSelect = {
  skill: {
    select: { id: true, name: true }
  }
};

export async function getListings({ type, skill, search, page, limit }) {
  const where = {};

  if (type) where.type = type;

  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } }
    ];
  }

  if (skill) {
    where.skills = {
      some: {
        skill: { name: { equals: skill, mode: "insensitive" } }
      }
    };
  }

  const [items, total] = await Promise.all([
    prisma.listing.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        skills: { select: skillSelect },
        _count: { select: { responses: true } }
      }
    }),
    prisma.listing.count({ where })
  ]);

  return {
    data: items.map(item => ({
      ...item,
      skills: item.skills.map(x => x.skill)
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}

export async function getListingById(id) {
  const listing = await prisma.listing.findUnique({
    where: { id },
    include: {
      skills: { select: skillSelect },
      responses: {
        orderBy: { createdAt: "desc" },
        take: 10,
        select: {
          id: true,
          name: true,
          message: true,
          createdAt: true
        }
      },
      _count: { select: { responses: true } }
    }
  });

  if (!listing) return null;

  return {
    ...listing,
    skills: listing.skills.map(x => x.skill)
  };
}

export async function createListing(data) {
  const { skillIds, ...listingData } = data;

  return prisma.listing.create({
    data: {
      ...listingData,
      skills: {
        create: skillIds.map(skillId => ({
          skill: { connect: { id: skillId } }
        }))
      }
    },
    include: {
      skills: { select: skillSelect }
    }
  });
}

export async function updateListing(id, data) {
  return prisma.listing.update({
    where: { id },
    data,
    include: {
      skills: { select: skillSelect }
    }
  });
}

export async function deleteListing(id) {
  return prisma.listing.delete({ where: { id } });
}

export async function getResponses(listingId) {
  return prisma.response.findMany({
    where: { listingId },
    orderBy: { createdAt: "desc" }
  });
}

export async function createResponse(listingId, data) {
  return prisma.response.create({
    data: { listingId, ...data }
  });
}
