const form = document.getElementById('search-form');
const statusEl = document.getElementById('status');
const resultsEl = document.getElementById('results');
const template = document.getElementById('repo-template');

function formatNumber(value) {
  return new Intl.NumberFormat().format(value ?? 0);
}

function buildQuery(keyword, language) {
  const trimmedKeyword = keyword.trim();
  const trimmedLanguage = language.trim();

  let query = trimmedKeyword;
  if (trimmedLanguage) {
    query += ` language:${trimmedLanguage}`;
  }

  return query;
}

function clearResults() {
  resultsEl.textContent = '';
}

function renderRepositories(repositories) {
  clearResults();

  repositories.forEach((repo) => {
    const fragment = template.content.cloneNode(true);
    const link = fragment.querySelector('.repo-link');

    link.href = repo.html_url;
    link.textContent = repo.full_name;

    fragment.querySelector('.repo-description').textContent =
      repo.description || 'No description available.';
    fragment.querySelector('.repo-stars').textContent = `⭐ ${formatNumber(repo.stargazers_count)} stars`;
    fragment.querySelector('.repo-forks').textContent = `🍴 ${formatNumber(repo.forks_count)} forks`;
    fragment.querySelector('.repo-language').textContent = `🧠 ${repo.language || 'Unknown language'}`;

    resultsEl.appendChild(fragment);
  });
}

async function fetchRepositories(keyword, language, sort) {
  const query = buildQuery(keyword, language);
  const url = new URL('https://api.github.com/search/repositories');

  url.searchParams.set('q', query);
  url.searchParams.set('sort', sort);
  url.searchParams.set('order', 'desc');
  url.searchParams.set('per_page', '10');

  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API error (${response.status})`);
  }

  return response.json();
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const keyword = document.getElementById('query').value;
  const language = document.getElementById('language').value;
  const sort = document.getElementById('sort').value;

  statusEl.textContent = 'Searching repositories...';
  clearResults();

  try {
    const data = await fetchRepositories(keyword, language, sort);

    if (!data.items?.length) {
      statusEl.textContent = 'No repositories found. Try a different search query.';
      return;
    }

    statusEl.textContent = `Showing top ${data.items.length} repositories for "${keyword}".`;
    renderRepositories(data.items);
  } catch (error) {
    statusEl.textContent = `Unable to fetch repositories: ${error.message}`;
  }
});
