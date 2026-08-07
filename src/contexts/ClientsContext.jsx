import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as clientService from '../services/clientService.js';

const ClientsContext = createContext(null);

export function ClientsProvider({ children }) {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchClients = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await clientService.getClients();
      setClients(data);
    } catch (fetchError) {
      setError(fetchError);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  const addClient = useCallback(async (client) => {
    setLoading(true);

    try {
      const createdClient = await clientService.createClient(client);
      const clientWithId = createdClient.id
        ? createdClient
        : { ...createdClient, id: client.id || `C-${Date.now()}` };

      setClients((prevClients) => [clientWithId, ...prevClients]);
      return clientWithId;
    } catch (createError) {
      setError(createError);
      throw createError;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateClient = useCallback(async (client) => {
    setLoading(true);

    try {
      const updatedClient = await clientService.updateClient(client);
      setClients((prevClients) =>
        prevClients.map((item) => (item.id === updatedClient.id ? updatedClient : item))
      );
      return updatedClient;
    } catch (updateError) {
      setError(updateError);
      throw updateError;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteClient = useCallback(async (clientId) => {
    setLoading(true);

    try {
      await clientService.deleteClient(clientId);
      setClients((prevClients) => prevClients.filter((item) => item.id !== clientId));
    } catch (deleteError) {
      setError(deleteError);
      throw deleteError;
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      clients,
      loading,
      error,
      fetchClients,
      addClient,
      updateClient,
      deleteClient
    }),
    [clients, loading, error, fetchClients, addClient, updateClient, deleteClient]
  );

  return <ClientsContext.Provider value={value}>{children}</ClientsContext.Provider>;
}

export function useClients() {
  const context = useContext(ClientsContext);
  if (!context) {
    throw new Error('useClients debe usarse dentro de ClientsProvider');
  }
  return context;
}
