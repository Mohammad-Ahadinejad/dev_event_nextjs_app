import mongoose, { Schema, type Document, type Model } from 'mongoose';

/**
 * IEvent interface extends Mongoose Document for TypeScript type safety
 */
export interface IEvent extends Document {
    title: string;
    slug: string;
    description: string;
    overview: string;
    image: string;
    venue: string;
    location: string;
    date: string;
    time: string;
    mode: string;
    audience: string;
    agenda: string[];
    organizer: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Event schema definition
 */
const EventSchema = new Schema<IEvent>(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
        },
        slug: {
            type: String,
            unique: true,
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
        },
        overview: {
            type: String,
            required: [true, 'Overview is required'],
        },
        image: {
            type: String,
            required: [true, 'Image is required'],
        },
        venue: {
            type: String,
            required: [true, 'Venue is required'],
        },
        location: {
            type: String,
            required: [true, 'Location is required'],
        },
        date: {
            type: String,
            required: [true, 'Date is required'],
        },
        time: {
            type: String,
            required: [true, 'Time is required'],
        },
        mode: {
            type: String,
            required: [true, 'Mode is required'],
            enum: ['online', 'offline', 'hybrid'],
        },
        audience: {
            type: String,
            required: [true, 'Audience is required'],
        },
        agenda: {
            type: [String],
            required: [true, 'Agenda is required'],
            validate: {
                validator: (arr: string[]) => arr.length > 0,
                message: 'Agenda must contain at least one item',
            },
        },
        organizer: {
            type: String,
            required: [true, 'Organizer is required'],
        },
        tags: {
            type: [String],
            required: [true, 'Tags are required'],
            validate: {
                validator: (arr: string[]) => arr.length > 0,
                message: 'Tags must contain at least one item',
            },
        },
    },
    {
        timestamps: true, // Automatically manage createdAt and updatedAt
    }
);

// Add unique index on slug
EventSchema.index({ slug: 1 }, { unique: true });

/**
 * Pre-save hook for slug generation and date normalization
 */
EventSchema.pre('save', function (next) {
    // Generate slug from title only if title changed or slug doesn't exist
    if (this.isModified('title') || !this.slug) {
        // Create URL-friendly slug from title
        this.slug = this.title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '') // Remove special characters
            .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
            .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
    }

    // Normalize date to ISO format
    if (this.isModified('date')) {
        const dateObj = new Date(this.date);
        if (!isNaN(dateObj.getTime())) {
            this.date = dateObj.toISOString().split('T')[0]; // YYYY-MM-DD format
        }
    }

    // Normalize time to 24-hour format (HH:MM)
    if (this.isModified('time')) {
        // Handle 12-hour format conversion if needed
        const timeMatch = this.time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
        if (timeMatch) {
            let hours = parseInt(timeMatch[1], 10);
            const minutes = timeMatch[2];
            const period = timeMatch[3]?.toUpperCase();

            if (period === 'PM' && hours !== 12) {
                hours += 12;
            } else if (period === 'AM' && hours === 12) {
                hours = 0;
            }

            this.time = `${hours.toString().padStart(2, '0')}:${minutes}`;
        }
    }

    // Validate required fields are non-empty
    const requiredFields = [
        'title',
        'description',
        'overview',
        'image',
        'venue',
        'location',
        'date',
        'time',
        'mode',
        'audience',
        'agenda',
        'organizer',
        'tags',
    ];

    for (const field of requiredFields) {
        const value = this.get(field);
        if (!value || (Array.isArray(value) && value.length === 0)) {
            throw new Error(`${field} cannot be empty`);
        }
    }
});

/**
 * Event model with type safety
 */
const Event: Model<IEvent> = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

export default Event;
