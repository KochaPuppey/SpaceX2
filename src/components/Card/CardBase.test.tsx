import { describe, it, expect, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MantineProvider } from '@mantine/core';
import '@testing-library/jest-dom';
import CardBase from './CardBase.tsx';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

const mockList = [
  {
    id: '1',
    flight_number: 1,
    mission_name: 'FalconSat',
    rocket: { rocket_name: 'Falcon 1' },
    links: { mission_patch_small: 'https://example.com/patch1.png' },
    details: '',
  },
  {
    id: '2',
    flight_number: 2,
    mission_name: 'DemoSat',
    rocket: { rocket_name: 'Falcon 9' },
    links: { mission_patch_small: 'https://example.com/patch2.png' },
    details: '',
  },
];

const renderCards = () =>
  render(
    <MantineProvider>
      <CardBase list={mockList} />
    </MantineProvider>
  );

describe('CardBase', () => {
  it('рендерит все карточки из списка', () => {
    renderCards();
    expect(screen.getByText('FalconSat')).toBeInTheDocument();
    expect(screen.getByText('DemoSat')).toBeInTheDocument();
  });

  it('открывает модалку по клику на "Показать больше"', async () => {
    const user = userEvent.setup();
    renderCards();

    await user.click(
      screen.getAllByRole('button', { name: /показать больше/i })[0]
    );

    expect(document.querySelector('[class*="_modal_"]')).toBeTruthy();
  });

  it('закрывает модалку по клику на крестик', async () => {
    const user = userEvent.setup();
    renderCards();

    await user.click(
      screen.getAllByRole('button', { name: /показать больше/i })[0]
    );
    await user.click(screen.getByRole('button', { name: /x/i }));

    expect(document.querySelector('[class*="_modal_"]')).toBeFalsy();
  });
});