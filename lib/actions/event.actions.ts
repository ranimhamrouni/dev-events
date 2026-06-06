'use server';

import connectDB from "@/lib/mongodb";
import Event from "@/database/event.model";
import type {IEvent} from "@/database/event.model";
import {cacheLife} from "next/cache";

export const getEvents = async () : Promise<IEvent[]> => {


    try {
        await connectDB();

        const events =  await Event.find().lean();
        console.log('events from DB:', events.length);
        return events as IEvent[];

    } catch(e) {
        console.error('getEvents error: ',e);
        return [];
    }
}

export const getEventBySlug = async (slug: string) => {
    'use cache';
    cacheLife('hours');

    try {
        await connectDB();
        const events = await Event.findOne({slug}).lean();
        return events as IEvent;
    } catch {
        return null;
    }
}

export const getSimilarEventsBySlug = async (slug : string) => {
    'use cache';
    cacheLife('hours');

    try {
        await connectDB();

        const event = await Event.findOne({ slug });
        return await Event.find({
            _id: { $ne: event._id },
            tags: { $in: event.tags }
        }).lean();
    }catch {
        return[];
    }
}