import { BlogService } from "~/services/BlogService";

let blogService: BlogService;

export function useBlogService(): BlogService {
  if (!blogService) {
    blogService = new BlogService();
  }
  return blogService;
}
