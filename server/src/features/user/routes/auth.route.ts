import express from 'express'
import { authClerk, getMe } from '../controllers/auth.controller.js'

const router = express.Router()

router.post('/webhooks', express.raw({ type: 'application/json' }), authClerk)
router.get('/me', getMe)

export default router