import prisma from "../../../lib/prisma.js";
import type { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import { generateGeminiResponse } from "../utils/gemini.js";
import { getIo } from "../../../lib/socket.js";

export const getMessages = async (req: Request, res: Response) => {
    try {
        const { chatId } = req.params;
        const messages = await prisma.message.findMany({
            where: { chatRoomId: chatId as string },
            orderBy: { createdAt: 'asc' }
        });
        return res.json(messages);
    } catch (err) {
        console.error('Error getting messages:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
};

export const postMessage = async (req: Request, res: Response) => {
    try {
        const { message, roomId, model = "gemini-1.5-flash" } = req.body;
        const auth = getAuth(req);

        if (!auth?.userId) return res.status(401).json({ error: 'Unauthorized' });

        const user = await prisma.user.findUnique({
            where: { clerkId: auth.userId }
        });

        if (!user) return res.status(404).json({ error: 'User not found in database' });

        const room = await prisma.chatRoom.upsert({
            where: { id: roomId },
            update: {},
            create: {
                id: roomId,
                userId: user.id,
                title: message.substring(0, 50) + "..."
            }
        });

        const userMessage = await prisma.message.create({
            data: {
                message,
                chatRoomId: room.id,
                role: 'USER'
            }
        });

        // Broadcast user message
        getIo().to(roomId).emit('receive_message', userMessage);
        res.status(200).json({ message: "Generating response..." });

        const proRes = await generateGeminiResponse(model, message, "pro-instruction", (chunk) => {
            getIo().to(roomId).emit('ai_chunk', { role: 'AI_PRO', text: chunk });
        });
        const consRes = await generateGeminiResponse(model, message, "cons-instruction", (chunk) => {
            getIo().to(roomId).emit('ai_chunk', { role: 'AI_CONS', text: chunk });
        });
        const modRes = await generateGeminiResponse(model, message, "moderator-instruction", (chunk) => {
            getIo().to(roomId).emit('ai_chunk', { role: 'MODERATOR', text: chunk });
        });

        const proMessageStr = proRes || "Pro side failed to respond.";
        const consMessageStr = consRes || "Cons side failed to respond.";
        const modMessageStr = modRes || "Moderator failed to respond.";

        await prisma.message.createMany({
            data: [
                {
                    message: proMessageStr,
                    chatRoomId: room.id,
                    role: 'AI_PRO'
                },
                {
                    message: consMessageStr,
                    chatRoomId: room.id,
                    role: 'AI_CONS'
                },
                {
                    message: modMessageStr,
                    chatRoomId: room.id,
                    role: 'MODERATOR'
                }
            ]
        })
    } catch (err) {
        console.error('Error posting message:', err);
        if (!res.headersSent) {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }
};
