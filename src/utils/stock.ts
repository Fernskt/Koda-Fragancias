import type { PerfumeStatus } from '../types/perfume';

export function computeStatus(quantity: number): PerfumeStatus {
  if (quantity <= 0) return 'Sin stock';
  if (quantity === 1) return 'Última unidad';
  return 'Disponible';
}
