export interface InternalTimetableProps {
  weekdays: number[];
  hours: number[];
  hourLabelHeight: number;
  getCollisionPos: (event: TimetableEvent) => { pos: number; of: number };
}

export interface TimetableEvent<T = {}> {
  id: string;
  weekday: number;
  start: string;
  end: string;
  label?: string;
  color?: string;
  data?: T;
}
