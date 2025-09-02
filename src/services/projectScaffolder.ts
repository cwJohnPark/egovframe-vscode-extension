import * as vscode from "vscode";
import * as path from "path";
import simpleGit, { SimpleGit } from "simple-git";
import { ProjectOptions, TemplateMetadata } from "../types/template";
import { TemplateManager } from "./templateManager";

/**
 * Project scaffolder service for creating eGovFrame projects
 */
export class ProjectScaffolder {
  private readonly templateManager: TemplateManager;
  private git: SimpleGit;

  constructor(templateManager: TemplateManager) {
    this.templateManager = templateManager;
    this.git = simpleGit();
  }

  /**
   * Create a new project by cloning a template repository
   */
  public async createProject(options: ProjectOptions): Promise<void> {
    const template = this.templateManager.getTemplateById(options.templateId);
    if (!template) {
      throw new Error(`Template not found: ${options.templateId}`);
    }

    const targetPath = path.join(options.targetPath, options.projectName);

    await vscode.window.withProgress(
      {
        location: vscode.ProgressLocation.Notification,
        title: `Cloning template: ${template.name}`,
        cancellable: false,
      },
      async (progress) => {
        progress.report({ message: "Cloning repository..." });
        try {
          await this.git.clone(template.repositoryUrl, targetPath, [
            "--depth",
            "1",
            "--branch",
            template.branch || "main",
          ]);
          progress.report({ increment: 100, message: "Clone complete!" });

          vscode.window.showInformationMessage(
            `Project '${options.projectName}' created successfully.`
          );

          await this.openProject(targetPath);
        } catch (error: any) {
          vscode.window.showErrorMessage(
            `Failed to clone repository: ${error.message}`
          );
        }
      }
    );
  }

  /**
   * Open the created project in VS Code
   */
  private async openProject(projectPath: string): Promise<void> {
    const openInNewWindow = await vscode.window.showQuickPick(
      ["현재 창에서 열기", "새 창에서 열기"],
      { placeHolder: "프로젝트를 어떻게 열까요?" }
    );

    if (openInNewWindow) {
      const uri = vscode.Uri.file(projectPath);
      await vscode.commands.executeCommand(
        "vscode.openFolder",
        uri,
        openInNewWindow === "새 창에서 열기"
      );
    }
  }
}
