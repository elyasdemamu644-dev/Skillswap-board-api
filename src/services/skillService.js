import prisma from "../lib/prisma.js";

export function getSkills() {
  return prisma.skill.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      _count: { select: { listings: true } }
    }
  });
}
