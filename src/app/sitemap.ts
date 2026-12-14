import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { seoPages } from "@/config/seo-pages";
import { absoluteUrl } from "@/lib/seo";
import { getAllPackages } from "@/services/packageService";
import { getAllDestinations } from "@/services/destinationService";
import { getAllBlogs } from "@/services/blogService";
import { festivePackages } from "@/data/festive-packages";
import { festiveMedia } from "@/data/festive-media";

// Update only when the festive collection's content or imagery changes.
const festiveLastModified = "2026-11-03";
const festiveCollectionPath = "/christmas-new-year-tours";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.isIndexable) return [];
  const blogs = getAllBlogs();
  // Follow actual content updates, so rebuilding alone does not change crawl dates.
  const latestBlogUpdate = blogs.reduce<string | undefined>((latest, blog) => (
    !latest || Date.parse(blog.updatedAt) > Date.parse(latest) ? blog.updatedAt : latest
  ), undefined);

  return [
    ...Object.keys(seoPages).map(path => ({
      url: absoluteUrl(path),
      ...(path === festiveCollectionPath ? {
        lastModified: festiveLastModified,
        images: [...new Set([festiveMedia.hero.src, ...festivePackages.map(item => item.image)])].map(absoluteUrl),
      } : {}),
      ...(path === "/blogs" && latestBlogUpdate ? {
        lastModified: latestBlogUpdate,
      } : {}),
    })),
    ...festivePackages.map(item => ({
      url: absoluteUrl(`${festiveCollectionPath}/${item.slug}`),
      lastModified: festiveLastModified,
      images: [absoluteUrl(item.image)],
    })),
    ...getAllPackages().map(item => ({ url: absoluteUrl(`/packages/${item.slug}`), lastModified: item.updatedAt, images: [absoluteUrl(item.coverImage)] })),
    ...getAllDestinations().map(item => ({ url: absoluteUrl(`/destinations/${item.slug}`), lastModified: item.updatedAt, images: [absoluteUrl(item.image)] })),
    ...blogs.map(item => ({ url: absoluteUrl(`/blogs/${item.slug}`), lastModified: item.updatedAt, images: [absoluteUrl(item.featuredImage)] })),
  ];
}
