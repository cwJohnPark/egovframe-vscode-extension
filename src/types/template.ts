/**
 * Template metadata interface
 */
export interface TemplateMetadata {
  id: string;
  name: string;
  description: string;
  type: TemplateType;
  category: string;
  repositoryUrl: string;
  branch?: string;
  path?: string;
  tags?: string[];
  javaVersion?: string;
  springVersion?: string;
  features?: string[];
  estimatedTime?: string;
}

/**
 * Template type enumeration
 */
export enum TemplateType {
  SIMPLE_HOMEPAGE_BACKEND = "simple-homepage-backend",
  SIMPLE_HOMEPAGE_FRONTEND = "simple-homepage-frontend",
  BOOT_SIMPLE_BOARD = "boot-simple-board",
  PORTAL_SITE = "portal-site",
  ENTERPRISE_BUSINESS = "enterprise-business",
  SIMPLE_BOARD = "simple-board",
}

export const templates: TemplateMetadata[] = [
  {
    id: "simple-homepage-backend",
    name: "Simple Homepage Backend",
    description: "표준프레임워크 심플홈페이지 BackEnd",
    type: TemplateType.SIMPLE_HOMEPAGE_BACKEND,
    category: "Simple Homepage",
    repositoryUrl:
      "https://github.com/eGovFramework/egovframe-template-simple-backend",
  },
  {
    id: "simple-homepage-frontend",
    name: "Simple Homepage Frontend",
    description: "표준프레임워크 심플홈페이지 FrontEnd",
    type: TemplateType.SIMPLE_HOMEPAGE_FRONTEND,
    category: "Simple Homepage",
    repositoryUrl:
      "https://github.com/eGovFramework/egovframe-template-simple-react",
  },
  {
    id: "boot-simple-board",
    name: "Boot Simple Board",
    description: "부트 기반 심플보드",
    type: TemplateType.BOOT_SIMPLE_BOARD,
    category: "Spring Boot",
    repositoryUrl:
      "https://github.com/eGovFramework/egovframe-boot-sample-java-config",
  },
  {
    id: "portal-site",
    name: "Portal Site",
    description: "표준프레임워크 포털사이트",
    type: TemplateType.PORTAL_SITE,
    category: "Portal",
    repositoryUrl:
      "https://github.com/eGovFramework/egovframe-portal-site-template",
  },
  {
    id: "enterprise-business",
    name: "Enterprise Business",
    description: "표준프레임워크 업무시스템",
    type: TemplateType.ENTERPRISE_BUSINESS,
    category: "Enterprise",
    repositoryUrl:
      "https://github.com/eGovFramework/egovframe-enterprise-business-template",
  },
  {
    id: "simple-board",
    name: "Simple Board",
    description: "표준프레임워크 심플 게시판",
    type: TemplateType.SIMPLE_BOARD,
    category: "Web Application",
    repositoryUrl: "https://github.com/eGovFramework/egovframe-web-sample",
  },
];

/**
 * Template category interface
 */
export interface TemplateCategory {
  id: string;
  name: string;
  description: string;
  templates: TemplateMetadata[];
}

/**
 * Project creation options
 */
export interface ProjectOptions {
  templateId: string;
  projectName: string;
  targetPath: string;
}
