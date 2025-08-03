import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCustomerSchema, insertActivitySchema, insertContentFileSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Customer routes
  app.get("/api/customers", async (req, res) => {
    try {
      const customers = await storage.getCustomers();
      res.json(customers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch customers" });
    }
  });

  app.post("/api/customers", async (req, res) => {
    try {
      const validatedData = insertCustomerSchema.parse(req.body);
      const customer = await storage.createCustomer(validatedData);
      res.status(201).json(customer);
    } catch (error) {
      res.status(400).json({ message: "Invalid customer data" });
    }
  });

  app.put("/api/customers/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertCustomerSchema.partial().parse(req.body);
      const customer = await storage.updateCustomer(id, validatedData);
      if (!customer) {
        return res.status(404).json({ message: "Customer not found" });
      }
      res.json(customer);
    } catch (error) {
      res.status(400).json({ message: "Invalid customer data" });
    }
  });

  // Subscription routes
  app.get("/api/subscriptions", async (req, res) => {
    try {
      const subscriptions = await storage.getSubscriptions();
      res.json(subscriptions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscriptions" });
    }
  });

  // Activity routes
  app.get("/api/activities", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const activities = await storage.getActivities(limit);
      res.json(activities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  app.post("/api/activities", async (req, res) => {
    try {
      const validatedData = insertActivitySchema.parse(req.body);
      const activity = await storage.createActivity(validatedData);
      res.status(201).json(activity);
    } catch (error) {
      res.status(400).json({ message: "Invalid activity data" });
    }
  });

  // Content file routes
  app.get("/api/content-files", async (req, res) => {
    try {
      const files = await storage.getContentFiles();
      res.json(files);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch content files" });
    }
  });

  app.post("/api/content-files", async (req, res) => {
    try {
      const validatedData = insertContentFileSchema.parse(req.body);
      const file = await storage.createContentFile(validatedData);
      res.status(201).json(file);
    } catch (error) {
      res.status(400).json({ message: "Invalid file data" });
    }
  });

  // Dashboard metrics endpoint
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      const customers = await storage.getCustomers();
      const subscriptions = await storage.getSubscriptions();
      const activities = await storage.getActivities(5);

      const metrics = {
        totalRevenue: 847392,
        activeCustomers: customers.length,
        conversionRate: 14.8,
        avgOrderValue: 298,
        growth: {
          revenue: 12.5,
          customers: 8.2,
          conversion: 2.1,
          avgOrder: -3.1
        },
        revenueData: [
          { month: 'Jan', revenue: 65000 },
          { month: 'Feb', revenue: 78000 },
          { month: 'Mar', revenue: 85000 },
          { month: 'Apr', revenue: 92000 },
          { month: 'May', revenue: 88000 },
          { month: 'Jun', revenue: 95000 }
        ],
        topProducts: [
          { name: 'Premium Smartphone', category: 'Electronics', revenue: 124580, units: 847, growth: 18.2 },
          { name: 'Wireless Headphones', category: 'Audio', revenue: 89320, units: 1245, growth: 12.7 },
          { name: 'Laptop Pro', category: 'Computers', revenue: 67890, units: 423, growth: -2.3 }
        ]
      };

      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard metrics" });
    }
  });

  // Analytics data endpoint
  app.get("/api/analytics", async (req, res) => {
    try {
      const analytics = {
        engagement: {
          activeUsers: 65,
          inactiveUsers: 25,
          newUsers: 10
        },
        trafficSources: {
          organic: 45,
          social: 25,
          direct: 15,
          email: 10,
          paid: 5
        },
        userGrowth: [
          { month: 'Jan', users: 1200 },
          { month: 'Feb', users: 1450 },
          { month: 'Mar', users: 1680 },
          { month: 'Apr', users: 1920 },
          { month: 'May', users: 2150 },
          { month: 'Jun', users: 2400 }
        ]
      };

      res.json(analytics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch analytics data" });
    }
  });

  // Real-time metrics endpoint
  app.get("/api/realtime", async (req, res) => {
    try {
      const realtime = {
        activeUsers: 2847,
        serverLoad: 73,
        apiCalls: 124000,
        responseTime: 245,
        status: {
          users: 'optimal',
          server: 'good',
          api: 'high',
          response: 'optimal'
        }
      };

      res.json(realtime);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch real-time data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
