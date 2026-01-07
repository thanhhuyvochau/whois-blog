import { BaseService } from "./BaseService";

// create blog service  --- IGNORE ---
export class BlogService extends BaseService {
  getBlogs() {
    return Promise.resolve([
      {
        as: "article",
        title: "Mastering Nuxt 3 Composition API",
        description:
          "Learn how to leverage auto-imports and specialized composables to build faster applications.",
        date: "2024-03-15T10:00:00Z",
        badge: {
          label: "Tutorial",
          color: "primary",
          variant: "subtle",
        },
        authors: [
          {
            name: "Alex River",
            avatar: { src: "https://i.pravatar.cc/150?u=alex" },
            to: "/authors/alex-river",
          },
        ],
        image: "https://picsum.photos/seed/nuxt/800/450",
        variant: "outline",
        to: "/blog/mastering-nuxt-3",
        target: "_self",
      },
      {
        as: "article",
        title: "Designing with Nuxt UI Components",
        description:
          "A deep dive into the customizable 'ui' prop and semantic color palettes for modern interfaces.",
        date: "2024-03-10",
        badge: "Design",
        authors: [
          {
            name: "Jordan Smith",
            avatar: { src: "https://i.pravatar.cc/150?u=jordan" },
          },
          {
            name: "Taylor Reed",
            avatar: { src: "https://i.pravatar.cc/150?u=taylor" },
          },
        ],
        image: {
          src: "https://picsum.photos/seed/design/800/450",
          alt: "Abstract design background",
          loading: "lazy",
        },
        variant: "soft",
        to: "https://external-resource.com",
        target: "_blank",
      },
      {
        as: "div",
        title: "Server-Side Rendering Explained",
        description:
          "Why SSR remains the king of SEO and how Nuxt handles hydration seamlessly behind the scenes.",
        date: "2024-02-28",
        badge: {
          label: "Architecture",
          color: "neutral",
          variant: "outline",
        },
        authors: [
          {
            name: "Casey Morgan",
            avatar: { src: "https://i.pravatar.cc/150?u=casey" },
          },
        ],
        image: "https://picsum.photos/seed/ssr/800/450",
        variant: "subtle",
        to: "/blog/ssr-explained",
      },
    ]);
  }
}
