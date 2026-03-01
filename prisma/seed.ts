import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Clear existing
  await prisma.matchSkillDetail.deleteMany()
  await prisma.match.deleteMany()
  await prisma.projectApplicant.deleteMany()
  await prisma.bookmark.deleteMany()
  await prisma.notification.deleteMany()
  await prisma.requiredSkill.deleteMany()
  await prisma.project.deleteMany()
  await prisma.userSkill.deleteMany()
  await prisma.userInterest.deleteMany()
  await prisma.socialLink.deleteMany()
  await prisma.account.deleteMany()
  await prisma.session.deleteMany()
  await prisma.user.deleteMany()

  // Create Users
  const alex = await prisma.user.create({
    data: {
      name: "Alex Designer",
      email: "alex@college.edu",
      bio: "UI/UX student looking to build beautiful apps.",
      department: "DESIGN",
      semester: "JUNIOR_1",
      isProfileComplete: true,
      skills: {
        create: [
          { name: "Figma", level: 5, category: "Design" },
          { name: "Tailwind CSS", level: 3, category: "Frontend" }
        ]
      }
    }
  })

  const sarah = await prisma.user.create({
    data: {
      name: "Sarah Coder",
      email: "sarah@college.edu",
      bio: "Full-stack engineer building scalable systems.",
      department: "COMPUTER_SCIENCE",
      semester: "SENIOR_2",
      isProfileComplete: true,
      skills: {
        create: [
          { name: "React", level: 5, category: "Frontend" },
          { name: "Node.js", level: 4, category: "Backend" },
          { name: "Prisma", level: 4, category: "Database" }
        ]
      }
    }
  })

  // Create Projects
  const project1 = await prisma.project.create({
    data: {
      title: "Campus Ride Sharing App",
      description: "Building an app for students to share rides to the airport. Need a strong backend dev.",
      status: "OPEN",
      ownerId: alex.id,
      requiredSkills: {
        create: [
          { name: "Node.js", weight: 5 },
          { name: "PostgreSQL", weight: 4 },
          { name: "React", weight: 3 }
        ]
      }
    }
  })

  console.log('Seeded database successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
