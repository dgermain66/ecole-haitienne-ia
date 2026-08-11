import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

console.log('Starting test...')
const result = await db.document.create({
  data: {
    title: 'Test doc',
    source: 'test',
    rawContent: 'Ceci est un test de contenu',
    searchText: 'test contenu',
    status: 'indexed',
  },
})
console.log('Created:', result.id)
const count = await db.document.count()
console.log('Total:', count)
await db.$disconnect()
