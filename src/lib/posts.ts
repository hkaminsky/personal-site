import { getCollection } from "astro:content";

// Published blog posts, newest first. When there are none, the "writing" menu
// link, the home page's "Latest writing" section and the /blog page are all left out.
export async function getPosts() {
  return (await getCollection("blog"))
    .filter(post => !post.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
