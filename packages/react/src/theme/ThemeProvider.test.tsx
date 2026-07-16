import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ThemeProvider } from './ThemeProvider';

describe('ThemeProvider', () => {
  it('renders children', () => {
    render(
      <ThemeProvider theme={{}}>
        <button>Click me</button>
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('sets no inline vars when theme is empty', () => {
    render(
      <ThemeProvider theme={{}} data-testid="wrapper">
        <span>content</span>
      </ThemeProvider>,
    );
    const wrapper = screen.getByTestId('wrapper');
    expect(wrapper.style.length).toBe(0);
  });

  it('derives hover/active/tint/on-color from a single primaryColor', () => {
    render(
      <ThemeProvider theme={{ primaryColor: '#ff6600' }} data-testid="wrapper">
        <span>content</span>
      </ThemeProvider>,
    );
    const wrapper = screen.getByTestId('wrapper');
    expect(wrapper.style.getPropertyValue('--kelp-color-primary')).toBe('#ff6600');
    expect(wrapper.style.getPropertyValue('--kelp-color-primary-hover')).toMatch(/^#[0-9a-f]{6}$/);
    expect(wrapper.style.getPropertyValue('--kelp-color-primary-hover')).not.toBe('#ff6600');
    expect(wrapper.style.getPropertyValue('--kelp-color-primary-active')).toMatch(/^#[0-9a-f]{6}$/);
    expect(wrapper.style.getPropertyValue('--kelp-color-primary-tint')).toMatch(/^#[0-9a-f]{6}$/);
    expect(wrapper.style.getPropertyValue('--kelp-color-on-primary')).toMatch(/^#(000000|ffffff)$/);
  });

  it('lets an explicit primaryHoverColor override the derived value', () => {
    render(
      <ThemeProvider
        theme={{ primaryColor: '#ff6600', primaryHoverColor: '#123456' }}
        data-testid="wrapper"
      >
        <span>content</span>
      </ThemeProvider>,
    );
    const wrapper = screen.getByTestId('wrapper');
    expect(wrapper.style.getPropertyValue('--kelp-color-primary-hover')).toBe('#123456');
  });

  it('passes radius and fontFamily straight through', () => {
    render(
      <ThemeProvider theme={{ radius: '2px', fontFamily: 'Comic Sans' }} data-testid="wrapper">
        <span>content</span>
      </ThemeProvider>,
    );
    const wrapper = screen.getByTestId('wrapper');
    expect(wrapper.style.getPropertyValue('--kelp-radius-control')).toBe('2px');
    expect(wrapper.style.getPropertyValue('--kelp-font-family-base')).toBe('Comic Sans');
  });
});
