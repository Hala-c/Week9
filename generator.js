export function* postGenerator(posts) {
   for (const post of posts) {
      yield post;
   }
}
