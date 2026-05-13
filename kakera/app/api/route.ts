import { database } from "@/db/config/mongodb";

export async function GET() {
  const collections = await database.listCollections().toArray();
  return Response.json({ collections });
}
