import express from 'express';
import { Op } from 'sequelize';
import { body, param, query, validationResult } from 'express-validator';
import { Customer } from '../models/Customer.js';
import { parsePagination } from '../utils/pagination.js';
import { authenticateJWT } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateJWT);

router.get(
  '/',
  [
    query('q').optional().isString(),
    query('limit').optional().isInt({ min: 1, max: 100 }),
    query('page').optional().isInt({ min: 1 })
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { q } = req.query;
    const { limit, offset, page } = parsePagination(req.query);

    const where = {};
    if (q) {
      where[Op.or] = [
        { name: { [Op.like]: `%${q}%` } },
        { company_name: { [Op.like]: `%${q}%` } },
        { email: { [Op.like]: `%${q}%` } },
        { phone: { [Op.like]: `%${q}%` } }
      ];
    }

    if (req.user.role !== 'admin') {
      where.owner_user_id = req.user.id;
    }

    const { rows, count } = await Customer.findAndCountAll({ where, limit, offset, order: [['id', 'DESC']] });
    res.json({ data: rows, meta: { total: count, page, limit, totalPages: Math.ceil(count / limit) } });
  }
);

router.post(
  '/',
  [body('name').isString().notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const payload = { ...req.body, owner_user_id: req.user.id };
    const created = await Customer.create(payload);
    res.status(201).json(created);
  }
);

router.get(
  '/:id',
  [param('id').isInt()],
  async (req, res) => {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && customer.owner_user_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.json(customer);
  }
);

router.put(
  '/:id',
  [param('id').isInt(), body('name').optional().isString().notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && customer.owner_user_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await customer.update(req.body);
    res.json(customer);
  }
);

router.delete(
  '/:id',
  [param('id').isInt()],
  async (req, res) => {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && customer.owner_user_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await customer.destroy();
    res.json({ success: true });
  }
);

export default router;
