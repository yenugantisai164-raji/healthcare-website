
import mongoose from "mongoose";

const MONGODB_URI: string = process.env.MONGODB_URI || "";

if (!MONGODB_URI) {
    throw new Error("Please add MONGODB_URI to environment variables");
}

const cached = globalThis as typeof globalThis & {
    mongoose?: {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
    };
};

if (!cached.mongoose) {
    cached.mongoose = {
        conn: null,
        promise: null,
    };
}

async function connectDB() {
    if (cached.mongoose!.conn) {
        return cached.mongoose!.conn;
    }

    if (!cached.mongoose!.promise) {
        cached.mongoose!.promise = mongoose.connect(MONGODB_URI);
    }

    cached.mongoose!.conn = await cached.mongoose!.promise;
    return cached.mongoose!.conn;
}

export default connectDB;
