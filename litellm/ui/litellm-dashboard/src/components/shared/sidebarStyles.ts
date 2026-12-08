import type { CSSProperties } from "react";

const navButtonLook = [
  "relative h-10 gap-2.5 rounded-sm px-3 py-0 text-sm font-normal text-sidebar-foreground/80 no-underline transition-colors",
  "max-md:min-h-11 [&_svg]:size-4",
].join(" ");

export const navMenuButtonClassName = [
  navButtonLook,
  "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-9! group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:p-[9px]! group-data-[collapsible=icon]:before:hidden",
].join(" ");

export const navMenuSubButtonClassName = [
  navButtonLook,
  "w-full translate-x-0 data-[size=md]:text-[13px] [&>svg]:size-[18px] [&>svg]:text-current",
].join(" ");

export const navMenuSubClassName = "my-0.5 translate-x-0 gap-0.5 px-0 pl-3";

export const navMenuClassName = "gap-0.5";

export const shellSidebarClassName = "border-sidebar-border ease-in-out";

export const sidebarProviderClassName = "[&_[data-slot=sidebar-gap]]:ease-in-out";

export const sidebarWidthStyle = { "--sidebar-width": "220px", "--sidebar-width-icon": "48px" } as CSSProperties;
