const statusMessage = document.querySelector("#status");
const repositoryList = document.querySelector("#repositories");

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list");
    }

    for (const repository of repositories) {
      const item = document.createElement("li");
      item.className = "repository-card";

      const heading = document.createElement("h3");
      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = repository.repository;
      heading.append(link);

      const description = document.createElement("p");
      description.textContent = repository.description;

      const date = document.createElement("p");
      date.className = "repository-date";
      date.textContent = `Starred on ${repository.starred_at}`;

      item.append(heading, description, date);
      repositoryList.append(item);
    }

    statusMessage.textContent = repositories.length
      ? ""
      : "No starred repositories yet.";
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    statusMessage.textContent =
      "Could not load starred repositories. Please try again later.";
  }
}

loadRepositories();
