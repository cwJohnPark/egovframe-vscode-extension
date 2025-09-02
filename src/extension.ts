import * as vscode from "vscode";
import { TemplateManager } from "./services/templateManager";
import { ProjectScaffolder } from "./services/projectScaffolder";
import { EgovTemplateProvider } from "./providers/egovTemplateProvider";
import { CommandHandler } from "./commands/commandHandler";
import { Logger } from "./utils/logger";
import { COMMANDS } from "./utils/constants";

/**
 * Extension activation entry point
 * @param context - VS Code extension context
 */
export function activate(context: vscode.ExtensionContext) {
  // Initialize logger
  Logger.initialize();
  Logger.info("eGovFrame Template Scaffolder extension is now active!");

  // Initialize services
  const templateManager = new TemplateManager();
  const projectScaffolder = new ProjectScaffolder(templateManager);
  const templateProvider = new EgovTemplateProvider(templateManager);
  const commandHandler = new CommandHandler(templateManager, projectScaffolder);

  // Register tree data provider
  vscode.window.createTreeView("egovTemplates", {
    treeDataProvider: templateProvider,
    showCollapseAll: true,
  });

  // Register commands
  const createProjectCommand = vscode.commands.registerCommand(
    COMMANDS.CREATE_PROJECT,
    () => commandHandler.createProject()
  );

  const createFromTemplateCommand = vscode.commands.registerCommand(
    COMMANDS.CREATE_FROM_TEMPLATE,
    (templateId: string) => commandHandler.createProjectFromTemplate(templateId)
  );

  // Add commands to subscriptions
  context.subscriptions.push(createProjectCommand, createFromTemplateCommand);
}

/**
 * Extension deactivation cleanup
 */
export function deactivate() {
  Logger.info("eGovFrame Template Scaffolder extension is now deactivated!");
  Logger.dispose();
}
