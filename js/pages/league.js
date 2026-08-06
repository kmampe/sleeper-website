import { fetchLeagueDetails } from '../api.js';
import { setStatus, renderLeagueDetails, setTitleError } from '../ui/league-ui.js';

async function init() {
  const params = new URLSearchParams(window.location.search);
  const leagueId = params.get('leagueId');
  const leagueName = params.get('leagueName') || 'League';

  if (!leagueId) {
    setTitleError('No league selected.');
    setStatus('Missing league id in URL.', true);
    return;
  }

  setStatus(`Loading details for ${leagueName}...`);
  try {
    const league = await fetchLeagueDetails(leagueId);
    renderLeagueDetails(league);
    setStatus(`Loaded details for ${league.name || leagueName}.`);
  } catch (error) {
    setTitleError('League details unavailable.');
    setStatus(error.message || 'Unexpected error.', true);
  }
}

init();