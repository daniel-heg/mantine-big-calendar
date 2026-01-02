import dayjs from 'dayjs';
import React from 'react';
import { Grid, Group, Text } from '@mantine/core';
import { useTimetableContext } from './Timetable.context';

export const DateLabelRow = () => {
  const { weekdayFormat, weekdays } = useTimetableContext();

  const weekdayLabels =
    weekdayFormat === 'min'
      ? dayjs.weekdaysMin(true)
      : weekdayFormat === 'short'
        ? dayjs.weekdaysShort(true)
        : dayjs.weekdays(true);

  return (
    <Grid columns={weekdays.length}>
      {weekdays.map((weekday) => (
        <Grid.Col key={`${weekday}_header`} span={1}>
          <Group justify="center" p={0}>
            <Text fw="bold">{weekdayLabels[weekday]}</Text>
          </Group>
        </Grid.Col>
      ))}
    </Grid>
  );
};
