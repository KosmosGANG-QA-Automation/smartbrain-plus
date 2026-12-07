import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import catalog from '../data/catalog.json';
const Ctx = createContext();
export const useCart = () => useContext(Ctx);
export function CartProvider({ children }) {
  const [ids, setIds] = useState(() => { try { return JSON.parse(localStorage.getItem('cart') || '[]').filter(id => catalog.products.some(p => p.id === id)); } catch { return []; } });
  useEffect(() => { try { localStorage.setItem('cart', JSON.stringify(ids)); } catch {} }, [ids]);
  const value = useMemo(() => {
    const items = ids.map(id => catalog.products.find(p => p.id === id));
    return { ids, items, count: ids.length, total: items.reduce((s, p) => s + p.priceRub, 0),
      has: id => ids.includes(id), add: id => setIds(a => a.includes(id) ? a : [...a, id]),
      remove: id => setIds(a => a.filter(x => x !== id)), clear: () => setIds([]) };
  }, [ids]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
