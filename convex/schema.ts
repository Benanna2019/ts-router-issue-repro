
import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

// The schema is entirely optional.
// You can delete this file (schema.ts) and the
// app will continue to work.
// The schema provides more precise TypeScript types.
export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.optional(v.string()),
    image: v.optional(v.string()),
    userId: v.optional(v.string()),
    role: v.optional(v.union(v.literal("superadmin"), v.literal("admin"), v.literal("user"), v.literal("editor"), v.literal("banned"))),
  }).index('email', ['email']),

  todos: defineTable({
    text: v.string(),
    completed: v.boolean(),
    userId: v.id('users'),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index('userId', ['userId']),
  tasks: defineTable({
    text: v.string(),
    isCompleted: v.boolean(),
  }),
  posts: defineTable({
    slug: v.string(),
    title: v.string(),
    text: v.string(),
    excerpt: v.string(),
    featureImage: v.optional(v.string()),
    status: v.union(v.literal("draft"), v.literal("published")),
    publishedAt: v.optional(v.number()),
    userId: v.id("users"),
  })
    .index("slug", ["slug"])
    .index("status", ["status"])
    .index("publishedAt", ["publishedAt"])
    .index("userId", ["userId"]),
  comments: defineTable({
    postId: v.id("posts"),
    userId: v.id("users"),
    text: v.string(),
  })
    .index("postId", ["postId"])
    .index("userId", ["userId"]),
  reactions: defineTable({
    postId: v.id("posts"),
    userId: v.id("users"),
    type: v.string(), // e.g., "like", "love", "laugh", etc.
  })
    .index("postId", ["postId"])
    .index("userId", ["userId"]),
})