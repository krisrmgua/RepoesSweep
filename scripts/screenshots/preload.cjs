const { contextBridge, ipcRenderer } = require('electron');
const fixture = require('./fixture.cjs');
const state = structuredClone(fixture.state);
let changed;
const calls = [];
const notify = () => { if (changed) changed(structuredClone(state)); };
const noOp = async () => {};
const api = {
  getState: async () => structuredClone(state),
  refresh: async () => structuredClone(state),
  onChanged: callback => { changed = callback; return () => {}; },
  onClosed: () => () => {},
  fitHeight: async height => ipcRenderer.send('capture:fit', fixture.width, height),
  setPrefs: async patch => { Object.assign(state.prefs, patch); notify(); return structuredClone(state); },
  hide: noOp,
  quit: noOp,
  openExternal: noOp,
  dismissUpdate: noOp,
  pull: async paths => { calls.push({ action: 'pull', paths }); },
  pullFix: async paths => { calls.push({ action: 'pullFix', paths }); },
  clean: async paths => { calls.push({ action: 'clean', paths }); },
  deleteRemote: async request => { calls.push({ action: 'deleteRemote', request }); },
};
ipcRenderer.on('capture:update', (_event, patch) => { Object.assign(state, patch); notify(); });
contextBridge.exposeInMainWorld(fixture.bridge, api);
window.addEventListener('error', event => ipcRenderer.send('capture:error', event.message));
window.addEventListener('unhandledrejection', event => ipcRenderer.send('capture:error', String(event.reason)));
contextBridge.exposeInMainWorld('screenshotTest', { calls: () => structuredClone(calls) });
