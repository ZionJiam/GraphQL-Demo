export const users = [
  {
    id: "1",
    name: "Alice",
    email: "alice@example.com",
    profilePicture: "/alice.png",
    bio: "Frontend Developer",
  },
  {
    id: "2",
    name: "Bob",
    email: "bob@example.com",
    profilePicture: "/bob.png",
    bio: "Backend Developer",
  },
];

export const posts = [
  {
    id: "101",
    title: "Hello World",
    content: "This is my first post",
    likes: 120,
    comments: [
      { id: "c1", text: "Great post!", userId: "2" },
      { id: "c2", text: "Nice!", userId: "1" },
    ],
    authorId: "1",
  },
  {
    id: "102",
    title: "GraphQL Rocks",
    content: "Way better than REST",
    likes: 200,
    comments: [],
    authorId: "1",
  },
  {
    id: "103",
    title: "REST Forever",
    content: "Some people still love REST",
    likes: 50,
    comments: [],
    authorId: "2",
  },
];
