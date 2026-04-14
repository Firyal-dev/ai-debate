import type { Request, Response } from "express";
import { verifyWebhook } from '@clerk/express/webhooks'
import prisma from "../../../lib/prisma.js";
import { getAuth } from "@clerk/express";

export const getMe = async (req: Request, res: Response) => {
    try {
        const auth = getAuth(req)
        if (!auth?.userId) return res.status(401).json({ error: 'Unauthorized' })

        const user = await prisma.user.findUnique({
            where: {
                clerkId: auth.userId,
            },
            include: {
                chatRooms: true
            }
        })
        return res.json(user)
    } catch (err) {
        console.error('Error getting user:', err)
        return res.status(500).json({ error: 'Error getting user' })
    }
}

export const authClerk = async (req: Request, res: Response) => {
    try {
        const evt = await verifyWebhook(req)

        const { id } = evt.data
        const eventType = evt.type
        console.log(`Received webhook with ID ${id} and event type of ${eventType}`)
        console.log('Webhook payload:', evt.data)

        if (eventType === 'user.created') {
            await prisma.user.upsert({
                where: {
                    clerkId: id as string,
                },
                update: {
                    clerkId: id as string,
                },
                create: {
                    clerkId: id as string,
                }
            })

            console.log('User created')
        }

        return res.send({ message: 'Webhook received' })
    } catch (err) {
        console.error('Error verifying webhook:', err)
        return res.status(400).send('Error verifying webhook')
    }
}