import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

const docs = [
  {
    title: 'Doc 1',
    content: 'Ceci est un document test sur les mathématiques niveau 9e AF.',
    source: 'MENFP',
    levelCode: '9AF',
    subjectCode: 'MATH',
    isOfficial: true,
  },
  {
    title: 'Doc 2',
    content: 'Ceci est un document test sur l\'histoire de la révolution haïtienne.',
    source: 'MENFP',
    levelCode: '9AF',
    subjectCode: 'HIST',
    isOfficial: true,
  },
]

console.log('Starting loop...')
for (const doc of docs) {
  console.log('Processing:', doc.title)
  const r = await db.document.create({
    data: {
      title: doc.title,
      source: doc.source,
      rawContent: doc.content,
      searchText: `${doc.title} ${doc.content}`.toLowerCase(),
      chunksJson: JSON.stringify([{ id: 0, text: doc.content, length: doc.content.length }]),
      levelCode: doc.levelCode,
      subjectCode: doc.subjectCode,
      isOfficial: doc.isOfficial,
      status: 'indexed',
      language: 'fr',
    },
  })
  console.log('Created:', r.id)
}
console.log('Done. Total:', await db.document.count())
await db.$disconnect()
