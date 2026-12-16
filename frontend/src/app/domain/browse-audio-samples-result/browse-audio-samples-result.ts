import {DrumSample} from "../../../types/engine";

export interface BrowseAudioSamplesModalResult {
    readonly sample: DrumSample
}

export const DefaultBrowseAudioSamplesModalResult: BrowseAudioSamplesModalResult = {
  sample: {} as DrumSample
}
