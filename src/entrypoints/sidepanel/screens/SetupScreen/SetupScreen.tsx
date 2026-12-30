import {Download} from 'lucide-react';

type SetupScreenProperties = {
  isInstalling: boolean;
  hasFailed: boolean;
  progressPercent: number;
  infoUrl: string;
  onInstall: () => void;
  onDecline: () => void;
};

const ICON_SIZE = 40;

export function SetupScreen({
  isInstalling,
  hasFailed,
  progressPercent,
  infoUrl,
  onInstall,
  onDecline,
}: SetupScreenProperties) {
  return (
    <section className="screen-card">
      <Download size={ICON_SIZE} strokeWidth={1.25} className="screen-icon" />
      <h1 className="screen-title">Welcome to jpn-lens</h1>
      {isInstalling ? (
        <>
          <p className="screen-hint">Downloading language pack. Please wait.</p>
          <div
            className="setup-progress"
            role="progressbar"
            aria-valuenow={progressPercent}
          >
            <div
              className="setup-progress-bar"
              style={{width: `${progressPercent}%`}}
            />
          </div>
          <p className="screen-hint">{progressPercent}%</p>
        </>
      ) : (
        <>
          <p className="screen-hint">
            Translations use Chrome&apos;s{' '}
            <a
              href={infoUrl}
              target="_blank"
              rel="noreferrer"
              className="screen-link"
            >
              Japanese to English pack
            </a>
            . Click install to enable this feature
          </p>
          <div className="setup-actions">
            <button
              type="button"
              className="primary-button"
              onClick={onInstall}
            >
              {hasFailed ? 'Try again' : 'Install'}
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={onDecline}
            >
              Not now
            </button>
          </div>
        </>
      )}
      {hasFailed && <p className="screen-hint">The download failed.</p>}
    </section>
  );
}
