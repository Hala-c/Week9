import { displayPosts } from './api.js';
import { formatDate } from './date.js';
import { postGenerator } from './generator.js';
import { wait } from './utls.js';

//---------------------------------------------------------
const postContainer = document.getElementById('post');
const nextBtn = document.getElementById('next');


function showPost(post) {
    const now = new Date();
    postContainer.innerHTML = `
        <h2>${post.title}</h2>
        <p>${post.body}</p>
        <small>${formatDate(now)}</small>
    `;
}

(async function () {
  try {
    const posts = await displayPosts();
    const postIterator = postGenerator(posts);

    const first = postIterator.next();
    if (!first.done) showPost(first.value);

    nextBtn.addEventListener('click', async () => {
      const next = postIterator.next();
      if (!next.done) {
        await wait(1);
        showPost(next.value);
      }
    });

  } catch (err) {
    alert('Something went wrong in main!');
    console.error(err);
  }
})();
