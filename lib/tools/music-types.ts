export type TrackMeta = {
  title: string;
  artist: string;
  album: string;
};

export type PlayerTrack = TrackMeta & {
  id: string;
  name: string;
  sizeBytes: number;
  file: File;
};

export type RepeatMode = "off" | "all" | "one";

export type PlaybackState = {
  tracks: PlayerTrack[];
  /** -1 表示没在播 */
  index: number;
  isPlaying: boolean;
  /** 当前这首解码失败（格式不支持 / 文件坏了）—— 组件必须能表达这个状态 */
  failed: boolean;
  volume: number;
  shuffle: boolean;
  repeat: RepeatMode;
  rootName: string | null;
  scanning: { active: boolean; found: number };
  error: string | null;
};

export type ClockState = {
  currentTime: number;
  duration: number;
};

export type DirHandleLike = {
  kind: "directory";
  name: string;
  values: () => AsyncIterableIterator<
    { kind: "file"; name: string; getFile: () => Promise<File> } | DirHandleLike
  >;
  queryPermission?: (d: { mode: "read" }) => Promise<PermissionState>;
  requestPermission?: (d: { mode: "read" }) => Promise<PermissionState>;
};

declare global {
  interface Window {
    showDirectoryPicker?: (options?: {
      mode?: "read" | "readwrite";
      id?: string;
      startIn?: string;
    }) => Promise<DirHandleLike>;
  }
}

