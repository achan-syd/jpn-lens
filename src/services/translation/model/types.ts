/** What the side panel can show for a translation. */
export type Translation =
  | {readonly status: 'idle'}
  | {readonly status: 'loading'}
  | {readonly status: 'done'; readonly text: string}
  | {readonly status: 'error'; readonly message: string};
