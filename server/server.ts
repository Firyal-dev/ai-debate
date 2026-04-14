import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import userRouter from './src/features/user/routes/auth.route.js'
import chatRouter from './src/features/chatRoom/routes/chatRoom.route.js'
import messageRouter from './src/features/message/routes/message.route.js'
import { clerkMiddleware } from '@clerk/express'
import { createServer } from 'http'
import { setupSocket } from './src/features/message/utils/socket.js'
import { initSocket } from './src/lib/socket.js'

const app = express()
const httpServer = createServer(app)
const port = process.env.PORT || 3000

// Initialize socket
const io = initSocket(httpServer, process.env.CLIENT_APP_URL!)

app.use(cors({
    origin: process.env.CLIENT_APP_URL,
}))

app.use(express.json())
app.use(clerkMiddleware())

app.use('/api', userRouter)
app.use('/api', chatRouter)
app.use('/api', messageRouter)

setupSocket(io)

httpServer.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})