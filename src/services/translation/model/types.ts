/** What the side panel can show for a translation. */
export type Translation =
  | {readonly status: 'idle'}
  | {readonly status: 'loading'}
  | {readonly status: 'done'; readonly text: string}
  | {readonly status: 'error'; readonly message: string};

export type TranslatorSetup = 'ready' | 'needs-install' | 'unsupported';

export interface TranslationProvider {
  readonly infoUrl: string;
  translate(text: string, signal?: AbortSignal): Promise<string>;
  checkSetup(): Promise<TranslatorSetup>;
  install(onProgress: (percent: number) => void): Promise<void>;
}
