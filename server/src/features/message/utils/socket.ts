import type { Server } from "socket.io";

export const setupSocket = (io: Server) => {
    io.on('connection', (socket) => {
        console.log('a user connected', socket.id)

        socket.on('disconnect', () => {
            console.log('user disconnected', socket.id)
        })

        socket.on('join_room', (data) => {
            socket.join(data.roomId)
            console.log('user joined room', data)
        })

        socket.on('leave_room', (data) => {
            socket.leave(data.roomId)
            console.log('user left room', data)
        })

        socket.on('send_message', (data) => {
            io.to(data.roomId).emit('receive_message', data)
            console.log('user sent message', data)
        })

        socket.on('ai_chunk', (data) => {
            io.to(data.roomId).emit('ai_chunk', data)
        })
    })
}