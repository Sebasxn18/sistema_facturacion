export const mockClients = [
  { id: 'C-001', dni: '12345678', name: 'Juan Perez', phone: '964954543', email: 'juan_perez@gmail.com' },
  { id: 'C-002', dni: '12345679', name: 'Maria Garcia', phone: '964954544', email: 'maria_garcia@gmail.com' },
  { id: 'C-003', dni: '12345680', name: 'Carlo Lopez', phone: '964954545', email: 'carlo_lopez@gmail.com' },
  { id: 'C-004', dni: '12345681', name: 'Ana Torres', phone: '964954546', email: 'ana_torres@gmail.com' }
];

export const mockInventory = [
  {
    id: 'P-001',
    code: '7501031311309',
    name: 'Coca Cola 500ml',
    category: 'Bebidas',
    price: 3.5,
    stock: 52,
    status: 'Disponible'
  },
  {
    id: 'P-002',
    code: '7501031311310',
    name: 'Inka Kola 1L',
    category: 'Bebidas',
    price: 4.5,
    stock: 35,
    status: 'Disponible'
  },
  {
    id: 'P-003',
    code: '7501031311311',
    name: 'Galletas Oreo 108g',
    category: 'Galletas',
    price: 4.0,
    stock: 10,
    status: 'Stock Bajo'
  },
  {
    id: 'P-004',
    code: '7501031311312',
    name: 'Leche Gloria 1L',
    category: 'Lácteos',
    price: 5.2,
    stock: 0,
    status: 'Agotado'
  }
];

export const mockSales = [
  {
    id: 'S-001',
    client: 'Juan Perez',
    total: 27.73,
    date: new Date().toISOString(),
    items: [
      { id: 'P-001', name: 'Coca Cola 500ml', sku: '7501031311309', price: 3.5, quantity: 2 }
    ]
  }
];

export const mockInvoices = [
  {
    id: 'F-001',
    client: 'Juan Perez',
    date: new Date().toISOString(),
    total: 27.73,
    status: 'Pagada',
    items: [
      { name: 'Coca Cola 500ml', sku: '7501031311309', quantity: 2, price: 3.5 }
    ]
  },
  {
    id: 'F-002',
    client: 'Maria Garcia',
    date: new Date().toISOString(),
    total: 84.5,
    status: 'Pagada',
    items: [
      { name: 'Inka Kola 1L', sku: '7501031311310', quantity: 5, price: 4.5 }
    ]
  }
];

export const mockProfile = {
  id: 'U-001',
  firstName: 'Juan',
  lastName: 'Perez',
  email: 'juan_perez@gmail.com',
  phone: '967555646',
  role: 'Administrador',
  avatar: '/src/assets/images/admin-profile.png'
};

export const mockUser = {
  id: 'U-001',
  name: 'Juan Perez',
  email: 'juan_perez@gmail.com'
};
