import { PrismaClient } from '../generated/prisma/index.js'
const prisma = new PrismaClient()

async function main() {
  const newTestTask = await prisma.task.create({
    data: {
      title: 'Initial Task',
      description: 'Testing Purposes',
      type: {
        create: {
          title: 'Test',
        },
      },
      status: {
        create: {
          priority: 0,
          title: 'In Progress',
        },
      },
    },
  })
  console.log(newTestTask)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
