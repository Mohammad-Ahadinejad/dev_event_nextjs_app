import mongoose, { type Connection } from 'mongoose';

/**
 * Global type declaration to store cached mongoose connection
 * This prevents TypeScript from complaining about adding custom properties to globalThis
 */
declare global {
    // eslint-disable-next-line no-var
    var mongoose: {
        conn: Connection | null;
        promise: Promise<Connection> | null;
    } | undefined;
}

/**
 * MongoDB connection URI from environment variables
 */
const MONGODB_URI = process.env.MONGODB_URI;



/**
 * Cached connection reference for reuse across hot reloads in development
 * Uses globalThis to persist the connection across module reloading
 */
const cached = global.mongoose ?? { conn: null, promise: null };

// Store back to global for persistence across hot reloads
if (!global.mongoose) {
    global.mongoose = cached;
}

/**
 * Establishes database connection with connection caching
 * 
 * In development mode, the connection is cached in the global object
 * to prevent creating multiple connections during hot module reloading.
 * 
 * In production, the cache still helps maintain a single connection instance.
 * 
 * @returns Promise resolving to the mongoose Connection object
 */
async function dbConnect(): Promise<Connection> {

    /**
    * Validates that the MongoDB URI is configured
    * @throws Error if MONGODB_URI is not defined
    */
    if (!MONGODB_URI) {
        throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
    }

    // Return cached connection if already established
    if (cached.conn) {
        return cached.conn;
    }

    // If a connection promise already exists, wait for it
    if (!cached.promise) {
        const opts = {
            bufferCommands: false, // Disable mongoose buffering, handle connections manually
        };

        // Create new connection promise
        cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
            return mongoose.connection;
        });
    }

    try {
        // Wait for connection to resolve
        cached.conn = await cached.promise;
    } catch (e) {
        // If connection fails, reset the promise so it can be retried
        cached.promise = null;
        throw e;
    }

    return cached.conn;
}

export default dbConnect;
