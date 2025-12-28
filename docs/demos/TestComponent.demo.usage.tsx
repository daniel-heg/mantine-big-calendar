import React from 'react';
import { TestComponent } from 'mantine-week-calendar';
import { MantineDemo } from '@mantinex/demo';

const code = `
import { TestComponent } from 'mantine-week-calendar';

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
