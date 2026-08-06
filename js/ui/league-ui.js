import { fetchLeagueDetails } from '../api.js';

const statusMessage = document.getElementById('status');
const leagueTitle = document.getElementById('league-title');
const leagueDetails = document.getElementById('league-details');

export function setStatus(message, isError = false) {
  if (!statusMessage) return;
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? '#b42318' : '#344054';
}

export function setTitleError(message) {
  if (leagueTitle) leagueTitle.textContent = message;
  if (leagueDetails) leagueDetails.innerHTML = '';
}

function appendDetail(label, value) {
  if (!leagueDetails) return;

  const dt = document.createElement('dt');
  dt.textContent = label;

  const dd = document.createElement('dd');
  dd.textContent = value ?? 'N/A';

  leagueDetails.appendChild(dt);
  leagueDetails.appendChild(dd);
}

export function renderLeagueDetails(league) {
  if (!leagueTitle || !leagueDetails) return;

  leagueTitle.textContent = league.name || 'Unnamed league';
  leagueDetails.innerHTML = '';

  appendDetail('League ID', league.league_id);
  appendDetail('Season', league.season);
  appendDetail('Sport', league.sport);
  appendDetail('Status', league.status);
  appendDetail('Total Rosters', league.total_rosters);
  appendDetail('Draft ID', league.draft_id);
  appendDetail('Previous League ID', league.previous_league_id);
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const leagueId = params.get('leagueId');
  const leagueName = params.get('leagueName') || 'League';

  if (!leagueId) {
    if (leagueTitle) leagueTitle.textContent = 'No league selected.';
    setStatus('Missing league id in URL.', true);
    return;
  }

  if (leagueTitle) leagueTitle.textContent = leagueName;
  setStatus(`Loading details for ${leagueName}...`);

  try {
    const league = await fetchLeagueDetails(leagueId);
    renderLeagueDetails(league);
    setStatus(`Loaded details for ${league.name || leagueName}.`);
  } catch (error) {
    if (leagueTitle) leagueTitle.textContent = 'League details unavailable.';
    setStatus(error.message || 'Unexpected error.', true);
  }
}

init();