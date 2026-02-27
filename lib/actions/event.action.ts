"use server"

import { Event, IEvent } from "@/database";
import dbConnect from "../mongodb"
import { error } from "console";


export async function getSimilarEventsBySlug(slug: string) {
    try {
        await dbConnect();
        const sanitizeSlug = slug.trim().toLowerCase();
        const event: IEvent | null = await Event.findOne({ slug: sanitizeSlug });
        if (!event) throw error('')

        return await Event.find({ _id: { $ne: event._id}, tags: { $in: event.tags } }).lean()
    } catch (err) {
        return []
    }
}