import dayjs from 'dayjs';
import React from 'react';
import { Card, LoadingOverlay, NavLink, Table } from '@mantine/core';
import { useTimetableContext } from './Timetable.context';
import { TimetableEventButton } from './Timetable.EventButton';

export const TimetableBody = () => {
  const { loading, weekdays, scaleHourHeight, hours, events, onCellClick } = useTimetableContext();

  return (
    <Card padding={0} pos="relative" withBorder>
      <LoadingOverlay visible={loading} />
      <Table withColumnBorders>
        <Table.Tbody>
          <Table.Tr p={0}>
            {weekdays.map((weekday) => (
              <Table.Th
                p={0}
                key={`cell_weekday_${weekday}`}
                h={hours.length * 60 * scaleHourHeight}
                pos="relative"
              >
                <Table striped highlightOnHover>
                  <Table.Tbody>
                    {hours.map((hour) => (
                      <Table.Tr h={60 * scaleHourHeight}>
                        <Table.Td
                          onClick={(event) =>
                            onCellClick?.({
                              mouseEvent: event,
                              weekday,
                              hour,
                            })
                          }
                        />
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>

                {events
                  .filter((event) => event.weekday === weekday)
                  .map((event) => (
                    <TimetableEventButton key={'event_' + event.id} event={event} />
                  ))}
              </Table.Th>
            ))}
          </Table.Tr>
        </Table.Tbody>
      </Table>
    </Card>
  );
};
