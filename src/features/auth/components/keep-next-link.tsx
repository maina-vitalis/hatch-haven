"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { getNext, withNext } from "@/lib/safe-next";

type Props = { href: string; className?: string; children: React.ReactNode };

// A link between sign-in and sign-up that keeps ?next= from the current page.
export function KeepNextLink({ href, className, children }: Props) {
  const router = useRouter();

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    // Let Ctrl or Cmd click open a new tab as usual.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    router.push(withNext(href, getNext()));
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
