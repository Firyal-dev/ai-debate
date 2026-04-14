import type { Request, Response } from "express";
import prisma from "../../../lib/prisma.js";

export const getChatRooms = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const chatRooms = await prisma.chatRoom.findMany({
            where: {
                user: {
                    clerkId: userId as string
                },
                OR: [
                    { deletedAt: null },
                    { deletedAt: { isSet: false } }
                ],
                isArchived: false
            },
            orderBy: { createdAt: 'desc' }
        });
        return res.json(chatRooms);
    } catch (err) {
        console.error('Error getting chat rooms:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
};

export const deleteChatRoom = async (req: Request, res: Response) => {
    try {
        const { chatId } = req.params

        const chatRoom = await prisma.chatRoom.findUnique({
            where: { id: chatId as string }
        });

        if (!chatRoom) return res.status(404).json({ error: 'Chat room not found' });

        await prisma.chatRoom.update({
            where: { id: chatId as string },
            data: {
                deletedAt: new Date()
            }
        });

        return res.json({ success: true });
    } catch (err) {
        console.error('Error deleting chat room:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

export const archiveChatRoom = async (req: Request, res: Response) => {
    try {
        const { chatId } = req.params

        const chatRoom = await prisma.chatRoom.findUnique({
            where: { id: chatId as string }
        });

        if (!chatRoom) return res.status(404).json({ error: 'Chat room not found' });

        await prisma.chatRoom.update({
            where: { id: chatId as string },
            data: {
                isArchived: true
            }
        });

        return res.json({ success: true });
    } catch (err) {
        console.error('Error archiving chat room:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

export const unarchiveChatRoom = async (req: Request, res: Response) => {
    try {
        const { chatId } = req.params

        const chatRoom = await prisma.chatRoom.findUnique({
            where: { id: chatId as string }
        });

        if (!chatRoom) return res.status(404).json({ error: 'Chat room not found' });

        await prisma.chatRoom.update({
            where: { id: chatId as string },
            data: {
                isArchived: false
            }
        });

        return res.json({ success: true });
    } catch (err) {
        console.error('Error archiving chat room:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

export const getArchivedChatRooms = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params

        const chatRooms = await prisma.chatRoom.findMany({
            where: {
                user: {
                    clerkId: userId as string
                },
                OR: [
                    { deletedAt: null },
                    { deletedAt: { isSet: false } }
                ],
                isArchived: true
            },
            orderBy: { createdAt: 'desc' }
        });

        return res.json(chatRooms);
    } catch (err) {
        console.error('Error getting archived chat rooms:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}