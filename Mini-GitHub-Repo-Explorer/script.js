async function searchRepos() {
const query = document.getElementById('searchInput').value.trim();
const resultsDiv = document.getElementById('results');
resultsDiv.innerHTML = '<p>Loading...</p>';
if (!query) {
resultsDiv.innerHTML = '<p>Please enter a search term.</p>';
return;
}
try {
const res = await fetch(`https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc`);
const data = await res.json();
resultsDiv.innerHTML = data.items.slice(0, 10).map(repo => `
<div class='repo'>
<a href='${repo.html_url}' target='_blank'>${repo.full_name}</a>
<p>⭐ ${repo.stargazers_count} | ${repo.language || 'N/A'}</p>
</div>
`).join('');
} catch (e) {
resultsDiv.innerHTML = '<p>Error fetching repositories.</p>';
}
}