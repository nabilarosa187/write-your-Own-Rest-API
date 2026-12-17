import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

const include = { book: true, member: { select: { id: true, name: true } } };

export const listLoans = async ({ page = 1, size = 20 }) => {
  const [data, total] = await prisma.$transaction([
    prisma.loan.findMany({ include, orderBy: { id: 'desc' }, skip: (page - 1) * size, take: size }),
    prisma.loan.count(),
  ]);
  return { data, meta: { page, size, total } };
};

export const getLoan = async (id) => {
  const loan = await prisma.loan.findUnique({ where: { id }, include });
  if (!loan) throw new HttpError(404, 'Loan not found');
  return loan;
};

export const createLoan = async ({ bookId, memberId }) => {
  return prisma.$transaction(async (tx) => {
    const member = await tx.member.findUnique({ where: { id: memberId } });
    if (!member) throw new HttpError(404, 'Member not found');

    const { count } = await tx.book.updateMany({
      where: { id: bookId, stock: { gt: 0 } },
      data: { stock: { decrement: 1 } },
    });
    if (count === 0) throw new HttpError(409, 'Book not found or out of stock');

    return tx.loan.create({ data: { bookId, memberId }, include });
    });
};

export const updateLoan = async (id, { returnedAt }) => {
    return prisma.$transaction(async (tx) => {
    const loan = await tx.loan.findUnique({ where: { id } });
    if (!loan) throw new HttpError(404, 'Loan not found');
    if (loan.returnedAt) throw new HttpError(409, 'Book already returned');

    await tx.book.update({
    where: { id: loan.bookId },
    data: { stock: { increment: 1 } },
    });
    return tx.loan.update({
    where: { id },
    data: { returnedAt: returnedAt ?? new Date() },
    include,
    });
});
};