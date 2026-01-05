import { contextBridge } from 'electron';

// Minimal preload - expose a safe, empty namespace for future IPC
contextBridge.exposeInMainWorld('electron', {});
