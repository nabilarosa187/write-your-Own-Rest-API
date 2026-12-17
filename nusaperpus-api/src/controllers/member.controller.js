import * as memberService from '../services/member.service.js';

export const index = async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    res.json(await memberService.listMembers({ q: req.query.q, page }));
};

export const show = async (req, res) => {
    res.json(await memberService.getMember(Number(req.params.id)));
};

export const store = async (req, res) => {
    res.status(201).json(await memberService.createMember(req.body));
};

export const update = async (req, res) => {
    res.json(await memberService.updateMember(Number(req.params.id), req.body));
};