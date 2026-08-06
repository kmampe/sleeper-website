import { DEFAULT_SEASON, DEFAULT_SPORT } from './config.js';
import { fetchUser, fetchUserLeagues } from './api.js';
import { form, leagueList, setStatus, clearLeagueList, renderLeagues } from './ui/home-ui.js';
import './pages/home.js';

async function loadUserAndLeagues(username) {
  setStatus('Loading user...');
  clearLeagueList();

  const user = await fetchUser(username);

  setStatus('Loading leagues...');
  const leagues = await fetchUserLeagues(user.user_id, DEFAULT_SPORT, DEFAULT_SEASON);

  if (!Array.isArray(leagues) || leagues.length === 0) {
    setStatus(`No ${DEFAULT_SEASON} ${DEFAULT_SPORT.toUpperCase()} leagues found for this user.`);
    return;
  }

  renderLeagues(leagues);
  setStatus(`Loaded ${leagues.length} league(s). Click "Load league".`);
}

if (!form || !leagueList) {
  throw new Error('Missing required DOM elements. Check index.html IDs.');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const username = String(new FormData(form).get('username') || '').trim();
  if (!username) {
    setStatus('Please enter a username.', true);
    clearLeagueList();
    return;
  }

  try {
    await loadUserAndLeagues(username);
  } catch (error) {
    setStatus(error.message || 'Unexpected error.', true);
    clearLeagueList();
  }
});

leagueList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-league-id]');
  if (!button) return;

  const leagueId = button.dataset.leagueId;
  const leagueName = button.dataset.leagueName || 'League';
  const params = new URLSearchParams({ leagueId, leagueName });

  window.location.href = `./league/index.html?${params.toString()}`;
});
