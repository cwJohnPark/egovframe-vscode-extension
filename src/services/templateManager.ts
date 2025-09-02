import * as vscode from "vscode";
import {
  TemplateMetadata,
  TemplateCategory,
  templates as localTemplates,
} from "../types/template";
import { Logger } from "../utils/logger";

/**
 * Template manager service for handling eGovFrame templates
 */
export class TemplateManager {
  private templates: TemplateMetadata[] = [];

  constructor() {
    this.loadTemplates();
  }

  private loadTemplates(): void {
    this.templates = localTemplates.map((t) => ({
      ...t,
      branch: t.branch || "main",
      path: t.path || ".",
    }));
  }

  /**
   * Get all available template categories
   */
  public getTemplateCategories(): TemplateCategory[] {
    const categories: Map<string, TemplateCategory> = new Map();

    this.templates.forEach((template) => {
      if (!categories.has(template.category)) {
        categories.set(template.category, {
          id: template.category,
          name: template.category,
          description: "",
          templates: [],
        });
      }
      categories.get(template.category)!.templates.push(template);
    });

    return Array.from(categories.values());
  }

  /**
   * Get template by ID
   */
  public getTemplateById(templateId: string): TemplateMetadata | undefined {
    return this.templates.find((t) => t.id === templateId);
  }

  /**
   * Refresh templates
   */
  public async refreshTemplates(): Promise<void> {
    this.loadTemplates();
    vscode.window.showInformationMessage("Templates have been refreshed.");
  }
}
