/**
 * Constants used throughout the extension
 */

export const EXTENSION_ID = "egov-template-scaffolder";

export const COMMANDS = {
  CREATE_PROJECT: "egovTemplate.createProject",
  LIST_TEMPLATES: "egovTemplate.listTemplates",
  REFRESH_TEMPLATES: "egovTemplate.refreshTemplates",
  CREATE_FROM_TEMPLATE: "egovTemplate.createFromTemplate",
} as const;

export const CONFIGURATION_KEYS = {
  GITHUB_REPOSITORY: "egovTemplate.githubRepository",
  DEFAULT_BRANCH: "egovTemplate.defaultBranch",
  CACHE_TEMPLATES: "egovTemplate.cacheTemplates",
} as const;

export const DEFAULT_VALUES = {
  GITHUB_REPOSITORY: "https://github.com/eGovFramework/egovframe-development",
  DEFAULT_BRANCH: "main",
  CACHE_TEMPLATES: true,
  JAVA_VERSION: "11",
  SPRING_VERSION: "5.3.x",
} as const;

export const TEMPLATE_CATEGORIES = {
  BATCH: "batch",
  IDE: "ide",
  CONFIGURATION: "configuration",
  TEST: "test",
  BOOT: "boot",
} as const;

export const TEMPLATE_PREFIXES = [
  "egovframework.bdev.",
  "egovframework.boot.",
  "egovframework.dev.",
  "egovframework.tst.",
] as const;
