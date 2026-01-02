import React from 'react';
import {
  Box,
  BoxProps,
  createVarsResolver,
  factory,
  Factory,
  StylesApiProps,
  useProps,
  useStyles,
} from '@mantine/core';
import { TimetableProvider } from './Timetable.Provider';
import { TimetableRoot } from './Timetable.Root';
import { InternalTimetableProps, TimetableEvent } from './Timetable.types';
import classes from './Timetable.module.css';

export type TimetableStylesNames = 'root';
export type TimetableCssVariables = {
  root: '--test-component-color';
};

export interface TimetableProps extends BoxProps, StylesApiProps<TimetableFactory> {
  loading?: boolean;
  weekdayFormat?: 'min' | 'short' | 'full';
  scaleHourHeight?: number;
  valueFormatHourLabels?: string;
  events: TimetableEvent[];
  withHourLabels?: boolean;
  withDateLabels?: boolean;
  hoursRange?: { from: number; to: number };
  daysRange?: { from: number; to: number };
  onEventClick?: (data: {
    mouseEvent: React.MouseEvent<HTMLElement, MouseEvent>;
    event: TimetableEvent;
    collisionInfo: ReturnType<InternalTimetableProps['getCollisionPos']>;
  }) => void;
  onCellClick?: (data: {
    mouseEvent: React.MouseEvent<HTMLElement, MouseEvent>;
    weekday: number;
    hour: number;
  }) => void;
}

export type TimetableFactory = Factory<{
  props: TimetableProps;
  ref: HTMLDivElement;
  stylesNames: TimetableStylesNames;
  vars: TimetableCssVariables;
}>;

const defaultProps: Partial<TimetableProps> = {
  loading: false,
  weekdayFormat: 'short',
  scaleHourHeight: 0.5,
  valueFormatHourLabels: 'HH:mm',
  withHourLabels: false,
  withDateLabels: false,
  hoursRange: { from: 0, to: 24 },
  daysRange: { from: 0, to: 7 },
};

const varsResolver = createVarsResolver<TimetableFactory>((theme, {}) => undefined);

export const Timetable = factory<TimetableFactory>((_props, ref) => {
  const props = useProps('Timetable', defaultProps, _props);
  const { classNames, className, style, styles, unstyled, vars, ...others } = props;

  const getStyles = useStyles<TimetableFactory>({
    name: 'Timetable',
    classes,
    props,
    className,
    style,
    classNames,
    styles,
    unstyled,
    vars,
    varsResolver,
  });

  return (
    <TimetableProvider {...others}>
      <Box {...getStyles('root')}>
        <TimetableRoot />
      </Box>
    </TimetableProvider>
  );
});

Timetable.displayName = 'Timetable';
Timetable.classes = classes;
