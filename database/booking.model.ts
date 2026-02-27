import mongoose, { Schema, Document, Model } from 'mongoose';

/**
 * IBooking interface extends Mongoose Document for TypeScript type safety
 */
export interface IBooking extends Document {
    eventId: mongoose.Types.ObjectId;
    email: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Booking schema definition
 */
const BookingSchema = new Schema<IBooking>(
    {
        eventId: {
            type: Schema.Types.ObjectId,
            ref: 'Event',
            required: [true, 'Event ID is required'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
        },
    },
    {
        timestamps: true, // Automatically manage createdAt and updatedAt
    }
);

// Add index on eventId for faster queries
BookingSchema.index({ eventId: 1 });

// Create compound index for common queries (events bookings by date)
BookingSchema.index({ eventId: 1, createdAt: -1 });

// Create index on email for user booking lookups
BookingSchema.index({ email: 1 });

// Enforce one booking per events per email
BookingSchema.index({ eventId: 1, email: 1 }, { unique: true, name: 'uniq_event_email' });

/**
 * Pre-save hook to validate eventId references an existing Event
 */
BookingSchema.pre('save', async function () {
    // Import Event here to avoid circular dependency
    const { default: Event } = await import('./event.model');

    // Check if eventId exists and corresponds to an existing Event
    const eventExists = await Event.exists({ _id: this.eventId });

    if (!eventExists) {
        throw new Error('Event not found. The referenced event ID does not exist.');
    }
});

/**
 * Booking model with type safety
 */
const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
