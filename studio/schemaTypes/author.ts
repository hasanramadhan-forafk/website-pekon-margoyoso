import { defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "Penulis",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nama", type: "string", validation: (r) => r.required() }),
  ],
});
