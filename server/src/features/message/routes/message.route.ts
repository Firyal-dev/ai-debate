import express from 'express'
import { getMessages, postMessage } from '../controllers/message.controller.js'

const router = express.Router()

router.get('/messages/:chatId', getMessages)
router.post('/chat', postMessage)

export default router
