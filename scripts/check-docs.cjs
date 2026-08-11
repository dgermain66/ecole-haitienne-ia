// Quick check script
const { PrismaClient } = require('@prisma/client')
const db = new PrismaClient()
;(async () => {
  const count = await db.document.count()
  console.log('Documents:', count)
  const docs = await db.document.findMany({ take: 5, select: { id: true, title: true, isOfficial: true } })
  console.log(JSON.stringify(docs, null, 2))
  await db.$disconnect()
})()
