import {useEffect, useState} from 'react';
import {
  TRANSLATOR_INFO_URL,
  checkTranslatorSetup,
  installTranslator,
} from '@/services/translation';

type SetupStatus =
  'checking' | 'ready' | 'needs-install' | 'installing' | 'failed';

type TranslatorSetupState = {
  status: SetupStatus;
  progressPercent: number;
  infoUrl: string;
  install: () => void;
  decline: () => void;
};

export function useTranslatorSetup(): TranslatorSetupState {
  const [status, setStatus] = useState<SetupStatus>('checking');
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    let isOutdated = false;

    checkTranslatorSetup()
      .then(setup => {
        if (isOutdated) return;
        setStatus(setup === 'needs-install' ? 'needs-install' : 'ready');
      })
      .catch(() => {
        if (!isOutdated) setStatus('ready');
      });

    return () => {
      isOutdated = true;
    };
  }, []);

  function install(): void {
    setProgressPercent(0);
    setStatus('installing');
    installTranslator(setProgressPercent)
      .then(() => {
        setStatus('ready');
      })
      .catch((error: unknown) => {
        console.warn('jpn-lens: could not install the translator', error);
        setStatus('failed');
      });
  }

  return {
    status,
    progressPercent,
    infoUrl: TRANSLATOR_INFO_URL,
    install,
    decline: closePanel,
  };
}

function closePanel(): void {
  window.close();
}
