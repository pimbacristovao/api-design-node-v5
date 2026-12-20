import { Router } from 'express'
import { z } from 'zod'
import { validateBody, validateParams } from '../middlewares/validation.ts'

const createHabitSchema = z.object({
  name: z.string(),
})

const completeParamsSchema = z.object({
  id: z.string(),
})

const router = Router()

// Habit-specific routes
router.get('/', (req, res) => {
  res.json({ message: 'Get all habits' })
})

router.post('/', validateBody(createHabitSchema), (req, res) => {
  res.status(201).json({ message: 'Habit created' })
})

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
