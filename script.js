let currentUser = localStorage.getItem("currentUser") || "";
let posts = JSON.parse(localStorage.getItem("posts")) || [
  {
    id: 1,
    title: "Welcome to BlogSpace",
    content: "This is a sample blog post. You can create, edit, delete posts and add comments.",
    author: "Admin",
    comments: ["Great platform!", "Nice blog example."]
  }
];

function saveData() {
  localStorage.setItem("posts", JSON.stringify(posts));
  localStorage.setItem("currentUser", currentUser);
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  if (pageId === "home") displayPosts();
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Please enter username and password.");
    return;
  }

  currentUser = username;
  saveData();
  document.getElementById("loginStatus").innerText = "Logged in as " + currentUser;
  alert("Login successful!");
  showPage("home");
}

function createPost() {
  if (!currentUser) {
    alert("Please login first.");
    showPage("login");
    return;
  }

  const title = document.getElementById("postTitle").value.trim();
  const content = document.getElementById("postContent").value.trim();

  if (!title || !content) {
    alert("Please fill all fields.");
    return;
  }

  posts.unshift({
    id: Date.now(),
    title: title,
    content: content,
    author: currentUser,
    comments: []
  });

  saveData();
  document.getElementById("postTitle").value = "";
  document.getElementById("postContent").value = "";
  alert("Post published successfully!");
  showPage("home");
}

function displayPosts() {
  const container = document.getElementById("postsContainer");
  container.innerHTML = "";

  if (posts.length === 0) {
    container.innerHTML = "<p>No blog posts yet.</p>";
    return;
  }

  posts.forEach(post => {
    const commentsHtml = post.comments.map(comment => `
      <div class="comment-box">${comment}</div>
    `).join("");

    container.innerHTML += `
      <div class="post-card">
        <h2>${post.title}</h2>
        <small>Posted by ${post.author}</small>
        <p style="margin-top:10px;">${post.content}</p>

        <button class="edit" onclick="editPost(${post.id})">Edit</button>
        <button class="danger" onclick="deletePost(${post.id})">Delete</button>

        <h3 style="margin-top:15px;">Comments</h3>
        ${commentsHtml || "<p>No comments yet.</p>"}
        <input id="comment-${post.id}" placeholder="Write a comment" />
        <button onclick="addComment(${post.id})">Add Comment</button>
      </div>
    `;
  });
}

function editPost(id) {
  const post = posts.find(item => item.id === id);
  const newTitle = prompt("Edit title:", post.title);
  const newContent = prompt("Edit content:", post.content);

  if (newTitle && newContent) {
    post.title = newTitle;
    post.content = newContent;
    saveData();
    displayPosts();
  }
}

function deletePost(id) {
  if (confirm("Are you sure you want to delete this post?")) {
    posts = posts.filter(post => post.id !== id);
    saveData();
    displayPosts();
  }
}

function addComment(id) {
  const input = document.getElementById("comment-" + id);
  const commentText = input.value.trim();

  if (!commentText) {
    alert("Please write a comment.");
    return;
  }

  const post = posts.find(item => item.id === id);
  post.comments.push(commentText);
  saveData();
  displayPosts();
}

if (currentUser) {
  document.addEventListener("DOMContentLoaded", () => {
    const status = document.getElementById("loginStatus");
    if (status) status.innerText = "Logged in as " + currentUser;
  });
}

displayPosts();
