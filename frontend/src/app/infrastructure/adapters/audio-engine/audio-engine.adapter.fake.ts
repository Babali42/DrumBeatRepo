import {IAudioEngine} from "../../../domain/ports/i-audio-engine";
import {Track} from "../../../domain/track";
import {StepIndex} from "../../../domain/step-index";

export class AudioEngineAdapterFake implements IAudioEngine {

  disableStep(_trackName: string, _stepIndex: number): void {
    void _trackName;
    void _stepIndex;
  }

  enableStep(_trackName: string, _stepIndex: number): void {
    void _trackName;
    void _stepIndex;
  }

  syncTracks(_tracks: readonly Track[]): void {
    void _tracks;
  }

  index: StepIndex = StepIndex(0);

  isPlaying: boolean = false;
  hasPlayed: boolean = false;

  pause(): void {
  }

  playPause(): void {
    this.hasPlayed = true;
    this.isPlaying = !this.isPlaying;
  }

  playTrack(_trackName: string): void {
    void _trackName;
  }

  playTrackInFolder(_filename: string): void  {
    void _filename;
  }

  setTracks(_tracks: readonly Track[]): void {
    void _tracks;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setTrack(_trackName: string, _filename: string) {

  }
}
