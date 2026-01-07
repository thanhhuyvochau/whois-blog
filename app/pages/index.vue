<template>
  <div class="blog-page">
    <div class="blog-page__hero">
      <h1 class="blog-page__hero-title">THE BLOG</h1>
    </div>

    <section class="blog-page__recent">
      <h2 class="blog-page__section-title">Recent blog posts</h2>

      <div class="blog-page__highlighted" v-if="blogs.length > 0">
        <UBlogPost orientation="horizontal" v-bind="blogs[0]" />
      </div>

      <div class="blog-page__grid">
        <UBlogPosts>
          <UBlogPost
            v-for="(blog, index) in blogs.slice(1)"
            :key="index"
            orientation="vertical"
            v-bind="blog"
          />
        </UBlogPosts>
      </div>
    </section>
  </div>
</template>

<script setup>
// No specific logic for the homepage

import { useBlogService } from "~/composables/useBlogService";

const blogService = useBlogService();

const blogs = ref([]);

onMounted(async () => {
  blogs.value = await blogService.getBlogs();
});
</script>

<style lang="scss" scoped>
.blog-page {
  &__hero {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem 0;

    &-title {
      font-size: 12vw;
      font-weight: bold;
      text-transform: uppercase;
    }
  }

  &__section-title {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 2rem;
  }

  &__highlighted {
    padding: 1rem 0;
    margin-bottom: 3rem;
  }

  &__grid {
    margin-top: 2rem;
  }
}
</style>
