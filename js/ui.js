export const form = document.getElementById('user-form');
export const statusMessage = document.getElementById('status');
export const leagueList = document.getElementById('league-list');

export function setStatus(message, isError = false) {
  if (!statusMessage) return;
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? '#b42318' : '#344054';
}

export function clearLeagueList() {
  if (!leagueList) return;
  leagueList.innerHTML = '';
}

export function renderLeagues(leagues) {
  clearLeagueList();
  if (!leagueList) return;

  leagues.forEach((league) => {
    const item = document.createElement('li');

    const label = document.createElement('span');
    label.textContent = `${league.name || 'Unnamed league'} (${league.season || 'N/A'})`;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Load league';
    button.dataset.leagueId = league.league_id;
    button.dataset.leagueName = league.name || 'Unnamed league';

    item.appendChild(label);
    item.appendChild(document.createTextNode(' '));
    item.appendChild(button);

    leagueList.appendChild(item);
  });
}