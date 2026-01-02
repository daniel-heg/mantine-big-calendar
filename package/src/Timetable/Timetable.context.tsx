import { createContext, useContext } from 'react';
import { TimetableProps } from './Timetable';
import { InternalTimetableProps } from './Timetable.types';

export const TimetableContext = createContext<
  (TimetableProps & InternalTimetableProps) | undefined
>(undefined);

export const useTimetableContext = () => {
  const context = useContext(TimetableContext);

  if (context === undefined) {
    throw new Error('useTimetableContext must be used within a TimetableProvider');
  }

  return context;
};
