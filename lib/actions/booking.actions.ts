'use server';

import {Booking, IBooking} from "@/database";
import connectDB from "@/lib/mongodb";

type BookingResult =
    | { success: true; booking: IBooking }
    | { success: false; error: unknown }

export const createBooking = async ({eventId, slug, email} : {eventId: string, slug: string, email: string}): Promise<BookingResult> => {
    try {
        await connectDB();
        const booking = ( await Booking.create({eventId, slug, email})).lean();
        return { success: true, booking };
    } catch (e) {
        console.error('create booking failed', e);
        return { success: false, error: e };
    }
}