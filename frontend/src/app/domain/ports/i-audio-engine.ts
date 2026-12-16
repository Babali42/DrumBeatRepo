import { Track } from '../track';
import {StepIndex} from "../step-index";

export interface IAudioEngineCommands {
  readonly playPause: () => void;
  readonly pause: () => void;

  readonly setTracks : (tracks: readonly Track[]) => void;
  readonly setTrack : (trackName: string, filename: string) => void;

  readonly enableStep: (trackName: string, stepIndex: StepIndex) => void;
  readonly disableStep: (trackName: string, stepIndex: StepIndex) => void;
  readonly syncTracks: (tracks: readonly Track[]) => void;

  readonly playTrack: (trackName: string) => void;
  readonly playTrackInFolder: (fileName: string) => void;
}

export interface IAudioEngineQuery {
  readonly index: StepIndex;
  readonly isPlaying: boolean;
  readonly hasPlayed: boolean;
}

export interface IAudioEngine extends IAudioEngineCommands, IAudioEngineQuery {

}
