const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const { PrismaClient } = require(path.join(__dirname, '../services/exam-service/node_modules/@prisma/client/exam'));
const ec = new PrismaClient();

async function main() {
  const assignments = await ec.examAssignment.findMany({ include: { exam: true } });
  console.log('Assignments count:', assignments.length);
  assignments.forEach(a => console.log({
    id: a.id,
    examId: a.examId,
    candidateId: a.candidateId,
    status: a.status,
    sessionStatus: a.sessionStatus,
    startedAt: a.startedAt,
    tenantId: a.tenantId,
    screenshot: !!a.screenshot,
    examTitle: a.exam?.title
  }));
}

main().finally(() => ec.$disconnect());
