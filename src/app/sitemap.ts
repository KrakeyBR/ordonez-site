import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const routes = [
  "",
  "/sobre",
  "/areas-de-atuacao",
  "/areas-de-atuacao/recurso-de-multa",
  "/areas-de-atuacao/suspensao-da-cnh",
  "/areas-de-atuacao/cassacao-da-cnh",
  "/areas-de-atuacao/lei-seca",
  "/artigos",
  "/contato"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8
  }));
}
