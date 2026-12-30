import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "pekon-margoyoso",
  title: "Pekon Margoyoso",
  projectId: "jvuplvdz",
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
