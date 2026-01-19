import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Announcements
  app.get(api.announcements.list.path, async (req, res) => {
    const data = await storage.getAnnouncements();
    res.json(data);
  });

  // Events
  app.get(api.events.list.path, async (req, res) => {
    const data = await storage.getEvents();
    res.json(data);
  });

  // Courses
  app.get(api.courses.list.path, async (req, res) => {
    const data = await storage.getCourses();
    res.json(data);
  });

  // Teachers
  app.get(api.teachers.list.path, async (req, res) => {
    const data = await storage.getTeachers();
    res.json(data);
  });

  // Contact
  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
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

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingCourses = await storage.getCourses();
  if (existingCourses.length === 0) {
    await storage.createCourse({
      title: "Quran Recitation (Nazira)",
      description: "Learn to read the Quran with proper Tajweed.",
      ageGroup: "5-10 years",
      schedule: "Mon-Thu, 4 PM - 6 PM"
    });
    await storage.createCourse({
      title: "Hifz (Memorization)",
      description: "Complete memorization of the Holy Quran.",
      ageGroup: "10-18 years",
      schedule: "Mon-Fri, 5 PM - 8 PM"
    });
    await storage.createCourse({
      title: "Islamic Studies",
      description: "Basics of Fiqh, Seerah, and Akhlaq.",
      ageGroup: "All Ages",
      schedule: "Sat-Sun, 10 AM - 12 PM"
    });
  }

  const existingAnnouncements = await storage.getAnnouncements();
  if (existingAnnouncements.length === 0) {
    await storage.createAnnouncement({
      title: "Ramadan Schedule",
      content: "Classes will be held at revised timings during Ramadan. Please check the notice board."
    });
    await storage.createAnnouncement({
      title: "Admission Open",
      content: "Admissions for the new academic year are now open. Apply before the deadline."
    });
  }

  const existingEvents = await storage.getEvents();
  if (existingEvents.length === 0) {
    await storage.createEvent({
      title: "Annual Qira'at Competition",
      description: "Students will showcase their recitation skills.",
      date: new Date("2024-12-15T10:00:00"),
      location: "Main Hall"
    });
  }

  const existingTeachers = await storage.getTeachers();
  if (existingTeachers.length === 0) {
    await storage.createTeacher({
      name: "Sheikh Abdullah",
      role: "Head Instructor",
      bio: "20 years of experience in teaching Quran and Tajweed.",
      imageUrl: "https://placehold.co/400x400?text=SA"
    });
    await storage.createTeacher({
      name: "Ustadh Ahmed",
      role: "Hifz Teacher",
      bio: "Hafiz of Quran with Ijazah.",
      imageUrl: "https://placehold.co/400x400?text=UA"
    });
  }
}
