"use client";

import type { IconType } from "react-icons";

// Tech-specific icons from Simple Icons
import {
  SiKubernetes,
  SiDocker,
  SiHelm,
  SiTerraform,
  SiGit,
  SiPython,
  SiJavascript,
  SiGnubash,
  SiCloudflare,
} from "react-icons/si";

// General-purpose icons from Font Awesome
import {
  FaAws,
  FaCloud,
  FaCubes,
  FaShieldAlt,
  FaCogs,
  FaChartLine,
  FaCode,
  FaNetworkWired,
  FaServer,
  FaLock,
  FaRocket,
  FaDatabase,
  FaGlobe,
  FaLayerGroup,
  FaKey,
  FaEye,
  FaMoneyBillWave,
  FaTachometerAlt,
  FaStream,
  FaRoute,
  FaSatelliteDish,
  FaProjectDiagram,
} from "react-icons/fa";

/**
 * Mapping of individual skill names to their corresponding icon components.
 * Uses brand icons where available, falls back to descriptive FA icons for AWS services.
 */
export const SKILL_ICON_MAP: Record<string, IconType> = {
  // Cloud & Infrastructure — AWS services use the FaAws icon or descriptive icons
  "AWS EC2": FaServer,
  "EKS": SiKubernetes,
  "ECS": FaCubes,
  "Lambda": FaCode,
  "S3": FaDatabase,
  "RDS": FaDatabase,
  "MSK": FaStream,
  "CloudFront": FaGlobe,
  "Route 53": FaRoute,
  "VPC": FaNetworkWired,
  "IAM": FaKey,
  "CloudWatch": FaEye,
  "Outposts": FaServer,
  "Cloud Architecture Design": FaLayerGroup,
  "Cloud Migration": FaRocket,
  "Well-Architected Framework": FaAws,

  // Containers & Orchestration
  "Kubernetes": SiKubernetes,
  "Docker": SiDocker,
  "Helm": SiHelm,
  "CI/CD Pipelines": FaRocket,

  // Networking & Security
  "VPC Design": FaNetworkWired,
  "Firewall Management": FaShieldAlt,
  "Checkpoint": FaLock,
  "Network Troubleshooting": FaSatelliteDish,

  // Automation & DevOps
  "Bash Scripting": SiGnubash,
  "Python": SiPython,
  "Terraform": SiTerraform,
  "Infrastructure as Code": FaCogs,
  "GitOps": SiGit,

  // Monitoring & Optimization
  "Cloud Monitoring": FaEye,
  "Cost Optimization": FaMoneyBillWave,
  "Performance Testing": FaTachometerAlt,

  // Programming
  "JavaScript": SiJavascript,
};

/**
 * Category icon mapping — proper SVG icons instead of emoji.
 */
export const CATEGORY_ICON_MAP: Record<string, IconType> = {
  cloud: FaAws,
  container: SiDocker,
  network: FaShieldAlt,
  automation: FaCogs,
  monitor: FaChartLine,
  code: FaCode,
};

/**
 * Get the icon component for a skill name.
 * Returns null if no icon is mapped.
 */
export function getSkillIcon(skillName: string): IconType | null {
  return SKILL_ICON_MAP[skillName] ?? null;
}

/**
 * Get the icon component for a category.
 * Returns FaCloud as fallback.
 */
export function getCategoryIcon(categoryIcon: string): IconType {
  return CATEGORY_ICON_MAP[categoryIcon] ?? FaCloud;
}
