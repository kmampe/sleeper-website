import { API_BASE, DEFAULT_SPORT, DEFAULT_SEASON } from './config.js';

export async function fetchUser(username) {
  const response = await fetch(`${API_BASE}/user/${encodeURIComponent(username)}`);
  if (!response.ok) throw new Error('User not found or unavailable.');
  return response.json();
}

export async function fetchUserLeagues(userId, sport = DEFAULT_SPORT, season = DEFAULT_SEASON) {
  const response = await fetch(`${API_BASE}/user/${userId}/leagues/${sport}/${season}`);
  if (!response.ok) throw new Error('Unable to load leagues.');
  return response.json();
}

export async function fetchLeagueDetails(leagueId) {
  const response = await fetch(`${API_BASE}/league/${encodeURIComponent(leagueId)}`);
  if (!response.ok) throw new Error('Unable to load league details.');
  return response.json();
}