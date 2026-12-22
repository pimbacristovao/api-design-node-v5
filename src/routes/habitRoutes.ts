import { Router } from 'express'
import { z } from 'zod'
import { validateBody, validateParams } from '../middleware/validation.ts'
import { authenticateToken } from '../middleware/auth.ts'
import {
  createHabit,
  getUserHabits,
  updateHabit,
} from '../controllers/habitController.ts'

const createHabitSchema = z.object({
  name: z.string(),
  description: z.string(),
  frequency: z.string(),
  targetCount: z.number(),
  tagIds: z.array(z.string()).optional(),
})

const completeParamsSchema = z.object({
  id: z.string(),
})

const router = Router()

router.use(authenticateToken)

// Habit-specific routes
router.post('/', validateBody(createHabitSchema), createHabit)
router.get('/', getUserHabits)
router.patch('/:id', updateHabit)
router.delete('/:id', validateParams(completeParamsSchema), (req, res) => {
  res.status(201).json({ message: 'Habit deleted' })
})

// Habit completion routes
router.post(
  '/:id/complete',
  validateParams(completeParamsSchema),
  validateBody(createHabitSchema),
  (req, res) => {
    res.json({ message: `Mark habit ${req.params.id} complete` })
  },
)

router.get('/:id/stats', (req, res) => {
  res.json({ message: `Get stats for habit ${req.params.id}` })
})

export default router
