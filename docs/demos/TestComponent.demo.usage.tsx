import React from 'react';
import { TestComponent } from 'mantine-timetable';
import { MantineDemo } from '@mantinex/demo';

const code = `
import { TestComponent } from 'mantine-timetable';

function Demo() {
  return <TestComponent label="Test component usage demo" />;
}
`;

function Demo() {
  return <TestComponent label="Test component usage demo" />;
}

export const usage: MantineDemo = {
  type: 'code',
  component: Demo,
  code,
  centered: true,
};
