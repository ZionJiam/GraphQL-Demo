import { users } from "@/lib/data";

let restCallCount = 0;

export async function GET() {
  restCallCount++;
  return Response.json({ users, restCallCount });
}
