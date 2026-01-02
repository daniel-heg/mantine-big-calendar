import React from 'react';
import { Table } from '@mantine/core';
import { TimetableBody } from './Timetable.Body';
import { useTimetableContext } from './Timetable.context';
import { DateLabelRow } from './Timetable.DateLabelRow';
import { HourLabelColumn } from './Timetable.HourLabelColumn';

export const TimetableRoot = () => {
  const { hourLabelHeight, withHourLabels, withDateLabels } = useTimetableContext();

  return (
    <Table withRowBorders={false} stickyHeader>
      {withDateLabels && (
        <Table.Thead>
          <Table.Tr>
            {withHourLabels && <Table.Td />}
            <Table.Td>
              <DateLabelRow />
            </Table.Td>
          </Table.Tr>
        </Table.Thead>
      )}
      <Table.Tbody>
        <Table.Tr>
          {withHourLabels && (
            <Table.Td p={0} pr="xs" ta="right" w={hourLabelHeight * 5}>
              <HourLabelColumn />
            </Table.Td>
          )}
          <Table.Td p={0}>
            <TimetableBody />
          </Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
};
