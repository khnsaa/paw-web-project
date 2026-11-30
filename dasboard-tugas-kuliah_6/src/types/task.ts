export type TaskStatus = 'Belum Selesai' | 'Selesai';
export type CourseName =
  | 'Pengembangan Aplikasi Web'
  | 'Pemrograman Mobile'
  | 'Manajemen Basis Data'
  | 'Rekayasa Perangkat Lunak'
  | 'Jaringan Komputer';

export interface Task {
  id: string;             // primitive: string
  title: string;          // primitive: string
  course: CourseName;     // union type
  deadline: string;       // primitive: string
  sks: number;            // primitive: number
  isCompleted: boolean;   // primitive: boolean
  status: TaskStatus;     // union type
}

export type TaskList = Task[]; // type alias untuk Array