//import * as webllm from "https://unpkg.com/@mlc-ai/web-llm/dist/index.js";
document.addEventListener("DOMContentLoaded", () => {
  const subscribeForm = document.getElementById("subscribeForm");

  if (subscribeForm) {
    subscribeForm.addEventListener("submit", handleSubscribe);
  }

  function handleSubscribe(event) {
    event.preventDefault();

    const emailInput = document.getElementById("email");
    const message = document.getElementById("subscribeMessage");
    const email = emailInput.value.trim();

    if (email === "") {
      message.textContent = "Email is required";
      message.className = "text-red-400";
      return;
    }

    if (!email.includes("@")) {
      message.textContent = "Please enter a valid email address";
      message.className = "text-red-400";
      return;
    }

    message.textContent = "Subscribed successfully!";
    message.className = "text-green-400";
    emailInput.value = "";
  }
let allBlogs = [];

fetch("./data/blogs.json")
  .then(res => res.json())
  .then(blogs => {
    allBlogs = blogs;
    renderBlogs(allBlogs);
  })
  .catch(err => console.error("BLOG FETCH ERROR:", err));

function renderBlogs(blogs) {
  const blogContainer = document.getElementById("blogContainer");
  if (!blogContainer) return;

  blogContainer.innerHTML = "";

  if (blogs.length === 0) {
    blogContainer.innerHTML =
      "<p class='col-span-3 text-center text-gray-500'>No blogs found</p>";
    return;
  }

  blogs.forEach(blog => {
    blogContainer.innerHTML += `
      <div class="bg-gray-100 rounded-lg overflow-hidden shadow">
        <img src="${blog.image}" class="w-full h-48 object-cover" alt="Image">
        <div class="p-4">
          <h3 class="font-semibold">${blog.title}</h3>
          <p class="text-sm text-gray-600">${blog.description}</p>
        </div>
      </div>
    `;
  });
}


const searchInput = document.getElementById("blogSearch");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();

    const filteredBlogs = allBlogs.filter(blog =>
      blog.title.toLowerCase().includes(query) ||
      blog.description.toLowerCase().includes(query)
    );

    renderBlogs(filteredBlogs);
  });
}
});