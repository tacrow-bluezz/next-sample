import "react";

declare module "react" {
  interface HTMLAttributes<T> {
    // Popover API
    popover?: "auto" | "manual" | "";
    popovertarget?: string;
    popovertargetaction?: "show" | "hide" | "toggle";

    // Interest Invokers (experimental)
    interesttarget?: string;
    interestfor?: string;
    interestaction?: "show" | "hide" | "toggle";

    // Invoker Commands (experimental)
    command?: string;
    commandfor?: string;
  }

  interface AnchorHTMLAttributes<T> {
    // Popover API
    popover?: "auto" | "manual" | "";
    popovertarget?: string;
    popovertargetaction?: "show" | "hide" | "toggle";

    // Interest Invokers (experimental)
    interesttarget?: string;
    interestfor?: string;
    interestaction?: "show" | "hide" | "toggle";

    // Invoker Commands (experimental)
    command?: string;
    commandfor?: string;
  }

  interface CSSProperties {
    // CSS Anchor Positioning
    anchorName?: string;
    positionAnchor?: string;
    positionArea?: string;
    positionTryFallbacks?: string;
    positionTryOrder?: string;
    positionVisibility?: string;
  }
}

declare module "next/link" {
  import { LinkProps as OriginalLinkProps } from "next/dist/client/link";

  interface LinkProps {
    interesttarget?: string;
    interestfor?: string;
    interestaction?: "show" | "hide" | "toggle";
    popovertarget?: string;
    popovertargetaction?: "show" | "hide" | "toggle";
    command?: string;
    commandfor?: string;
  }
}
