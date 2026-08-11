import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

console.log('Test 1: connecting...')
console.log('Test 2: counting...')
const cnt = await db.document.count()
console.log('Count:', cnt)
console.log('Test 3: creating a small doc...')
const r = await db.document.create({
  data: {
    title: 'T',
    source: 'X',
    rawContent: 'small',
    searchText: 'small',
    chunksJson: '[]',
    status: 'indexed',
  },
})
console.log('Created:', r.id)
await db.$disconnect()
console.log('Done')
