import * as vscode from "vscode";
import * as path from "path";
import { TemplateManager } from "../services/templateManager";
import { ProjectScaffolder } from "../services/projectScaffolder";
import { ProjectOptions, TemplateMetadata } from "../types/template";

/**
 * Command handler for eGovFrame template commands
 */
export class CommandHandler {
  private readonly templateManager: TemplateManager;
  private readonly projectScaffolder: ProjectScaffolder;

  constructor(
    templateManager: TemplateManager,
    projectScaffolder: ProjectScaffolder
  ) {
    this.templateManager = templateManager;
    this.projectScaffolder = projectScaffolder;
  }

  /**
   * Handle create project command
   */
  public async createProject(uri?: vscode.Uri): Promise<void> {
    try {
      // First refresh templates to ensure we have the latest
      await vscode.window.withProgress(
        {
          location: vscode.ProgressLocation.Notification,
          title: "최신 템플릿 정보를 가져오는 중...",
          cancellable: false,
        },
        async () => {
          await this.templateManager.refreshTemplates();
        }
      );

      // Determine target path
      const targetPath = await this.getTargetPath(uri);
      if (!targetPath) {
        return;
      }

      // Get available templates
      const templates = await this.getAvailableTemplates();
      if (templates.length === 0) {
        vscode.window.showWarningMessage("사용 가능한 템플릿이 없습니다.");
        return;
      }

      // Let user select template
      const selectedTemplate = await this.selectTemplate(templates);
      if (!selectedTemplate) {
        return;
      }

      // Get project options from user
      const projectOptions = await this.getProjectOptions(
        selectedTemplate,
        targetPath
      );
      if (!projectOptions) {
        return;
      }

      // Create the project
      await this.projectScaffolder.createProject(projectOptions);
    } catch (error) {
      vscode.window.showErrorMessage(
        `프로젝트 생성 중 오류가 발생했습니다: ${error}`
      );
    }
  }

  /**
   * Handle create project from template command
   */
  public async createProjectFromTemplate(templateId: string): Promise<void> {
    try {
      const template = this.templateManager.getTemplateById(templateId);
      if (!template) {
        vscode.window.showErrorMessage(
          `템플릿을 찾을 수 없습니다: ${templateId}`
        );
        return;
      }

      // Get target path
      const targetPath = await this.getTargetPath();
      if (!targetPath) {
        return;
      }

      // Get project options
      const projectOptions = await this.getProjectOptions(template, targetPath);
      if (!projectOptions) {
        return;
      }

      // Create the project
      await this.projectScaffolder.createProject(projectOptions);
    } catch (error) {
      vscode.window.showErrorMessage(
        `프로젝트 생성 중 오류가 발생했습니다: ${error}`
      );
    }
  }

  /**
   * Get target path for project creation
   */
  private async getTargetPath(uri?: vscode.Uri): Promise<string | undefined> {
    if (uri && uri.fsPath) {
      return uri.fsPath;
    }

    // Use workspace folder if available
    if (
      vscode.workspace.workspaceFolders &&
      vscode.workspace.workspaceFolders.length > 0
    ) {
      return vscode.workspace.workspaceFolders[0].uri.fsPath;
    }

    // Ask user to select folder
    const folderUri = await vscode.window.showOpenDialog({
      canSelectFolders: true,
      canSelectFiles: false,
      canSelectMany: false,
      openLabel: "프로젝트를 생성할 폴더 선택",
    });

    return folderUri?.[0]?.fsPath;
  }

  /**
   * Get available templates
   */
  private async getAvailableTemplates(): Promise<TemplateMetadata[]> {
    const categories = this.templateManager.getTemplateCategories();
    const templates: TemplateMetadata[] = [];

    categories.forEach((category) => {
      templates.push(...category.templates);
    });

    return templates;
  }

  /**
   * Let user select a template
   */
  private async selectTemplate(
    templates: TemplateMetadata[]
  ): Promise<TemplateMetadata | undefined> {
    interface TemplateQuickPickItem extends vscode.QuickPickItem {
      template: TemplateMetadata;
    }

    // Group templates by category
    const templateItems: TemplateQuickPickItem[] = [];
    const categories = this.templateManager.getTemplateCategories();

    categories.forEach((category) => {
      if (category.templates.length > 0) {
        // Add category separator
        templateItems.push({
          label: category.name,
          kind: vscode.QuickPickItemKind.Separator,
          template: category.templates[0], // dummy, won't be used
        });

        // Add templates
        category.templates.forEach((template) => {
          templateItems.push({
            label: template.name,
            description: template.description,
            detail: `${template.type} | Java ${template.javaVersion}`,
            template: template,
          });
        });
      }
    });

    const selected = await vscode.window.showQuickPick(templateItems, {
      placeHolder: "사용할 템플릿을 선택하세요",
      ignoreFocusOut: true,
      matchOnDescription: true,
      matchOnDetail: true,
    });

    return selected?.template;
  }

  /**
   * Get project options from user input
   */
  private async getProjectOptions(
    template: TemplateMetadata,
    targetPath: string
  ): Promise<ProjectOptions | undefined> {
    // Get project name
    const projectName = await vscode.window.showInputBox({
      prompt: "프로젝트 이름을 입력하세요",
      placeHolder: "my-egov-project",
      validateInput: (value) => {
        if (!value || value.trim().length === 0) {
          return "프로젝트 이름을 입력해주세요";
        }
        if (!/^[a-zA-Z0-9-_]+$/.test(value)) {
          return "프로젝트 이름은 영문, 숫자, 하이픈, 언더스코어만 사용할 수 있습니다";
        }
        return null;
      },
    });

    if (!projectName) {
      return undefined;
    }

    return {
      templateId: template.id,
      projectName: projectName,
      targetPath: targetPath,
    };
  }
}
