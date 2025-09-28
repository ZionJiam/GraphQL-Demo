import { users, posts } from "@/lib/data";

let restCallCount = 0;

// export async function GET(req, { params }) {
//   restCallCount++;
//   const { id } = params;
//   const user = users.find(u => u.id === id);
//   const userPosts = posts.filter(p => p.authorId === id);

//   if (!user) return Response.json({ error: "User not found" }, { status: 404 });

//   // RETURN EVERYTHING (over-fetching)
//   return Response.json({
//     ...user,
//     posts: userPosts,
//     restCallCount,
//   });
// }


export async function GET(req, { params }) {
  restCallCount++;
  const { id } = params;
  const user = users.find(u => u.id === id);
  const userPosts = posts.filter(p => p.authorId === id);

  if (!user) return Response.json({ error: "User not found" }, { status: 404 });

  // SELECT ONLY NAME + POST TITLES (like GraphQL)
  const filteredUser = {
    name: user.name,
    posts: userPosts.map(post => ({ title: post.title })),
  };

  return Response.json(filteredUser);
}

