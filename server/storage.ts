import { type Caption, type InsertCaption } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getCaption(id: string): Promise<Caption | undefined>;
  getAllCaptions(): Promise<Caption[]>;
  createCaption(caption: InsertCaption): Promise<Caption>;
  deleteCaption(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private captions: Map<string, Caption>;

  constructor() {
    this.captions = new Map();
  }

  async getCaption(id: string): Promise<Caption | undefined> {
    return this.captions.get(id);
  }

  async getAllCaptions(): Promise<Caption[]> {
    return Array.from(this.captions.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createCaption(insertCaption: InsertCaption): Promise<Caption> {
    const id = randomUUID();
    const caption: Caption = {
      ...insertCaption,
      id,
      createdAt: new Date(),
    };
    this.captions.set(id, caption);
    return caption;
  }

  async deleteCaption(id: string): Promise<void> {
    this.captions.delete(id);
  }
}

export const storage = new MemStorage();
