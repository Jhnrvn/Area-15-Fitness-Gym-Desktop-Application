import { contextBridge, ipcRenderer } from "electron";
import { electronAPI } from "@electron-toolkit/preload";

// Custom API for renderer
const api = {};

// Environment info
const env = {
  isElectron: true,
  platform: process.platform,
  nodeVersion: process.version,
  electronVersion: process.versions.electron,
};

// Expose only safe APIs to renderer
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("electron", electronAPI);
    contextBridge.exposeInMainWorld("api", api);
    contextBridge.exposeInMainWorld("env", env);

    // Expose fingerprint helper trigger
    contextBridge.exposeInMainWorld("fingerprint", {
      start: () => ipcRenderer.invoke("run-fingerprint-helper"),
      onClose: (callback) =>
        ipcRenderer.on("fingerprint-helper-closed", (_, data) =>
          callback(data),
        ),
    });
  } catch (error) {
    console.error("Error exposing APIs:", error);
  }
} else {
  // fallback if contextIsolation is false
  window.electron = electronAPI;
  window.api = api;
  window.env = env;
  window.fingerprint = {
    start: () => ipcRenderer.invoke("run-fingerprint-helper"),
  };
}
