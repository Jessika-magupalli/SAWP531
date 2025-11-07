import axios from 'axios'
const SERVER = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000'
const client = axios.create({ baseURL: SERVER })

export function setToken(t) {
  if (t) client.defaults.headers.common['Authorization'] = 'Bearer ' + t
  else delete client.defaults.headers.common['Authorization']
}

export async function register(username, password){ const r = await client.post('/api/auth/register', { username, password }); return r.data; }
export async function login(username, password){ const r = await client.post('/api/auth/login', { username, password }); return r.data; }
export async function fetchProducts(){ const r = await client.get('/api/products'); return r.data; }
export async function fetchCart(){ const r = await client.get('/api/cart'); return r.data; }
export async function addToCart(productId, qty=1){ const r = await client.post('/api/cart', { productId, qty }); return r.data; }
export async function clearCart(){ const r = await client.delete('/api/cart'); return r.data; }
export async function addProduct(payload){ const r = await client.post('/api/products', payload); return r.data; }
