
export async function displayPosts() {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);

    if (!response.ok)
      throw new Error('Network response was not ok');

    const posts = await response.json();
    return posts;

  } catch (err) {
    console.error(err);
    throw err; 
  }
}
