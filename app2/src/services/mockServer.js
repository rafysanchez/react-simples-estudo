import productsData from '../mocks/products.json';
import ordersData from '../mocks/orders.json';
import customersData from '../mocks/customers.json';

const ONE_DAY = 24 * 60 * 60 * 1000;

const store = {
  products: productsData.map((product) => ({ ...product })),
  orders: ordersData.map((order) => ({ ...order, items: order.items.map((item) => ({ ...item })) })),
  customers: customersData.map((customer) => ({ ...customer })),
};

const payments = new Map();

function delay(ms = 200) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateId(prefix = '') {
  return `${prefix}${Math.random().toString(36).slice(2, 10)}`;
}

function toISODate(date = new Date()) {
  return new Date(date).toISOString();
}

function normalizeString(value = '') {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function findProductById(id) {
  return store.products.find((product) => product.id === id);
}

function findCustomerById(id) {
  return store.customers.find((customer) => customer.id === id);
}

function ensureCustomer(customer) {
  const existing = store.customers.find((item) => item.email === customer.email);
  if (existing) {
    return existing;
  }
  const id = generateId('c');
  const newCustomer = {
    id,
    name: customer.name,
    email: customer.email,
    orders: 0,
    ltv: 0,
    lastOrderId: null,
  };
  store.customers.push(newCustomer);
  return newCustomer;
}

function computeDashboard() {
  const now = new Date();
  const startRange = new Date(now.getTime() - 29 * ONE_DAY);

  const ordersLast30 = store.orders.filter((order) => new Date(order.createdAt) >= startRange);

  const totalSales = ordersLast30.reduce((sum, order) => sum + order.total, 0);
  const ordersToday = store.orders.filter((order) => {
    const orderDate = new Date(order.createdAt);
    return orderDate.toDateString() === now.toDateString();
  });
  const pendingOrders = store.orders.filter((order) => order.status === 'created' || order.status === 'pending');
  const ticketMedio = ordersLast30.length ? totalSales / ordersLast30.length : 0;

  const visitsMock = ordersLast30.length * 8 + 120; // mock conversion base
  const conversion = visitsMock ? (ordersLast30.length / visitsMock) * 100 : 0;

  const salesByDay = [];
  for (let i = 29; i >= 0; i -= 1) {
    const day = new Date(now.getTime() - i * ONE_DAY);
    const iso = day.toISOString().slice(0, 10);
    const value = store.orders
      .filter((order) => order.createdAt.slice(0, 10) === iso)
      .reduce((sum, order) => sum + order.total, 0);
    salesByDay.push({ date: iso, value: Number(value.toFixed(2)) });
  }

  const paymentShare = store.orders.reduce((acc, order) => {
    const method = order.payment?.method || 'desconhecido';
    acc[method] = (acc[method] || 0) + order.total;
    return acc;
  }, {});

  const topProducts = store.products
    .map((product) => {
      const soldQty = store.orders.reduce((sum, order) => {
        const item = order.items.find((orderItem) => orderItem.productId === product.id);
        return sum + (item ? item.qty : 0);
      }, 0);
      return {
        id: product.id,
        name: product.name,
        soldQty,
        revenue: Number((soldQty * product.price).toFixed(2)),
      };
    })
    .filter((item) => item.soldQty > 0)
    .sort((a, b) => b.soldQty - a.soldQty)
    .slice(0, 5);

  const recentOrders = [...store.orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const recentCustomers = [...store.customers]
    .sort((a, b) => (a.lastOrderId && b.lastOrderId
      ? new Date(store.orders.find((order) => order.id === b.lastOrderId)?.createdAt || 0) -
        new Date(store.orders.find((order) => order.id === a.lastOrderId)?.createdAt || 0)
      : 0))
    .slice(0, 5);

  return {
    metrics: {
      vendasDoDia: Number(ordersToday.reduce((sum, order) => sum + order.total, 0).toFixed(2)),
      ticketMedio: Number(ticketMedio.toFixed(2)),
      pedidosPendentes: pendingOrders.length,
      conversao: Number(conversion.toFixed(2)),
    },
    charts: {
      vendasPorDia: salesByDay,
      meiosPagamento: Object.entries(paymentShare).map(([method, value]) => ({ method, value: Number(value.toFixed(2)) })),
      topProdutos: topProducts,
    },
    tables: {
      pedidosRecentes: recentOrders,
      clientesRecentes: recentCustomers,
    },
  };
}

function decorateOrder(order) {
  const customer = findCustomerById(order.customerId);
  return {
    ...order,
    customerName: customer?.name || order.customerId,
    items: order.items.map((item) => ({
      ...item,
      productName: findProductById(item.productId)?.name || item.productId,
    })),
  };
}

async function handleProducts(path, config, url) {
  const { method } = config;
  if (method === 'GET') {
    const { pathname } = url;
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length === 3 && segments[1] === 'slug') {
      const slug = segments[2];
      const product = store.products.find((item) => item.slug === slug);
      if (!product) throw new Error('Produto não encontrado');
      return { ...product };
    }

    if (segments.length === 2) {
      const id = segments[1];
      const product = store.products.find((item) => item.id === id);
      if (!product) throw new Error('Produto não encontrado');
      return { ...product };
    }

    const search = normalizeString(url.searchParams.get('q') || '');
    const category = url.searchParams.get('category');
    const diet = url.searchParams.get('diet');
    const tags = url.searchParams.getAll('tags');

    const filtered = store.products.filter((product) => {
      const matchesSearch = search
        ? normalizeString(product.name).includes(search) || normalizeString(product.description).includes(search)
        : true;
      const matchesCategory = category ? product.category === category : true;
      const matchesDiet = diet ? product.diet === diet : true;
      const matchesTags = tags.length
        ? tags.every((tag) => product.tags.includes(tag))
        : true;
      return matchesSearch && matchesCategory && matchesDiet && matchesTags;
    });

    return {
      items: filtered,
      total: filtered.length,
      filters: {
        categories: [...new Set(store.products.map((product) => product.category))],
        diets: [...new Set(store.products.map((product) => product.diet))],
        tags: [...new Set(store.products.flatMap((product) => product.tags))],
      },
    };
  }

  const body = config.body ? JSON.parse(config.body) : {};

  if (method === 'POST') {
    const id = generateId('p');
    const slug = body.slug || body.name.toLowerCase().replace(/\s+/g, '-');
    const newProduct = {
      id,
      slug,
      name: body.name,
      price: Number(body.price),
      category: body.category,
      tags: body.tags || [],
      diet: body.diet || '',
      stock: Number(body.stock || 0),
      image: body.image || 'https://placehold.co/600x400?text=Novo+Produto',
      description: body.description || '',
    };
    store.products.push(newProduct);
    return { ...newProduct };
  }

  if (method === 'PUT' || method === 'PATCH') {
    const id = url.pathname.split('/').filter(Boolean)[1];
    const product = store.products.find((item) => item.id === id);
    if (!product) throw new Error('Produto não encontrado');
    Object.assign(product, body);
    return { ...product };
  }

  if (method === 'DELETE') {
    const id = url.pathname.split('/').filter(Boolean)[1];
    const index = store.products.findIndex((item) => item.id === id);
    if (index === -1) throw new Error('Produto não encontrado');
    const [removed] = store.products.splice(index, 1);
    return { ...removed };
  }

  throw new Error('Método não suportado em /products');
}

async function handleOrders(path, config, url) {
  const { method } = config;
  if (method === 'GET') {
    const segments = url.pathname.split('/').filter(Boolean);
    if (segments.length === 2) {
      const id = segments[1];
      const order = store.orders.find((item) => item.id === id);
      if (!order) throw new Error('Pedido não encontrado');
      return decorateOrder(order);
    }
    const sorted = [...store.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return {
      items: sorted.map((order) => decorateOrder(order)),
      total: sorted.length,
    };
  }

  const body = config.body ? JSON.parse(config.body) : {};

  if (method === 'POST') {
    const id = generateId('o');
    const customer = ensureCustomer(body.customer);
    const orderItems = body.items.map((item) => ({ ...item }));
    const total = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const order = {
      id,
      customerId: customer.id,
      items: orderItems,
      status: body.status || 'created',
      payment: { ...body.payment },
      total: Number(total.toFixed(2)),
      createdAt: toISODate(),
      shippingAddress: body.shippingAddress,
    };
    store.orders.push(order);

    customer.orders += 1;
    customer.ltv = Number((customer.ltv + order.total).toFixed(2));
    customer.lastOrderId = order.id;

    return decorateOrder(order);
  }

  if (method === 'PATCH') {
    const id = url.pathname.split('/').filter(Boolean)[1];
    const order = store.orders.find((item) => item.id === id);
    if (!order) throw new Error('Pedido não encontrado');
    Object.assign(order, body);
    return decorateOrder(order);
  }

  throw new Error('Método não suportado em /orders');
}

async function handleCustomers(path, config, url) {
  const { method } = config;
  if (method === 'GET') {
    const segments = url.pathname.split('/').filter(Boolean);
    if (segments.length === 2) {
      const id = segments[1];
      const customer = findCustomerById(id);
      if (!customer) throw new Error('Cliente não encontrado');
      return { ...customer };
    }
    return {
      items: [...store.customers],
      total: store.customers.length,
    };
  }

  throw new Error('Método não suportado em /customers');
}

function buildPixPayload(paymentId) {
  const qrCode = `00020126360014BR.GOV.BCB.PIX0114+5521999999995204000053039865802BR5925Nutrição Balanceada6009SAO PAULO62070503***6304ABCD`;
  const qrCodeBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==';
  return { qr_code: qrCode, qr_code_base64: qrCodeBase64, paymentId };
}

async function handlePayments(path, config, url) {
  const { method } = config;
  const segments = url.pathname.split('/').filter(Boolean);

  if (method === 'POST' && segments.length === 2 && segments[1] === 'card') {
    const body = config.body ? JSON.parse(config.body) : {};
    const paymentId = generateId('pay_card_');
    const payment = {
      id: paymentId,
      method: 'card',
      status: 'pending',
      amount: body.amount,
      orderId: body.orderId,
      createdAt: Date.now(),
      pollCount: 0,
    };
    payments.set(paymentId, payment);
    return { paymentId, status: payment.status };
  }

  if (method === 'POST' && segments.length === 2 && segments[1] === 'pix') {
    const body = config.body ? JSON.parse(config.body) : {};
    const paymentId = generateId('pay_pix_');
    const payment = {
      id: paymentId,
      method: 'pix',
      status: 'pending',
      amount: body.amount,
      orderId: body.orderId,
      createdAt: Date.now(),
      pollCount: 0,
    };
    payments.set(paymentId, payment);
    return { ...buildPixPayload(paymentId), status: payment.status };
  }

  if (method === 'GET' && segments.length === 2) {
    const paymentId = segments[1];
    const payment = payments.get(paymentId);
    if (!payment) throw new Error('Pagamento não encontrado');

    payment.pollCount += 1;
    if (payment.status === 'pending') {
      if (payment.method === 'pix') {
        if (payment.pollCount >= 2) {
          payment.status = 'approved';
        }
      } else {
        payment.status = 'approved';
      }
    }

    return { paymentId: payment.id, status: payment.status, method: payment.method };
  }

  throw new Error('Rota de pagamento não suportada');
}

async function handleCheckout(path, config) {
  const body = config.body ? JSON.parse(config.body) : {};
  const customer = ensureCustomer(body.customer);
  const orderItems = body.items.map((item) => ({
    productId: item.productId,
    price: item.price,
    qty: item.qty,
  }));
  const total = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const order = {
    id: generateId('o'),
    customerId: customer.id,
    items: orderItems,
    status: 'pending',
    payment: { method: body.payment.method, status: 'pending' },
    total: Number(total.toFixed(2)),
    createdAt: toISODate(),
    shippingAddress: body.shippingAddress,
  };

  store.orders.push(order);
  customer.orders += 1;
  customer.ltv = Number((customer.ltv + order.total).toFixed(2));
  customer.lastOrderId = order.id;

  return { orderId: order.id, total: order.total };
}

export async function handleMockRequest(path, config = {}) {
  await delay();
  const url = new URL(path, 'http://localhost');
  const { pathname } = url;

  if (pathname.startsWith('/products')) {
    return handleProducts(path, config, url);
  }
  if (pathname.startsWith('/orders')) {
    return handleOrders(path, config, url);
  }
  if (pathname.startsWith('/customers')) {
    return handleCustomers(path, config, url);
  }
  if (pathname.startsWith('/payments')) {
    return handlePayments(path, config, url);
  }
  if (pathname.startsWith('/checkout')) {
    return handleCheckout(path, config);
  }
  if (pathname.startsWith('/dashboard')) {
    return computeDashboard();
  }

  if (pathname === '/health') {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }

  throw new Error(`Rota mock não encontrada: ${pathname}`);
}
