import { db } from "./db";
import {
  contactMessages,
  blogPosts,
  jobs,
  type InsertContactMessage,
  type ContactMessage,
  type BlogPost,
  type Job
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  getJobs(): Promise<Job[]>;
  
  // Seeding methods
  seedBlogPosts(posts: any[]): Promise<void>;
  seedJobs(jobsList: any[]): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newItem] = await db.insert(contactMessages).values(message).returning();
    return newItem;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return await db.select().from(blogPosts).orderBy(blogPosts.createdAt);
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    return post;
  }

  async getJobs(): Promise<Job[]> {
    return await db.select().from(jobs).orderBy(jobs.createdAt);
  }

  async seedBlogPosts(posts: any[]): Promise<void> {
    if ((await this.getBlogPosts()).length === 0) {
      await db.insert(blogPosts).values(posts);
    }
  }

  async seedJobs(jobsList: any[]): Promise<void> {
    if ((await this.getJobs()).length === 0) {
      await db.insert(jobs).values(jobsList);
    }
  }
}

export const storage = new DatabaseStorage();
