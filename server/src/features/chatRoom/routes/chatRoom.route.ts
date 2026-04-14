import express from 'express'
import { getChatRooms, deleteChatRoom, archiveChatRoom, unarchiveChatRoom, getArchivedChatRooms } from '../controllers/chatRoom.controller.js'

const router = express.Router()

router.get('/rooms/:userId', getChatRooms)
router.delete('/rooms/:chatId', deleteChatRoom)
router.patch('/rooms/:chatId/archive', archiveChatRoom)
router.patch('/rooms/:chatId/unarchive', unarchiveChatRoom)
router.get('/rooms/:userId/archived', getArchivedChatRooms)

export default router
