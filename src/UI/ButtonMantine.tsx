import { Button } from '@mantine/core';
import {type ReactNode } from 'react';

type ButtonMantineProps = {
  children: ReactNode;
  onClick: () => void;
}

export default function ButtonMantine ({children, onClick}:ButtonMantineProps) {
  return <Button variant="filled" size="sm" onClick = {onClick}>{children}</Button>;
}