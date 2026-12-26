import type { Perfume } from '../types/perfume';
import type { Database } from './database.types';
import { computeStatus } from '../utils/stock';

type PerfumeRow = Database['public']['Tables']['perfumes']['Row'];

export function adaptPerfumeFromDB(row: PerfumeRow): Perfume {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    type: row.type,
    gender: row.gender,
    family: row.family,
    use: row.use_cases,          // <-- mapeo clave
    notes: row.notes,
    perfume_img: row.perfume_img ?? undefined,
    price: row.price,
    // El estado combinado se calcula siempre a partir del stock por
    // sucursal — la columna `status` de la DB queda como dato legado,
    // sin leerla, para no depender de que se mantenga sincronizada.
    status: computeStatus(row.stock_escobar + row.stock_temperley),
    stockEscobar: row.stock_escobar,
    stockTemperley: row.stock_temperley,
    image: row.image ?? undefined,
    fragranticaUrl: row.fragrantica_url ?? undefined,
    fragranticaName: row.fragrantica_name ?? undefined,
    verification: row.verification ?? undefined,
    starter: row.starter,
    featured: row.featured,
    active: row.active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function adaptPerfumeToDB(
  perfume: Omit<Perfume, 'id'>
): Database['public']['Tables']['perfumes']['Insert'] {
  return {
    name: perfume.name,
    brand: perfume.brand,
    type: perfume.type,
    gender: perfume.gender,
    family: perfume.family,
    use_cases: perfume.use,      // <-- mapeo inverso
    notes: perfume.notes,
    perfume_img: perfume.perfume_img ?? null,
    price: perfume.price,
    status: computeStatus(perfume.stockEscobar + perfume.stockTemperley),
    stock_escobar: perfume.stockEscobar,
    stock_temperley: perfume.stockTemperley,
    image: perfume.image ?? null,
    fragrantica_url: perfume.fragranticaUrl ?? null,
    fragrantica_name: perfume.fragranticaName ?? null,
    verification: perfume.verification ?? null,
    starter: perfume.starter,
    featured: perfume.featured,
    active: true,
  };
}