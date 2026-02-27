'use server'

import { Booking } from "@/database";
import dbConnect from "../mongodb"

export async function createBooking({eventId, email}:{eventId:string, email:string}) {
    try {
        await dbConnect();
        await Booking.create({eventId, email});
        return {success: true}

    } catch (error) {
        return {success: false}
    }
}