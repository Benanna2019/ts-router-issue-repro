import { v } from 'convex/values'
import { mutation, query } from './_generated/server'
import { Id } from './_generated/dataModel'

export const get = query({
  args: {},
  handler: async (ctx) => {
    // const userId = await getAuthUserId(ctx)
    // if (!userId) {
    //   return []
    // }
    return await ctx.db
      .query('todos')
      .order('desc')
      .collect()
  },
})

export const create = mutation({
  args: { text: v.string() },
  handler: async (ctx, args) => {
    // const userId = await getAuthUserId(ctx)
    // if (!userId) {
    //   throw new Error('Unauthorized')
    // }
    const now = Date.now()
    await ctx.db.insert('todos', {
      text: args.text,
      completed: false,
      userId: 'test' as Id<'users'>,
      createdAt: now,
      updatedAt: now,
    })
  },
})

export const toggle = mutation({
  args: { id: v.id('todos') },
  handler: async (ctx, args) => {
    // const userId = await getAuthUserId(ctx)

    const todo = await ctx.db.get(args.id)
    // if (!todo || todo.userId !== userId) {
    //   throw new Error('Todo not found or unauthorized')
    // }

    await ctx.db.patch(args.id, {
      completed: !todo?.completed,
      updatedAt: Date.now(),
    })
  },
})

export const remove = mutation({
  args: { id: v.id('todos') },
  handler: async (ctx, args) => {
    // const userId = await getAuthUserId(ctx)
    // if (!userId) {
    //   throw new Error('Unauthorized')
    // }

    const todo = await ctx.db.get(args.id)
    // if (!todo || todo.userId !== userId) {
    //   throw new Error('Todo not found or unauthorized')
    // }

    await ctx.db.delete(args.id)
  },
})