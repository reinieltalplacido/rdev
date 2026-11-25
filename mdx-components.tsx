import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { ResourceCard, ResourceGrid } from "@/components/ResourceShowcase";
import { CategoryCard, CategoryGrid } from "@/components/CategoryShowcase";
import { PublicApiDirectory } from "@/components/PublicApiDirectory";

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    ResourceGrid,
    ResourceCard,
    CategoryGrid,
    CategoryCard,
    PublicApiDirectory,
    ...components,
  };
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return getMDXComponents(components);
}
