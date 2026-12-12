"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Phone, MessageSquareText } from "lucide-react";
import { detectSmsPlatform, smsHref, telHref } from "@/lib/contact";

type LinkProps = {
  className?: string;
  children?: ReactNode;
  icon?: boolean;
};

/** 전화 걸기 링크 */
export function CallLink({ className = "btn-primary", children = "전화 상담", icon = true }: LinkProps) {
  return (
    <a href={telHref()} className={className}>
      {icon && <Phone aria-hidden="true" className="size-[18px]" />}
      {children}
    </a>
  );
}

/** 문자 보내기 링크 — 템플릿이 본문에 들어가며, iOS에서는 iOS 형식으로 자동 전환 */
export function SmsLink({ className = "btn-secondary", children = "문자로 문의", icon = true }: LinkProps) {
  const [href, setHref] = useState(() => smsHref("android"));
  useEffect(() => {
    setHref(smsHref(detectSmsPlatform(navigator.userAgent, navigator.maxTouchPoints)));
  }, []);
  return (
    <a href={href} className={className}>
      {icon && <MessageSquareText aria-hidden="true" className="size-[18px]" />}
      {children}
    </a>
  );
}
