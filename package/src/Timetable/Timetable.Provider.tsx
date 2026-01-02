import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isBetween from 'dayjs/plugin/isBetween';
import localeData from 'dayjs/plugin/localeData';
import React, { PropsWithChildren, useCallback, useMemo } from 'react';
import { TimetableProps } from './Timetable';
import { TimetableContext } from './Timetable.context';
import { TimetableEvent } from './Timetable.types';

dayjs.extend(customParseFormat);
dayjs.extend(localeData);
dayjs.extend(isBetween);

export const TimetableProvider = ({
  children,
  weekdayFormat = 'short',
  scaleHourHeight = 1.0,
  ...props
}: TimetableProps & PropsWithChildren) => {
  const weekdays = Array.from({ length: 7 }, (_, i) => i).filter(
    (el) => el >= props.daysRange.from && el < props.daysRange.to
  );

  const hours = Array.from({ length: 24 }, (_, i) => i).filter(
    (el) => el >= props.hoursRange.from && el < props.hoursRange.to
  );

  const _getCollidingEvents = useCallback(
    (event: TimetableEvent) => {
      const event_start = dayjs(event.start, 'HH:mm:ss');
      const event_end = dayjs(event.end, 'HH:mm:ss');

      const collisions = props.events.filter((el) => {
        if (el.weekday !== event.weekday) return false;

        return (
          dayjs(el.start, 'HH:mm:ss').isBetween(event_start, event_end, null, '[]') ||
          dayjs(el.end, 'HH:mm:ss').isBetween(event_start, event_end, null, '[]')
        );
      });

      return collisions;
    },
    [props.events]
  );

  const _getChainedCollidingEvents = useCallback(
    (event: TimetableEvent) => {
      let set = _getCollidingEvents(event);

      while (true) {
        const tmp = [...new Set(set.flatMap((el) => _getCollidingEvents(el)))];

        if (tmp.length === set.length) {
          return tmp;
        }

        set = tmp;
      }
    },
    [props.events, _getCollidingEvents]
  );

  const getCollisionPos = useCallback(
    (event: TimetableEvent) => {
      const colliding_events = _getChainedCollidingEvents(event);

      const index = colliding_events.findIndex((el) => el.id == event.id);

      return {
        pos: index === -1 ? 0 : index,
        of: colliding_events.length,
      };
    },
    [props.events]
  );

  return (
    <TimetableContext.Provider
      value={{
        ...props,
        scaleHourHeight,
        hours,
        weekdays,
        hourLabelHeight: 10,
        getCollisionPos,
      }}
    >
      {children}
    </TimetableContext.Provider>
  );
};
