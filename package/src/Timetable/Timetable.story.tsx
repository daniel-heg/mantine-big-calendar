import dayjs from 'dayjs';
import de from 'dayjs/locale/de';
import React from 'react';
import { Timetable } from './Timetable';
import { TimetableEvent } from './Timetable.types';

dayjs.locale(de);

export default { title: 'Timetable' };

const data = [
  {
    id: '019b2800-cad4-70eb-bf9c-a5d388b47c2e',
    weekday: 0,
    start: '08:00:00',
    end: '12:00:00',
    color: 'red',
    label: 'blabla',
  },
  {
    id: '019b2800-cc8b-73b8-80cf-1c43dda22a67',
    weekday: 0,
    start: '14:00:00',
    end: '18:00:00',
    color: 'lime',
  },
  {
    id: '019b2800-cdcb-73f3-b37b-790f040ba91d',
    weekday: 1,
    start: '08:00:00',
    end: '12:00:00',
  },
  {
    id: '019b2800-cf1b-73b2-bcc5-3da5b5e9e65d',
    weekday: 1,
    start: '14:00:00',
    end: '18:00:00',
  },
  {
    id: '019b2800-d1f8-7027-ab4d-b1750d2c7e43',
    weekday: 3,
    start: '08:00:00',
    end: '12:00:00',
  },
  {
    id: '019b2800-d32d-701c-adcf-8e43563b877d',
    weekday: 3,
    start: '14:00:00',
    end: '18:00:00',
  },
  {
    id: '019b2800-d4d2-715f-b74b-91302e488bfe',
    weekday: 4,
    start: '08:00:00',
    end: '14:00:00',
    color: 'pink',
  },
  {
    id: '019b2800-d0a5-73a7-bafe-aeaddf878772',
    weekday: 2,
    start: '07:00:00',
    end: '15:00:00',
    color: 'violet',
  },
  {
    id: '019b2800-d0a5-73a7-bafe-aeaddf878775',
    weekday: 2,
    start: '09:00:00',
    end: '17:00:00',
    color: 'lime',
  },
  {
    id: '019b2800-d0a5-73a7-bafe-aeaddf878778',
    weekday: 2,
    start: '16:00:00',
    end: '19:00:00',
    color: 'orange',
  },
] as TimetableEvent[];

export function Default() {
  return <Timetable events={data} />;
}

export function WithLabels() {
  return <Timetable events={data} withHourLabels withDateLabels />;
}

export function ConfiguredLabels() {
  return (
    <Timetable
      events={data}
      valueFormatHourLabels="H [Uhr]"
      weekdayFormat="full"
      withHourLabels
      withDateLabels
    />
  );
}

export function HourRange() {
  return (
    <Timetable
      events={data}
      weekdayFormat="full"
      withHourLabels
      withDateLabels
      hoursRange={{
        from: 6,
        to: 20,
      }}
    />
  );
}

export function DayRange() {
  return (
    <Timetable
      events={data}
      weekdayFormat="full"
      withHourLabels
      withDateLabels
      daysRange={{
        from: 1,
        to: 3,
      }}
    />
  );
}

export function Loading() {
  return <Timetable events={data} weekdayFormat="full" withHourLabels withDateLabels loading />;
}

export function NormalScale() {
  return (
    <Timetable
      events={data}
      scaleHourHeight={1}
      weekdayFormat="full"
      withHourLabels
      withDateLabels
    />
  );
}
