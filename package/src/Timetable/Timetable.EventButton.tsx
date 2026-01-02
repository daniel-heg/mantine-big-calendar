import dayjs from 'dayjs';
import React from 'react';
import { BoxProps, NavLink } from '@mantine/core';
import { useTimetableContext } from './Timetable.context';
import { TimetableEvent } from './Timetable.types';

export const TimetableEventButton = ({ event }: { event: TimetableEvent }) => {
  const { scaleHourHeight, hoursRange, onEventClick, getCollisionPos } = useTimetableContext();

  const dStart = dayjs(event.start, 'HH:mm:ss');
  const dEnd = dayjs(event.end, 'HH:mm:ss');

  const startInMinutes = (dStart.hour() - hoursRange.from) * 60 + dStart.minute();
  const endInMinutes = (dEnd.hour() - hoursRange.from) * 60 + dEnd.minute();

  const collisionInfo = getCollisionPos(event);

  const positionalStyles = {
    position: 'absolute',
    top: startInMinutes * scaleHourHeight,
    left: `${(100 / collisionInfo.of) * collisionInfo.pos}%`,
    height: (endInMinutes - startInMinutes) * scaleHourHeight,
    width: `${100 / collisionInfo.of}%`,
  } as BoxProps['style'];

  return (
    <NavLink
      variant="filled"
      style={positionalStyles}
      styles={{
        root: {
          padding: 0,
          border: '1px solid var(--mantine-color-default-border)',
          borderRadius: 'var(--mantine-radius-default)',
        },
        label: {
          margin: event.label ? 4 : 0,
        },
        description: {
          margin: 4,
          fontWeight: 'normal',
        },
      }}
      autoContrast
      active
      onClick={(mouseEvent) =>
        onEventClick?.({
          mouseEvent,
          event,
          collisionInfo,
        })
      }
      label={event.label}
      color={event.color}
      description={`${dStart.format('HH:mm')} - ${dEnd.format('HH:mm')}`}
    />
  );
};
