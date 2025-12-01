const searchForm = document.getElementById("searchForm");
const usernameInput = document.getElementById("usernameInput");
const errorMessage = document.getElementById("error");
const resultSection = document.getElementById("result");
const resultImg = document.getElementById("resultImg");
const resultName = document.getElementById("resultName");
const resultUsername = document.getElementById("resultUsername");
const resultBio = document.getElementById("resultBio");
const resultLocationSpan = document.getElementById("resultLocationSpan");
const resultDate = document.getElementById("resultDate");
const reposSpan = document.getElementById("reposSpan");
const followingsSpan = document.getElementById("followingsSpan");
const followersSpan = document.getElementById("followersSpan");
const resultLink = document.getElementById("resultLink");
const latestReposSection = document.getElementById("latestRepos");
const loadingMessage = document.getElementById("loading");
const latestReposList = document.getElementById("latestReposList");

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  searchUser();
});

async function searchUser() {
  const userName = usernameInput.value.trim();
  if (!userName) return alert("Please enter a username.");

  try {
    errorMessage.classList.add("hidden");
    resultSection.classList.add("hidden");
    latestReposSection.classList.add("hidden");
    loadingMessage.classList.remove("hidden");

    const response = await fetch(`https://api.github.com/users/${userName}`);
    if (!response.ok) throw new Error("User not found");

    const data = await response.json();

    resultImg.src = data.avatar_url;
    resultName.textContent = data.name || "No name provided";
    resultUsername.textContent = "@" + data.login;
    resultBio.textContent = data.bio || "No bio";
    resultLocationSpan.textContent = data.location || "Not provided";

    const joined = new Date(data.created_at);

    resultDate.textContent = joined.toLocaleDateString();
    reposSpan.textContent = data.public_repos;
    followingsSpan.textContent = data.following;
    followersSpan.textContent = data.followers;

    resultLink.href = data.html_url;

    resultSection.classList.remove("hidden");

    await getLatestRepos(userName);
  } catch (error) {
    errorMessage.classList.remove("hidden");
  } finally {
    loadingMessage.classList.add("hidden");
  }
}

async function getLatestRepos(username) {
  const repoRes = await fetch(
    `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
  );

  const repos = await repoRes.json();

  latestReposList.innerHTML = "";

  repos.forEach((repo) => {
    const li = document.createElement("li");
    li.className = "latest-repos__item";

    li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`;

    latestReposList.appendChild(li);
  });

  latestReposSection.classList.remove("hidden");
}
