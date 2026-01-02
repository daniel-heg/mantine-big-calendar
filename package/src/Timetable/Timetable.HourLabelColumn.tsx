import dayjs from 'dayjs';
import React from 'react';
import { Box, Text } from '@mantine/core';
import { useTimetableContext } from './Timetable.context';

export const HourLabelColumn = () => {
  const { hours, scaleHourHeight, hourLabelHeight, valueFormatHourLabels } = useTimetableContext();

  const lastExtra = hours.at(-1) + 1;

  const dt = dayjs().startOf('d');

  return (
    <Box h={hours.length * 60 * scaleHourHeight} mt={-hourLabelHeight} pos="relative">
      {hours.map((hour, index) => (
        <Box key={`hour_label_${hour}`} pos="absolute" w="100%" top={index * 60 * scaleHourHeight}>
          <Text h={hourLabelHeight} size={`${hourLabelHeight}px`}>
            {dt.clone().hour(hour).format(valueFormatHourLabels)}
          </Text>
        </Box>
      ))}

      <Box pos="absolute" w="100%" top={hours.length * 60 * scaleHourHeight}>
        <Text h={hourLabelHeight} size={`${hourLabelHeight}px`}>
          {dt.clone().hour(lastExtra).format(valueFormatHourLabels)}
        </Text>
      </Box>
    </Box>
  );
};
