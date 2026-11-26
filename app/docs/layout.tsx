import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "@/lib/source";
import {
  CustomSidebarItem,
  CustomSidebarSeparator,
  SidebarNavMotionProvider,
} from "@/components/SidebarCustom";
import Image from "next/image";
import type { ReactNode } from "react";
import { Package, Compass } from "lucide-react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <SidebarNavMotionProvider>
      <DocsLayout
      tree={source.pageTree}
      githubUrl="https://github.com/reinieltalplacido/rdev"
      nav={{
        title: (
          <span className="inline-flex h-7 w-[104px] items-center overflow-hidden">
            <Image
              src="/Rdev.png"
              alt="Rdev"
              width={2172}
              height={724}
              priority
              className="h-[50px] w-[150px] max-w-none shrink-0 translate-y-[1.5px] -ml-[25px] select-none invert dark:invert-0"
            />
          </span>
        ),
      }}
      sidebar={{
        defaultOpenLevel: 1,
        tabs: {
          transform: (option) => {
            if (option.url.startsWith("/docs/libraries")) {
              return {
                ...option,
                icon: <Package className="h-4 w-4 shrink-0 text-zinc-300" />,
              };
            }
            if (option.url.startsWith("/docs/resources")) {
              return {
                ...option,
                icon: <Compass className="h-4 w-4 shrink-0 text-zinc-300" />,
              };
            }
            return option;
          },
        },
        components: {
          Item: CustomSidebarItem,
          Separator: CustomSidebarSeparator,
        },
      }}
      containerProps={{
        style: {
          gridTemplate: `"sidebar header toc"
"sidebar toc-popover toc"
"sidebar tabs toc"
"sidebar main toc" 1fr / var(--fd-sidebar-col) minmax(0, 1fr) var(--fd-toc-width)`,
        },
      }}
    >
      {children}
    </DocsLayout>
    </SidebarNavMotionProvider>
  );
}
