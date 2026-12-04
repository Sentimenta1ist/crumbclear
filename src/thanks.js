// Opened once by the service worker (after an update or at browser start)
// for people who have used CrumbClear for a while. Shows what it has done
// and asks for a store rating; either answer is final.
import { DEFAULT_SETTINGS, reviewUrl } from './lib.js';
import { num, localize } from './i18n.js';

const $ = (id) => document.getElementById(id);

async function answer(value) {
  const { settings = {} } = await chrome.storage.local.get('settings');
  await chrome.storage.local.set({ settings: { ...DEFAULT_SETTINGS, ...settings, ratePrompt: value } });
}

localize();

const { stats = {} } = await chrome.storage.local.get('stats');
$('sCookies').textContent = num(stats.cookies || 0);
$('sSites').textContent = num(stats.sites || 0);
$('sRuns').textContent = num(stats.runs || 0);

$('rateYes').addEventListener('click', async () => {
  await answer('done');
  location.assign(reviewUrl(chrome.runtime.id));
});

$('rateNo').addEventListener('click', async () => {
  await answer('dismissed');
  window.close();
});

$('report').addEventListener('click', (e) => {
  e.preventDefault();
  const version = chrome.runtime.getManifest ? chrome.runtime.getManifest().version : '';
  const body = `CrumbClear ${version}\n\nWhat happened:\n\nWhat you expected:\n`;
  location.assign(`https://github.com/Sentimenta1ist/crumbclear/issues/new?body=${encodeURIComponent(body)}`);
});
