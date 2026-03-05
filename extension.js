// @ts-check
'use strict';

const vscode = require('vscode');

/** @type {vscode.StatusBarItem | undefined} */
let statusBarItem;

/** @type {NodeJS.Timeout | undefined} */
let hideTimer;

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  // Create a status bar item that sits prominently
  statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    -9999 // lowest priority, far left
  );
  context.subscriptions.push(statusBarItem);

  // Listen for terminal shell integration events (exit code reporting)
  context.subscriptions.push(
    vscode.window.onDidEndTerminalShellExecution((event) => {
      const exitCode = event.exitCode;
      if (exitCode !== undefined && exitCode !== 0) {
        showRoast();
      }
    })
  );
}

function showRoast() {
  if (!statusBarItem) return;

  // Clear any existing hide timer
  if (hideTimer) {
    clearTimeout(hideTimer);
    hideTimer = undefined;
  }

  // Build the message — fire emoji bookends for that extra punch
  statusBarItem.text = '$(error)  YOUR CODE IS ASS, GET BETTER BOZO  $(error)';
  statusBarItem.tooltip = 'Terminal exited with a non-zero exit code. Yikes.';
  statusBarItem.backgroundColor = new vscode.ThemeColor(
    'statusBarItem.errorBackground'
  );
  statusBarItem.show();

  // Also fire a VS Code notification popup for maximum shame
  vscode.window.showErrorMessage('YOUR CODE IS ASS, GET BETTER BOZO 💀');

  // Auto-hide status bar indicator after 6 seconds
  hideTimer = setTimeout(() => {
    statusBarItem?.hide();
  }, 6000);
}

function deactivate() {
  if (hideTimer) {
    clearTimeout(hideTimer);
  }
}

module.exports = { activate, deactivate };
