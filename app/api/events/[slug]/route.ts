import { Event, IEvent } from "@/database";
import dbConnect from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";

type RouteParams = {
    params: Promise<{
        slug: string;
    }>;
}


export async function GET(req: NextRequest, { params }: RouteParams): Promise<NextResponse> {
    try {
        await dbConnect();
        const { slug } = await params;

        if (!slug || typeof slug !== 'string' || slug.trim() === ``) {
            return NextResponse.json({ message: "Invalid or missing slug" }, { status: 400 })
        }

        const sanitizeSlug = slug.trim().toLowerCase();

        const event: IEvent | null = await Event.findOne({ slug: sanitizeSlug }).lean();

        if (!event) {
            return NextResponse.json({ message: "Event failed to fetch" }, { status: 404 })
        }

        return NextResponse.json({ message: "Event fetched successfully", event }, { status: 201 })

    } catch (err) {
        return NextResponse.json({ message: "Event fetching failed", error: err instanceof Error ? err.message : "Unknown" }, { status: 500 })
    }
}