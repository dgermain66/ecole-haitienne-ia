// Link demo parent → demo student
import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

async function main() {
  const parent = await db.parent.findFirst({
    include: { user: true },
  })
  const student = await db.student.findFirst({
    include: { user: true },
  })
  if (!parent || !student) {
    console.log('No parent or student found')
    return
  }
  await db.parent.update({
    where: { id: parent.id },
    data: { studentIds: JSON.stringify([student.id]) },
  })
  console.log(`✓ Linked ${parent.user.email} → ${student.user.email}`)

  // Also add a few grades for the student so bulletin has data
  const math = await db.subject.findUnique({ where: { code: 'MATH' } })
  const fr = await db.subject.findUnique({ where: { code: 'FR' } })
  const hist = await db.subject.findUnique({ where: { code: 'HIST' } })
  
  if (math) {
    await db.grade.create({ data: { studentId: student.id, subjectId: math.id, periodType: 'trimestre', periodLabel: 'trimestre1', score: 16, maxScore: 20, weight: 1, appreciation: 'Très bon travail' } })
    await db.grade.create({ data: { studentId: student.id, subjectId: math.id, periodType: 'trimestre', periodLabel: 'trimestre1', score: 14, maxScore: 20, weight: 1 } })
  }
  if (fr) {
    await db.grade.create({ data: { studentId: student.id, subjectId: fr.id, periodType: 'trimestre', periodLabel: 'trimestre1', score: 15, maxScore: 20, weight: 1, appreciation: 'Bonne participation' } })
    await db.grade.create({ data: { studentId: student.id, subjectId: fr.id, periodType: 'trimestre', periodLabel: 'trimestre1', score: 13, maxScore: 20, weight: 1 } })
  }
  if (hist) {
    await db.grade.create({ data: { studentId: student.id, subjectId: hist.id, periodType: 'trimestre', periodLabel: 'trimestre1', score: 17, maxScore: 20, weight: 1, appreciation: 'Excellent' } })
    await db.grade.create({ data: { studentId: student.id, subjectId: hist.id, periodType: 'trimestre', periodLabel: 'trimestre1', score: 12, maxScore: 20, weight: 1 } })
  }
  
  // Add some attendance records
  for (let i = 0; i < 20; i++) {
    await db.attendance.create({
      data: {
        studentId: student.id,
        date: new Date(Date.now() - i * 86400000),
        status: i % 7 === 0 ? 'absent' : i % 5 === 0 ? 'late' : 'present',
      },
    })
  }
  
  console.log('✓ Demo grades and attendance added')
}

main().catch(console.error).finally(() => db.$disconnect())
