import { useState } from 'react';
import { useProducts } from './hooks/useProducts';
import { SearchBar } from './components/SearchBar';
import { ProductList } from './components/ProductList';
import { ProductForm } from './components/ProductForm';

export default function App() {
  const { products, loading, error, crear, agregarStock } = useProducts();
  const [busqueda, setBusqueda] = useState('');

  const filtrados = products.filter((p) =>
    p.name.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 20, textAlign: 'left' }}>
      <h1>Productos</h1>
      <ProductForm products={products} onCreate={crear} onAddStock={agregarStock} />
      <SearchBar value={busqueda} onChange={setBusqueda} />
      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && <ProductList products={filtrados} />}
    </div>
  );
}
