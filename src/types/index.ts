// Types are now defined in StoreContext.tsx
export type { Product, Order, Feature, StoreSettings } from '../context/StoreContext';

export interface Wilaya {
  id: number;
  name: string;
  communes: string[];
}
