import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      await storage.createContactMessage(input);
      res.status(201).json({ message: "Message received successfully" });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.posts.list.path, async (req, res) => {
    const posts = await storage.getBlogPosts();
    res.json(posts);
  });

  app.get(api.posts.get.path, async (req, res) => {
    const post = await storage.getBlogPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  });

  app.get(api.jobs.list.path, async (req, res) => {
    const jobsList = await storage.getJobs();
    res.json(jobsList);
  });

  // Seed Data
  await storage.seedBlogPosts([
    {
      title: "The Future of Digital Transformation in Enterprise",
      slug: "future-digital-transformation",
      summary: "Exploring how AI and cloud technologies are reshaping the corporate landscape.",
      content: "In today's rapidly evolving digital landscape, enterprise transformation is no longer optional—it's imperative. This article explores the convergence of AI, cloud computing, and data analytics...",
      author: "Dr. Sarah Chen, CTO",
      coverImageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Scaling AI Solutions Responsibly",
      slug: "scaling-ai-responsibly",
      summary: "Best practices for implementing artificial intelligence while maintaining ethical standards and security.",
      content: "As organizations rush to adopt AI, the challenge shifts from implementation to scalable, responsible governance. We discuss the frameworks necessary for sustainable AI growth...",
      author: "Marcus Thorne, Head of AI",
      coverImageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Optimizing UX for Complex Financial Systems",
      slug: "ux-financial-systems",
      summary: "How to design intuitive interfaces for data-heavy enterprise applications.",
      content: "Financial dashboards are notoriously complex. By applying modern UX principles, we can reduce cognitive load and improve decision-making speed for traders and analysts...",
      author: "Elena Rodriguez, Lead Designer",
      coverImageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    }
  ]);

  await storage.seedJobs([
    {
      title: "Senior Full Stack Engineer",
      department: "Engineering",
      location: "New York, NY",
      type: "Hybrid",
      description: "We are looking for an experienced engineer to lead our core platform development..."
    },
    {
      title: "AI Research Scientist",
      department: "Data Science",
      location: "London, UK",
      type: "On-site",
      description: "Join our R&D team to push the boundaries of machine learning applications in enterprise..."
    },
    {
      title: "Product Designer",
      department: "Design",
      location: "Remote",
      type: "Remote",
      description: "Help us shape the next generation of enterprise tools with a focus on clarity and utility..."
    }
  ]);

  return httpServer;
}
