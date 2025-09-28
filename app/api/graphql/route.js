import { createYoga, createSchema } from "graphql-yoga";
import { users, posts } from "@/lib/data";

let graphqlCallCount = 0;

const typeDefs = /* GraphQL */ `
  type Comment {
    id: ID!
    text: String!
    userId: ID!
  }

  type User {
    id: ID!
    name: String!
    email: String!
    profilePicture: String
    bio: String
    posts: [Post!]!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    likes: Int!
    comments: [Comment!]!
    author: User!
  }

  type Query {
    user(id: ID!): User
  }
`;

const resolvers = {
  Query: {
    user: (_, { id }) => {
      graphqlCallCount++;
      return users.find(u => u.id === id);
    },
  },
  User: {
    posts: (parent) => posts.filter(p => p.authorId === parent.id),
  },
  Post: {
    author: (parent) => users.find(u => u.id === parent.authorId),
  },
};

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: "/api/graphql",
  context: () => ({ graphqlCallCount }),
});

export { yoga as GET, yoga as POST };
