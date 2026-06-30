const articleGrid = document.querySelector("#articleGrid");
const searchInput = document.querySelector("#searchInput");
const tagFilters = document.querySelector("#tagFilters");

let articles = [];
let activeTag = "全部";

const normalize = (value) => value.toLocaleLowerCase("zh-Hant");

function renderTags() {
  const tags = ["全部", ...new Set(articles.flatMap((article) => article.tags))];
  tagFilters.innerHTML = tags
    .map(
      (tag) =>
        `<button class="tag-filter${tag === activeTag ? " active" : ""}" type="button" data-tag="${tag}">${tag}</button>`,
    )
    .join("");
}

function renderArticles() {
  const query = normalize(searchInput.value.trim());
  const filtered = articles.filter((article) => {
    const text = normalize(
      [article.title, article.summary, article.body, article.tags.join(" ")].join(" "),
    );
    const matchesSearch = query.length === 0 || text.includes(query);
    const matchesTag = activeTag === "全部" || article.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  articleGrid.innerHTML =
    filtered
      .map(
        (article) => `
          <article class="article-card">
            <p class="eyebrow">${article.category}</p>
            <h3>${article.title}</h3>
            <p>${article.summary}</p>
            <p>${article.body}</p>
            <div class="tag-row">
              ${article.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </article>
        `,
      )
      .join("") || `<p>找不到符合條件的文章。</p>`;
}

async function loadArticles() {
  const response = await fetch("assets/wiki-data.json");
  articles = await response.json();
  renderTags();
  renderArticles();
}

searchInput.addEventListener("input", renderArticles);

tagFilters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-tag]");
  if (!button) return;
  activeTag = button.dataset.tag;
  renderTags();
  renderArticles();
});

loadArticles();
