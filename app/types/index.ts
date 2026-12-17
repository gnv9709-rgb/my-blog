export type Category =
  | 'ALL'
  | 'Sports'
  | '인터뷰 촬영'
  | '메디컬 숏폼'
  | 'Vlog'
  | '스케치 코미디'
  | '라이브 방송'
  | '바이럴 숏폼'
  | '예능'
  | '모션그래픽'
  | '현장 스케치'
  | 'AI';

export interface Credit {
  role: string;
  name: string;
}

export interface Detail {
  label: string;
  value: string;
}

export interface Equipment {
  카메라?: string[];
  렌즈?: string[];
  조명?: string[];
  마이크?: string[];
  기타?: string[];
}

export interface Video {
  id: string;
  youtubeId?: string;
  externalUrl?: string;
  /** Self-hosted video file (e.g. '/videos/10.mp4') — plays inline on-site. */
  videoFile?: string;
  thumbnail?: string;
  title: string;
  client?: string;
  category: Exclude<Category, 'ALL'>;
  year: number;
  featured?: boolean;
  vertical?: boolean;
  description?: string;
  details?: Detail[];
  equipment?: Equipment;
  credits?: Credit[];
}
