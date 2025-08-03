import { type User, type InsertUser, type Customer, type InsertCustomer, type Subscription, type InsertSubscription, type Activity, type InsertActivity, type ContentFile, type InsertContentFile } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCustomers(): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer | undefined>;
  
  getSubscriptions(): Promise<Subscription[]>;
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  
  getActivities(limit?: number): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  
  getContentFiles(): Promise<ContentFile[]>;
  createContentFile(file: InsertContentFile): Promise<ContentFile>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private customers: Map<string, Customer>;
  private subscriptions: Map<string, Subscription>;
  private activities: Map<string, Activity>;
  private contentFiles: Map<string, ContentFile>;

  constructor() {
    this.users = new Map();
    this.customers = new Map();
    this.subscriptions = new Map();
    this.activities = new Map();
    this.contentFiles = new Map();
    
    this.initializeData();
  }

  private initializeData() {
    // Initialize with sample admin user
    const adminUser: User = {
      id: randomUUID(),
      username: "admin",
      password: "admin123",
      name: "John Martinez",
      email: "john@businesshub.com",
      role: "admin",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
    };
    this.users.set(adminUser.id, adminUser);

    // Initialize with sample customers
    const sampleCustomers: Customer[] = [
      {
        id: randomUUID(),
        name: "Emily Rodriguez",
        email: "emily.rodriguez@techcorp.com",
        company: "TechCorp Solutions",
        status: "active",
        value: "45000.00",
        lastContact: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        name: "Michael Chen",
        email: "m.chen@innovatelab.co",
        company: "InnovateLab",
        status: "pending",
        value: "28500.00",
        lastContact: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        name: "Sarah Johnson",
        email: "sarah@startupco.com",
        company: "StartupCo",
        status: "active",
        value: "67200.00",
        lastContact: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000)
      }
    ];
    sampleCustomers.forEach(customer => this.customers.set(customer.id, customer));

    // Initialize subscription plans
    const samplePlans: Subscription[] = [
      {
        id: randomUUID(),
        planName: "Starter Plan",
        price: "29.00",
        features: ["Up to 1,000 customers", "Basic analytics", "Email support"],
        isActive: true,
        subscriberCount: 847
      },
      {
        id: randomUUID(),
        planName: "Professional Plan",
        price: "79.00",
        features: ["Up to 10,000 customers", "Advanced analytics", "Priority support", "Custom integrations"],
        isActive: true,
        subscriberCount: 623
      },
      {
        id: randomUUID(),
        planName: "Enterprise Plan",
        price: "199.00",
        features: ["Unlimited customers", "Full analytics suite", "24/7 support", "Custom development"],
        isActive: true,
        subscriberCount: 377
      }
    ];
    samplePlans.forEach(plan => this.subscriptions.set(plan.id, plan));

    // Initialize activities
    const sampleActivities: Activity[] = [
      {
        id: randomUUID(),
        type: "customer_registered",
        description: "New customer registered: Sarah Johnson",
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
        userId: adminUser.id
      },
      {
        id: randomUUID(),
        type: "payment_processed",
        description: "Payment processed: $1,249.00",
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        userId: adminUser.id
      },
      {
        id: randomUUID(),
        type: "email_sent",
        description: "Email campaign sent: Newsletter",
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        userId: adminUser.id
      }
    ];
    sampleActivities.forEach(activity => this.activities.set(activity.id, activity));

    // Initialize content files
    const sampleFiles: ContentFile[] = [
      {
        id: randomUUID(),
        name: "Marketing Presentation",
        type: "application/pdf",
        size: 2457600,
        url: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200",
        uploadedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        name: "Product Catalog",
        type: "image/jpeg",
        size: 1843200,
        url: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200",
        uploadedAt: new Date(Date.now() - 5 * 60 * 60 * 1000)
      }
    ];
    sampleFiles.forEach(file => this.contentFiles.set(file.id, file));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      role: insertUser.role || "user",
      avatar: insertUser.avatar || null
    };
    this.users.set(id, user);
    return user;
  }

  async getCustomers(): Promise<Customer[]> {
    return Array.from(this.customers.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const customer: Customer = {
      ...insertCustomer,
      id,
      status: insertCustomer.status || "active",
      value: insertCustomer.value || "0",
      company: insertCustomer.company || null,
      lastContact: new Date(),
      createdAt: new Date()
    };
    this.customers.set(id, customer);
    return customer;
  }

  async updateCustomer(id: string, updates: Partial<InsertCustomer>): Promise<Customer | undefined> {
    const customer = this.customers.get(id);
    if (!customer) return undefined;
    
    const updatedCustomer = { ...customer, ...updates };
    this.customers.set(id, updatedCustomer);
    return updatedCustomer;
  }

  async getSubscriptions(): Promise<Subscription[]> {
    return Array.from(this.subscriptions.values());
  }

  async createSubscription(insertSubscription: InsertSubscription): Promise<Subscription> {
    const id = randomUUID();
    const subscription: Subscription = {
      ...insertSubscription,
      id,
      features: insertSubscription.features || null,
      subscriberCount: insertSubscription.subscriberCount || 0,
      isActive: true
    };
    this.subscriptions.set(id, subscription);
    return subscription;
  }

  async getActivities(limit: number = 10): Promise<Activity[]> {
    return Array.from(this.activities.values())
      .sort((a, b) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime())
      .slice(0, limit);
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const id = randomUUID();
    const activity: Activity = {
      ...insertActivity,
      id,
      userId: insertActivity.userId || null,
      timestamp: new Date()
    };
    this.activities.set(id, activity);
    return activity;
  }

  async getContentFiles(): Promise<ContentFile[]> {
    return Array.from(this.contentFiles.values()).sort((a, b) => 
      new Date(b.uploadedAt || 0).getTime() - new Date(a.uploadedAt || 0).getTime()
    );
  }

  async createContentFile(insertFile: InsertContentFile): Promise<ContentFile> {
    const id = randomUUID();
    const file: ContentFile = {
      ...insertFile,
      id,
      uploadedAt: new Date()
    };
    this.contentFiles.set(id, file);
    return file;
  }
}

export const storage = new MemStorage();
