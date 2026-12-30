import { defineArrayMember, defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Berita",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Judul", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug URL",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Tanggal Terbit",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({ name: "author", title: "Penulis", type: "reference", to: [{ type: "author" }] }),
    defineField({
      name: "mainImage",
      title: "Gambar Utama",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Teks Alternatif", type: "string" })],
    }),
    defineField({ name: "excerpt", title: "Ringkasan", type: "text", rows: 3 }),
    defineField({
      name: "body",
      title: "Isi Berita",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
  ],
});
