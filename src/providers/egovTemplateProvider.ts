import * as vscode from "vscode";
import { TemplateManager } from "../services/templateManager";
import {
  TemplateCategory,
  TemplateMetadata,
  TemplateType,
} from "../types/template";

/**
 * Tree data provider for eGovFrame templates
 */
export class EgovTemplateProvider
  implements vscode.TreeDataProvider<TemplateTreeItem>
{
  private _onDidChangeTreeData: vscode.EventEmitter<
    TemplateTreeItem | undefined | null | void
  > = new vscode.EventEmitter<TemplateTreeItem | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<
    TemplateTreeItem | undefined | null | void
  > = this._onDidChangeTreeData.event;

  constructor(private templateManager: TemplateManager) {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: TemplateTreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: TemplateTreeItem): Thenable<TemplateTreeItem[]> {
    if (!element) {
      // Root level - return categories
      const categories = this.templateManager.getTemplateCategories();
      return Promise.resolve(
        categories.map((category) => new CategoryTreeItem(category))
      );
    } else if (element instanceof CategoryTreeItem) {
      // Category level - return templates
      return Promise.resolve(
        element.category.templates.map((template) => new TemplateItem(template))
      );
    } else {
      // Template level - no children
      return Promise.resolve([]);
    }
  }
}

/**
 * Base tree item class
 */
abstract class TemplateTreeItem extends vscode.TreeItem {
  constructor(
    label: string,
    collapsibleState: vscode.TreeItemCollapsibleState
  ) {
    super(label, collapsibleState);
  }
}

/**
 * Category tree item
 */
class CategoryTreeItem extends TemplateTreeItem {
  constructor(public readonly category: TemplateCategory) {
    super(category.name, vscode.TreeItemCollapsibleState.Collapsed);
    this.tooltip = category.description;
    this.contextValue = "egovCategory";
    this.iconPath = new vscode.ThemeIcon("folder");
  }
}

/**
 * Template tree item
 */
class TemplateItem extends TemplateTreeItem {
  constructor(public readonly template: TemplateMetadata) {
    super(template.name, vscode.TreeItemCollapsibleState.None);

    this.command = {
      command: "egovTemplate.createFromTemplate",
      title: "템플릿으로 프로젝트 생성",
      arguments: [template.id],
    };

    this.iconPath = this.getTemplateIcon();
    this.contextValue = "egovTemplate";
    this.tooltip = this.generateTooltip();
    this.description = this.template.type;
  }

  /**
   * Get icon for template based on type
   */
  private getTemplateIcon(): vscode.ThemeIcon {
    if (!this.template) {
      return new vscode.ThemeIcon("file");
    }

    switch (this.template.type) {
      case TemplateType.SIMPLE_HOMEPAGE_BACKEND:
        return new vscode.ThemeIcon("server");
      case TemplateType.SIMPLE_HOMEPAGE_FRONTEND:
        return new vscode.ThemeIcon("globe");
      case TemplateType.BOOT_SIMPLE_BOARD:
        return new vscode.ThemeIcon("rocket");
      case TemplateType.PORTAL_SITE:
        return new vscode.ThemeIcon("organization");
      case TemplateType.ENTERPRISE_BUSINESS:
        return new vscode.ThemeIcon("briefcase");
      case TemplateType.SIMPLE_BOARD:
        return new vscode.ThemeIcon("book");
      default:
        return new vscode.ThemeIcon("file-code");
    }
  }

  /**
   * Generate tooltip text for the template
   */
  private generateTooltip(): string {
    if (!this.template) {
      return "";
    }
    return `${this.template.name}\n${this.template.description}`;
  }
}
