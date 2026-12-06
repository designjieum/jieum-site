"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { IS_PORTFOLIO } from "@/lib/content";

const isExternal = (href: string) => /^(https?:|tel:|mailto:|sms:)/.test(href);

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * 모든 링크의 공통 컴포넌트.
 * IS_PORTFOLIO가 켜져 있으면 외부 링크 이동만 막는다 (호버·포커스·누름 효과는 그대로).
 */
export default function SmartLink({ href, onClick, children, ...rest }: Props) {
  const external = isExternal(href);
  const newTab = external && href.startsWith("http");

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (IS_PORTFOLIO && external) e.preventDefault();
    onClick?.(e);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
