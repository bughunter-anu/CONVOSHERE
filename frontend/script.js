let currentUser = null;
let posts = [];

function login() {
  const username = document.getElementById("username").value;
  if (username === "") return alert("Enter username");
  currentUser = username;
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("postBox").style.display = "block";
}

function createPost() {
  const text = document.getElementById("postText").value;
  if (text === "") return alert("Empty post!");

  const post = {
    user: currentUser,
    content: text
  };

  posts.unshift(post);
  document.getElementById("postText").value = "";
  loadFeed();
}

function loadFeed() {
  const feed = document.getElementById("feed");
  feed.innerHTML = "";

  posts.forEach(p => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `<b>${p.user}</b><br>${p.content}`;
    feed.appendChild(div);
  });
}
