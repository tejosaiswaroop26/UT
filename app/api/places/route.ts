export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

// Simple caching for Mongoose in a serverless environment
let cached = (global as any).mongoose;
if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((m) => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

const PlaceSchema = new mongoose.Schema({
  name: String,
  foodType: String,
  locationGroup: String,
  mapLink: String,
  rating: Number,
}, { timestamps: true });

// Prevent model overwrite errors during hot-reloads
const Place = mongoose.models.Place || mongoose.model('Place', PlaceSchema);
export async function GET() {
  try {
    await connectDB();
    const places = await Place.find({}).sort({ createdAt: -1 });
    return NextResponse.json(places);
  } catch (error) {
    console.error("💥 MongoDB GET Error:", error); // Add this!
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const newPlace = await Place.create(body);
    return NextResponse.json(newPlace, { status: 201 });
  } catch (error) {
    console.error("💥 MongoDB POST Error:", error); // Add this!
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  }
}