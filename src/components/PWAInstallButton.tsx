import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../lib/pwa';
import { Button } from './Button';
import { Modal } from './Modal';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <Button
        variant="calm"
        onClick={() => void install()}
        className={compact ? 'text-xs px-3 py-2' : 'w-full'}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Install Sahyog offline
      </Button>
    );
  }

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setShowGuide(true)}
        className={compact ? 'text-xs px-3 py-2' : 'w-full'}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        {isIOS ? 'Add to Home Screen (iOS)' : 'How to install offline'}
      </Button>

      <Modal
        isOpen={showGuide}
        onClose={() => setShowGuide(false)}
        title="Install Sahyog on your device"
      >
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {isIOS ? (
            <ol className="list-decimal pl-5 space-y-2">
              <li>Tap the <strong>Share</strong> icon in your Safari toolbar.</li>
              <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
              <li>Tap <strong>Add</strong> to open Sahyog like an app — even in airplane mode.</li>
            </ol>
          ) : (
            <ol className="list-decimal pl-5 space-y-2">
              <li>Open your browser menu (three dots) or the install icon in the address bar.</li>
              <li>Select <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
              <li>Sahyog’s service worker caches the app shell locally so it works offline after initial load.</li>
            </ol>
          )}
          <Button variant="primary" fullWidth onClick={() => setShowGuide(false)}>
            Got it
          </Button>
        </div>
      </Modal>
    </>
  );
};
