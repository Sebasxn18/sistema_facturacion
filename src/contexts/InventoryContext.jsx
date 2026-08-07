import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { mockInventory } from '../services/mockData.js';

const InventoryContext = createContext(null);
const INVENTORY_STORAGE_KEY = 'factuSys_inventory';

function getLocalInventory() {
  try {
    const stored = window.localStorage.getItem(INVENTORY_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function saveLocalInventory(items) {
  try {
    window.localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

export function InventoryProvider({ children }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const localItems = getLocalInventory();
    setItems(localItems ?? mockInventory);
  }, []);

  const addItem = useCallback(async (item) => {
    const itemWithId = {
      id: item.id || `P-${Date.now()}`,
      ...item
    };

    setItems((currentItems) => {
      const nextItems = [itemWithId, ...currentItems];
      saveLocalInventory(nextItems);
      return nextItems;
    });

    return itemWithId;
  }, []);

  const deleteItem = useCallback(async (code) => {
    setItems((currentItems) => {
      const nextItems = currentItems.filter((item) => item.code !== code);
      saveLocalInventory(nextItems);
      return nextItems;
    });
  }, []);

  const value = useMemo(
    () => ({
      items,
      addItem,
      deleteItem
    }),
    [items, addItem, deleteItem]
  );

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory debe usarse dentro de InventoryProvider');
  }
  return context;
}
