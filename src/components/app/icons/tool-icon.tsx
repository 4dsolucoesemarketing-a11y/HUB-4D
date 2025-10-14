"use client";

import { cn } from "@/lib/utils";
import {
  FigmaIcon,
  GitHubIcon,
  GoogleDocsIcon,
  GoogleSheetsIcon,
  LinkIcon,
  NotionIcon,
  FirebaseIcon,
  YouTubeIcon,
} from ".";
import { ComponentProps } from "react";

type ToolIconProps = {
  icon: string;
} & ComponentProps<"svg">;

const iconMap: { [key: string]: React.FC<any> } = {
  "sheets.svg": GoogleSheetsIcon,
  "Google Sheets": GoogleSheetsIcon,
  "docs.svg": GoogleDocsIcon,
  "Google Docs": GoogleDocsIcon,
  "notion.svg": NotionIcon,
  Notion: NotionIcon,
  "figma.svg": FigmaIcon,
  Figma: FigmaIcon,
  "github.svg": GitHubIcon,
  GitHub: GitHubIcon,
  "firebase.svg": FirebaseIcon,
  Firebase: FirebaseIcon,
  "youtube.svg": YouTubeIcon,
  YouTube: YouTubeIcon,
};

export function ToolIcon({ icon, className, ...props }: ToolIconProps) {
  const IconComponent = iconMap[icon] || LinkIcon;

  return (
    <IconComponent
      className={cn("h-10 w-10 p-2 rounded-lg", className)}
      {...props}
    />
  );
}
