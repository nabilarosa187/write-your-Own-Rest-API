import * as loanService from '../services/loan.service.js';

export const index = async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  res.json(await loanService.listLoans({ page }));
};

export const show = async (req, res) => {
  res.json(await loanService.getLoan(Number(req.params.id)));
};

export const store = async (req, res) => {
  res.status(201).json(await loanService.createLoan(req.body));
};

export const update = async (req, res) => {
  res.json(await loanService.updateLoan(Number(req.params.id), req.body));
};