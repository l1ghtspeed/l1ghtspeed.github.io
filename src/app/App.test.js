import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { photographs } from './Photography';

beforeEach(() => {
  window.ResizeObserver = class { observe() {} disconnect() {} };
  window.matchMedia = jest.fn().mockImplementation(() => ({ matches: false }));
});

test('About credits team publications and preserves link order', () => {
  render(<MemoryRouter initialEntries={['/about']}><App /></MemoryRouter>);
  expect(screen.getByText(/I'm a software engineer interested/)).toBeInTheDocument();
  expect(screen.getByText('Founding Engineer & Technical Lead')).toBeInTheDocument();
  expect(screen.getByText(/petabytes of data daily/)).toHaveTextContent('Protobuf-based structured logging');
  expect(screen.queryByText('Read more')).not.toBeInTheDocument();
  expect(screen.getByText('2021–2022')).toBeInTheDocument();
  const work = screen.getByRole('heading', { name: 'Work from the team' }).parentElement;
  const links = within(work).getAllByRole('link');
  expect(links.map(link => link.href)).toEqual([
    'https://www.netic.ai/blog/replacing-node-agent-graph-with-open-source-llm',
  ]);
  expect(within(work).queryByText('Ajay Arora')).not.toBeInTheDocument();
  expect(within(work).queryByText('Netic Engineering')).not.toBeInTheDocument();
});

test('Writing and About navigation remain separate', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  expect(screen.queryByText('Work from the team')).not.toBeInTheDocument();
  userEvent.click(screen.getByRole('link', { name: 'About' }));
  expect(screen.getByRole('heading', { name: 'Netic' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  userEvent.click(screen.getByRole('link', { name: 'Writing' }));
  expect(screen.getByRole('link', { name: 'On Doing Productive Work with AI' })).toBeInTheDocument();
});

test('Interests link to poker, Instagram, and the Photography page', () => {
  render(<MemoryRouter initialEntries={['/about']}><App /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'play online against my agent' })).toHaveAttribute('href', 'https://github.com/l1ghtspeed');
  expect(screen.getByRole('link', { name: 'DM me' })).toHaveAttribute('href', 'https://www.instagram.com/zi_gaoo/');
  userEvent.click(screen.getByRole('link', { name: 'photography' }));
  expect(screen.getByRole('region', { name: 'Photography gallery' })).toBeInTheDocument();
  expect(screen.getAllByRole('img')).toHaveLength(photographs.length);
  expect(screen.getByText('f/2.8 · 1/3200s · ISO 50')).toBeInTheDocument();
  expect(screen.getByText('iPhone 15 Pro · 6.765mm')).toBeInTheDocument();
  const missingMetadata = screen.getByAltText('A person walking through a lantern-lit Osaka alley at night').closest('figure');
  expect(within(missingMetadata).getByLabelText('estimated camera settings')).toBeInTheDocument();
  expect(missingMetadata).toHaveTextContent('f/1.4 · 1/125s · ISO 1600');
  userEvent.click(screen.getByRole('link', { name: 'About' }));
});

test('The single writing entry opens the essay with references and one conceptual diagram', () => {
  window.scrollTo = jest.fn();
  render(<MemoryRouter><App /></MemoryRouter>);
  const readingTime = screen.getByText(/\d+ min read/).textContent;
  userEvent.click(screen.getByRole('link', { name: 'On Doing Productive Work with AI' }));
  expect(screen.getByText(readingTime)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'On Doing Productive Work with AI' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Writing Code Is Cheap Now' })).toHaveAttribute('href', 'https://simonwillison.net/guides/agentic-engineering-patterns/code-is-cheap/');
  expect(screen.getAllByRole('figure')).toHaveLength(1);
  expect(screen.getByRole('table')).toBeInTheDocument();
  userEvent.click(screen.getByRole('link', { name: 'All writing' }));
  expect(screen.getByRole('link', { name: 'On Doing Productive Work with AI' })).toBeInTheDocument();
});
