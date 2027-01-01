import type {ReactNode} from 'react';
import {EmptyScreen} from './screens/EmptyScreen/EmptyScreen';
import {SelectionScreen} from './screens/SelectionScreen/SelectionScreen';
import {SetupScreen} from './screens/SetupScreen/SetupScreen';
import {TabBar} from './ui/TabBar/TabBar';
import {useSelectedText} from './hooks/useSelectedText';
import {useTranslatorSetup} from './hooks/useTranslatorSetup';

export default function App() {
  const {selectedText, clear} = useSelectedText();
  const setup = useTranslatorSetup();

  return (
    <main className="flex min-h-screen flex-col bg-surface p-4 font-sans text-text">
      <TabBar />
      {toScreen()}
    </main>
  );

  function toScreen(): ReactNode {
    switch (setup.status) {
      case 'checking': // PATCH: loading screen to do later
        return null;
      case 'needs-install':
      case 'installing':
      case 'failed': // TODO: failed screen
        return (
          <SetupScreen
            isInstalling={setup.status === 'installing'}
            hasFailed={setup.status === 'failed'}
            progressPercent={setup.progressPercent}
            infoUrl={setup.infoUrl}
            onInstall={setup.install}
            onDecline={setup.decline}
          />
        );
      case 'ready':
        return selectedText.text === '' ? (
          <EmptyScreen />
        ) : (
          <SelectionScreen selectedText={selectedText} onClear={clear} />
        );
    }
  }
}
