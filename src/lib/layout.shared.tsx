import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig } from "./shared";

const introLink = {
  text: "总文档",
  url: "/docs",
  active: "url",
} as const;

export const navLinks: BaseLayoutProps["links"] = [
  introLink,
  {
    text: "OpenIAM",
    url: "/docs/openiam",
    active: "nested-url",
  },
];

export const docsNavLinks: BaseLayoutProps["links"] = [introLink];

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
