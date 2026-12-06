export default {
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: Rule => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: Rule => Rule.required() },
    { name: "excerpt", title: "Short summary", type: "text", rows: 3 },
    { name: "body", title: "Body", type: "array", of: [{ type: "block" }] },
    { name: "category", title: "Category", type: "reference", to: [{ type: "category" }] },
    { name: "featuredImage", title: "Featured image", type: "image", options: { hotspot: true } },
    { name: "publishedAt", title: "Publication date", type: "datetime" },
    { name: "seoTitle", title: "SEO title", type: "string" },
    { name: "seoDescription", title: "SEO description", type: "text", rows: 2 }
  ],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "featuredImage" } }
};
