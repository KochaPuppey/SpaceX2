import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import '@testing-library/jest-dom';
import ListCard from './ListCard.tsx';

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

const mockApiResponse = [
  {
    flight_number: 1,
    mission_name: 'FalconSat',
    rocket: { rocket_name: 'Falcon 1' },
    links: { mission_patch_small: 'https://example.com/patch1.png' },
    details: 'Engine failure',
  },
  {
    flight_number: 2,
    mission_name: 'DemoSat',
    rocket: { rocket_name: 'Falcon 9' },
    links: { mission_patch_small: 'https://example.com/patch2.png' },
    details: '',
  },
];

const renderList = () =>
  render(
    <MantineProvider>
      <ListCard />
    </MantineProvider>
  );

describe('ListCard', () => {
  beforeEach(() => {
    // мокаем fetch перед каждым тестом
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockApiResponse),
      })
    ) as unknown as typeof fetch;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('сначала показывает "Загрузка"', () => {
    renderList();
    expect(screen.getByText(/загрузка/i)).toBeInTheDocument();
  });

  it('делает запрос к SpaceX API при монтировании', () => {
    renderList();
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(globalThis.fetch).toHaveBeenCalledWith(
      'https://api.spacexdata.com/v3/launches?launch_year=2020',
      expect.any(Object)
    );
  });

  it('после загрузки данных рендерит карточки', async () => {
    renderList();

    expect(await screen.findByText('FalconSat')).toBeInTheDocument();
    expect(screen.getByText('DemoSat')).toBeInTheDocument();
  });

  it('после загрузки скрывает "Загрузка"', async () => {
    renderList();

    await waitFor(() => {
      expect(screen.queryByText(/загрузка/i)).not.toBeInTheDocument();
    });
  });
});