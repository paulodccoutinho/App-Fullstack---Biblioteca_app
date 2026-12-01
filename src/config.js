// URL da API. Defina EXPO_PUBLIC_API_URL no arquivo .env (veja o README).
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export const STATUS = {
  quero_ler: { label: 'Quero ler', color: '#B45309', bg: '#FEF3C7' },
  lendo: { label: 'Lendo', color: '#1D4ED8', bg: '#DBEAFE' },
  lido: { label: 'Lido', color: '#047857', bg: '#D1FAE5' },
};

export const COLORS = {
  ink: '#1B2A3A',
  muted: '#64748B',
  bg: '#F4F6F8',
  card: '#FFFFFF',
  line: '#E2E8F0',
  primary: '#0F5C5C',
  danger: '#B91C1C',
  star: '#E0A100',
};
