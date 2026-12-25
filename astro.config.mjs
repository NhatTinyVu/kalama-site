// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLlmsTxt from "starlight-llms-txt";

// https://astro.build/config
export default defineConfig({
  site: "https://kalama.edu.pl",
  integrations: [
    starlight({
      title: `NhatTinyVu's blog`,
      description: `A tinkerer's notebook on math, science, and building software.`,
      locales: {
        root: { label: "Tiếng Việt", lang: "vi" },
        en: { label: "English", lang: "en" },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/nhattinyvu/kalama-site",
        },
      ],
      sidebar: [
        {
          label: "Toán",
          translations: { en: "Math" },
          items: [{ autogenerate: { directory: "toan" } }],
        },
        {
          label: "Khoa học",
          translations: { en: "Science" },
          items: [{ autogenerate: { directory: "khoa-hoc" } }],
        },
        {
          label: "Phần mềm",
          translations: { en: "Software" },
          items: [{ autogenerate: { directory: "software" } }],
        },
        {
          label: "AI",
          items: [{ autogenerate: { directory: "ai" } }],
        },
        {
          label: "Nhật ký",
          translations: { en: "Journal" },
          items: [{ autogenerate: { directory: "nhat-ky" } }],
        },
      ],
      plugins: [starlightLlmsTxt()],
    }),
  ],
});
