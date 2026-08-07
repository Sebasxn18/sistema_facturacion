import { mockClients } from './mockData.js';

const CLIENT_STORAGE_KEY = 'factuSys_clients';

function getMockResponse(data) {
  return new Promise((resolve) => setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), 300));
}

function getLocalClients() {
  try {
    const stored = window.localStorage.getItem(CLIENT_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function saveLocalClients(clients) {
  try {
    window.localStorage.setItem(CLIENT_STORAGE_KEY, JSON.stringify(clients));
  } catch {
    // ignore storage errors
  }
}

function buildClient(client) {
  return {
    ...client,
    id: client.id || `C-${Date.now()}`
  };
}

export async function getClients() {
  try {
    const response = await api.get(API_ROUTES.clients);
    return response.data;
  } catch {
    const localClients = getLocalClients();
    return getMockResponse(localClients ?? mockClients);
  }
}

export async function createClient(client) {
  const clientWithId = buildClient(client);

  try {
    const response = await api.post(API_ROUTES.clients, clientWithId);
    const createdClient = response.data ?? clientWithId;
    const finalClient = createdClient.id ? createdClient : buildClient(createdClient);
    const currentClients = getLocalClients() ?? mockClients;
    saveLocalClients([finalClient, ...currentClients]);
    return finalClient;
  } catch {
    const clients = getLocalClients() ?? mockClients;
    const nextClients = [clientWithId, ...clients];
    saveLocalClients(nextClients);
    return getMockResponse(clientWithId);
  }
}

export async function updateClient(client) {
  const updatedClient = { ...client };

  try {
    const response = await api.put(`${API_ROUTES.clients}/${client.id}`, updatedClient);
    const finalClient = response.data ?? updatedClient;
    const currentClients = getLocalClients() ?? mockClients;
    saveLocalClients(currentClients.map((item) => (item.id === finalClient.id ? finalClient : item)));
    return finalClient;
  } catch {
    const currentClients = getLocalClients() ?? mockClients;
    const nextClients = currentClients.map((item) => (item.id === updatedClient.id ? updatedClient : item));
    saveLocalClients(nextClients);
    return getMockResponse(updatedClient);
  }
}

export async function deleteClient(clientId) {
  try {
    const response = await api.delete(`${API_ROUTES.clients}/${clientId}`);
    const result = response.data;
    const currentClients = getLocalClients() ?? mockClients;
    saveLocalClients(currentClients.filter((item) => item.id !== clientId));
    return result;
  } catch {
    const currentClients = getLocalClients() ?? mockClients;
    const nextClients = currentClients.filter((item) => item.id !== clientId);
    saveLocalClients(nextClients);
    return getMockResponse({ id: clientId });
  }
}
