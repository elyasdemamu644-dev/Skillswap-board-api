import { PrismaClient, ListingType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.response.deleteMany();
  await prisma.listingSkill.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.skill.deleteMany();

  const skillNames = [
    "JavaScript", "Node.js", "Express.js", "PostgreSQL",
    "Prisma", "Python", "Git", "Graphic Design", "Figma"
  ];

  const skills = {};
  for (const name of skillNames) {
    skills[name] = await prisma.skill.create({ data: { name } });
  }

  const listings = [
    {
      title: "I can teach beginner Node.js and Express",
      description: "I can help beginners understand REST APIs, Express routes, controllers and services.",
      type: ListingType.OFFERING,
      authorName: "Abel",
      contact: "abel@example.com",
      skillNames: ["Node.js", "Express.js", "JavaScript"]
    },
    {
      title: "I want to learn PostgreSQL and Prisma",
      description: "Looking for someone who can explain relational database design, migrations and Prisma queries.",
      type: ListingType.WANTED,
      authorName: "Sara",
      contact: "sara@example.com",
      skillNames: ["PostgreSQL", "Prisma"]
    },
    {
      title: "I can teach Git and GitHub basics",
      description: "Learn commits, branches, remotes, pull requests and basic collaboration workflows.",
      type: ListingType.OFFERING,
      authorName: "Daniel",
      contact: "daniel@example.com",
      skillNames: ["Git", "JavaScript"]
    },
    {
      title: "I want to learn Figma",
      description: "I want practical help learning Figma basics and simple UI design.",
      type: ListingType.WANTED,
      authorName: "Mimi",
      skillNames: ["Figma", "Graphic Design"]
    }
  ];

  for (const item of listings) {
    const created = await prisma.listing.create({
      data: {
        title: item.title,
        description: item.description,
        type: item.type,
        authorName: item.authorName,
        contact: item.contact,
        skills: {
          create: item.skillNames.map(name => ({
            skill: { connect: { id: skills[name].id } }
          }))
        }
      }
    });

    if (created.title.includes("Node.js")) {
      await prisma.response.create({
        data: {
          listingId: created.id,
          name: "Hana",
          message: "I am interested. I have basic JavaScript knowledge and would like to join."
        }
      });
    }
  }

  console.log("Seed completed successfully.");
}

main()
  .catch(error => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
