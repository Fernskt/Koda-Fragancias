import type { PerfumeStatus } from '../types/perfume';

export function computeStatus(quantity: number): PerfumeStatus {
  if (quantity <= 0) return 'Sin stock';
  if (quantity === 1) return 'Última unidad';
  return 'Disponible';
}

export function describeAvailability(stockEscobar: number, stockTemperley: number): string {
  const escobar = computeStatus(stockEscobar);
  const temperley = computeStatus(stockTemperley);

  if (escobar === 'Sin stock' && temperley === 'Sin stock') return 'Sin stock';
  if (escobar === 'Sin stock') return `${temperley} en Temperley`;
  if (temperley === 'Sin stock') return `${escobar} en Escobar`;
  if (escobar === temperley) return `${escobar} en Escobar y Temperley`;
  return `${escobar} en Escobar, ${temperley} en Temperley`;
}

export function soleBranchWithStock(stockEscobar: number, stockTemperley: number): 'Escobar' | 'Temperley' | null {
  const hasEscobar = stockEscobar > 0;
  const hasTemperley = stockTemperley > 0;
  if (hasEscobar && !hasTemperley) return 'Escobar';
  if (hasTemperley && !hasEscobar) return 'Temperley';
  return null;
}

export function describeAvailabilityVariant(stockEscobar: number, stockTemperley: number): 'ok' | 'warn' | 'out' {
  const escobar = computeStatus(stockEscobar);
  const temperley = computeStatus(stockTemperley);

  if (escobar === 'Sin stock' && temperley === 'Sin stock') return 'out';
  if (escobar === 'Disponible' || temperley === 'Disponible') return 'ok';
  return 'warn';
}
