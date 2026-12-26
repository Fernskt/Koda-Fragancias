import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ConfirmDialog } from '../../../ui/ConfirmDialog';
import { computeStatus } from '../../../../utils/stock';
import type { Perfume, PerfumeGender, PerfumeType } from '../../../../types/perfume';
import styles from './ProductForm.module.css';

type FormData = {
  name: string;
  brand: string;
  type: PerfumeType;
  gender: PerfumeGender;
  notes: string;
  price: string;
  stockEscobar: number;
  stockTemperley: number;
  family: string;
  use: string;
  image: string;
  perfumeImg: string;
  fragranticaUrl: string;
  fragranticaName: string;
  starter: boolean;
  featured: boolean;
};

const EMPTY: FormData = {
  name: '',
  brand: '',
  type: 'Arabe',
  gender: 'Unisex',
  notes: '',
  price: '',
  stockEscobar: 0,
  stockTemperley: 0,
  family: '',
  use: '',
  image: '',
  perfumeImg: '',
  fragranticaUrl: '',
  fragranticaName: '',
  starter: false,
  featured: false,
};

function toForm(p: Perfume): FormData {
  return {
    name: p.name,
    brand: p.brand,
    type: p.type,
    gender: p.gender,
    notes: p.notes,
    price: p.price,
    stockEscobar: p.stockEscobar,
    stockTemperley: p.stockTemperley,
    family: p.family.join(', '),
    use: p.use.join(', '),
    image: p.image ?? '',
    perfumeImg: p.perfume_img ?? '',
    fragranticaUrl: p.fragranticaUrl ?? '',
    fragranticaName: p.fragranticaName ?? '',
    starter: p.starter,
    featured: p.featured,
  };
}

function fromForm(f: FormData, active: boolean = true): Omit<Perfume, 'id'> {
  const split = (s: string) =>
    s.split(',').map((v) => v.trim()).filter(Boolean);
  return {
    name: f.name.trim(),
    brand: f.brand.trim(),
    type: f.type,
    gender: f.gender,
    notes: f.notes.trim(),
    price: f.price.trim(),
    status: computeStatus(f.stockEscobar + f.stockTemperley),
    stockEscobar: f.stockEscobar,
    stockTemperley: f.stockTemperley,
    family: split(f.family),
    use: split(f.use),
    image: f.image.trim() || undefined,
    perfume_img: f.perfumeImg.trim() || undefined,
    fragranticaUrl: f.fragranticaUrl.trim() || undefined,
    fragranticaName: f.fragranticaName.trim() || undefined,
    starter: f.starter,
    featured: f.featured,
    active,
  };
}

interface ProductFormProps {
  perfume?: Perfume;
  onSave: (data: Omit<Perfume, 'id'>, id?: number) => Promise<void>;
  onClose: () => void;
}

export function ProductForm({ perfume, onSave, onClose }: ProductFormProps) {
  const initial = perfume ? toForm(perfume) : EMPTY;
  const [form, setForm] = useState<FormData>(initial);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const initialRef = useRef<FormData>(initial);

  useEffect(() => {
    const f = perfume ? toForm(perfume) : EMPTY;
    setForm(f);
    initialRef.current = f;
    setError('');
  }, [perfume]);

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const isDirty = () => JSON.stringify(form) !== JSON.stringify(initialRef.current);

  const requestClose = () => {
    if (isDirty()) {
      setConfirmDiscard(true);
      return;
    }
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.brand || !form.notes || !form.price) {
      setError('Completá los campos obligatorios.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await onSave(fromForm(form, perfume?.active), perfume?.id);
      onClose();
    } catch {
      setError('Ocurrió un error al guardar. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label={perfume ? 'Editar perfume' : 'Nuevo perfume'}>
        <div className={styles.header}>
          <span className={styles.title}>{perfume ? 'Editar perfume' : 'Nuevo perfume'}</span>
          <button className={styles.close} onClick={requestClose} aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        <form className={styles.body} onSubmit={handleSubmit} id="product-form">
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={`${styles.label} ${styles.required}`} htmlFor="pf-name">Nombre</label>
              <input id="pf-name" className={styles.input} value={form.name} onChange={(e) => set('name', e.target.value)} required />
            </div>
            <div className={styles.field}>
              <label className={`${styles.label} ${styles.required}`} htmlFor="pf-brand">Marca</label>
              <input id="pf-brand" className={styles.input} value={form.brand} onChange={(e) => set('brand', e.target.value)} required />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-type">Tipo</label>
              <select id="pf-type" className={styles.select} value={form.type} onChange={(e) => set('type', e.target.value as PerfumeType)}>
                <option>Arabe</option>
                <option>Diseñador</option>
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-gender">Género</label>
              <select id="pf-gender" className={styles.select} value={form.gender} onChange={(e) => set('gender', e.target.value as PerfumeGender)}>
                <option>Hombre</option>
                <option>Mujer</option>
                <option>Unisex</option>
                <option>Femenino</option>
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label className={`${styles.label} ${styles.required}`} htmlFor="pf-notes">Notas olfativas</label>
            <input id="pf-notes" className={styles.input} value={form.notes} onChange={(e) => set('notes', e.target.value)} required />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={`${styles.label} ${styles.required}`} htmlFor="pf-price">Precio</label>
              <input id="pf-price" className={styles.input} placeholder="$65.000" value={form.price}
                onChange={(e) => {
                  // allow only digits from user input
                  const digits = e.target.value.replace(/\D/g, '');
                  if (!digits) {
                    set('price', '');
                    return;
                  }
                  // format with dot as thousands separator and leading $
                  const withSep = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
                  set('price', `$${withSep}`);
                }} required
              />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-stock-escobar">Stock en Escobar</label>
              <input
                id="pf-stock-escobar"
                className={styles.input}
                type="number"
                min={0}
                step={1}
                inputMode="numeric"
                value={form.stockEscobar}
                onChange={(e) => set('stockEscobar', Math.max(0, Math.trunc(Number(e.target.value)) || 0))}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-stock-temperley">Stock en Temperley</label>
              <input
                id="pf-stock-temperley"
                className={styles.input}
                type="number"
                min={0}
                step={1}
                inputMode="numeric"
                value={form.stockTemperley}
                onChange={(e) => set('stockTemperley', Math.max(0, Math.trunc(Number(e.target.value)) || 0))}
              />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-family">Familia olfativa</label>
              <input id="pf-family" className={styles.input} placeholder="Fresco, Acuático, Versátil" value={form.family} onChange={(e) => set('family', e.target.value)} />
              <span className={styles.hint}>Separadas por coma</span>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-use">Uso recomendado</label>
              <input id="pf-use" className={styles.input} placeholder="Día, Oficina, Verano" value={form.use} onChange={(e) => set('use', e.target.value)} />
              <span className={styles.hint}>Separados por coma</span>
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-image">URL de imagen</label>
              <input id="pf-image" className={styles.input} type="url" placeholder="https://..." value={form.image} onChange={(e) => set('image', e.target.value)} />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-perfume-img">URL de imagen del frasco</label>
              <input id="pf-perfume-img" className={styles.input} type="url" placeholder="https://..." value={form.perfumeImg} onChange={(e) => set('perfumeImg', e.target.value)} />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-furl">Fragrantica URL</label>
              <input id="pf-furl" className={styles.input} type="url" placeholder="https://fragrantica.com/..." value={form.fragranticaUrl} onChange={(e) => set('fragranticaUrl', e.target.value)} />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pf-fname">Nombre en Fragrantica</label>
              <input id="pf-fname" className={styles.input} placeholder="Nombre exacto" value={form.fragranticaName} onChange={(e) => set('fragranticaName', e.target.value)} />
            </div>
          </div>

          <div className={styles.checkRow}>
            <input
              id="pf-starter"
              className={styles.checkbox}
              type="checkbox"
              checked={form.starter}
              onChange={(e) => set('starter', e.target.checked)}
            />
            <label className={styles.checkLabel} htmlFor="pf-starter">
              Marcar como "Para empezar" (recomendado para principiantes)
            </label>
          </div>

          <div className={styles.checkRow}>
            <input
              id="pf-featured"
              className={styles.checkbox}
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set('featured', e.target.checked)}
            />
            <label className={styles.checkLabel} htmlFor="pf-featured">
              Marcar como Destacado
            </label>
          </div>

          {error && <p className={styles.error}>{error}</p>}
        </form>

        <div className={styles.footer}>
          <button className={styles.btnCancel} type="button" onClick={requestClose}>Cancelar</button>
          <button className={styles.btnSave} type="submit" form="product-form" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDiscard}
        title="¿Descartar los cambios?"
        message="Los datos que cargaste en el formulario se van a perder."
        confirmLabel="Descartar"
        cancelLabel="Seguir editando"
        danger
        onConfirm={() => {
          setConfirmDiscard(false);
          onClose();
        }}
        onCancel={() => setConfirmDiscard(false)}
      />
    </div>
  );
}
