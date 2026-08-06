const API_BASE = 'https://api.sleeper.app/v1';
const DEFAULT_SPORT = 'nfl';
const DEFAULT_SEASON = '2026';

const form = document.getElementById('user-form');
const statusMessage = document.getElementById('status');
const userDetails = document.getElementById('user-details');
const leagueList = document.getElementById('league-list');

const setStatus = (message, isError = false) => {
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? '#b42318' : '#344054';
};

const clearResults = () => {
  userDetails.innerHTML = '';
  leagueList.innerHTML = '';
};

const appendDetail = (label, value) => {
  const dt = document.createElement('dt');
  dt.textContent = label;
  const dd = document.createElement('dd');
  dd.textContent = value ?? 'N/A';
  userDetails.append(dt, dd);
};

const appendLeague = (league) => {
  const item = document.createElement('li');
  item.textContent = `${league.name} (${league.season})`;
  leagueList.appendChild(item);
};

const loadUserAndLeagues = async (username) => {
  setStatus('Loading user...');
  clearResults();

  const userResponse = await fetch(`${API_BASE}/user/${encodeURIComponent(username)}`);
  if (!userResponse.ok) {
    throw new Error('User not found or unavailable.');
  }

  const user = await userResponse.json();
  appendDetail('Username', user.username);
  appendDetail('Display Name', user.display_name);
  appendDetail('User ID', user.user_id);

  setStatus('Loading leagues...');
  const leaguesResponse = await fetch(`${API_BASE}/user/${user.user_id}/leagues/${DEFAULT_SPORT}/${DEFAULT_SEASON}`);

  if (!leaguesResponse.ok) {
    throw new Error('Unable to load leagues.');
  }

  const leagues = await leaguesResponse.json();
  if (!Array.isArray(leagues) || leagues.length === 0) {
    setStatus(`No ${DEFAULT_SEASON} ${DEFAULT_SPORT.toUpperCase()} leagues found for this user.`);
    return;
  }

  leagues.forEach(appendLeague);
  setStatus(`Loaded ${leagues.length} league(s).`);
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const username = String(formData.get('username') || '').trim();
  if (!username) {
    setStatus('Please enter a username.', true);
    clearResults();
    return;
  }

  try {
    await loadUserAndLeagues(username);
  } catch (error) {
    setStatus(error.message || 'Unexpected error.', true);
    clearResults();
  }
});
