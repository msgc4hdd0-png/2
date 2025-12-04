export interface Track {
  id: string;
  file: File;
  name: string;
  url: string;
  duration?: number;
}

export enum PlayerState {
  STOPPED = 'STOPPED',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED'
}
