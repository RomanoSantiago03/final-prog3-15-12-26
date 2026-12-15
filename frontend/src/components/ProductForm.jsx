import { useState } from 'react';

const PRECIO_OK = /^\d+(\.\d{1,2})?$/; // positivo, hasta 2 decimales, sin letras
const ENTERO_OK = /^\d+$/;             // entero >= 0, sin letras ni signos

// Bloquea teclas que un input number deja pasar: e, E, -, +
const bloquearTeclas = (e) => {
  if (['e', 'E', '-', '+'].includes(e.key)) e.preventDefault();
};

export function ProductForm({ products, onCreate, onAddStock }) {
  const [modo, setModo] = useState('nuevo'); // 'nuevo' | 'stock'
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [productId, setProductId] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [error, setError] = useState(null);

  const limpiar = () => {
    setName(''); setPrice(''); setStock(''); setProductId(''); setCantidad(''); setError(null);
  };

  const crearProducto = async () => {
    const nombre = name.trim();
    if (!nombre) return setError('El nombre es obligatorio');
    if (!PRECIO_OK.test(price)) return setError('El precio debe ser un número positivo (máx. 2 decimales)');
    if (!ENTERO_OK.test(stock)) return setError('El stock debe ser un número entero mayor o igual a 0');

    const existe = products.some((p) => p.name.toLowerCase() === nombre.toLowerCase());
    if (existe) {
      alert(`El producto "${nombre}" ya existe. Usá "Agregar stock" para sumarle unidades.`);
      return;
    }
    await onCreate({ name: nombre, price: parseFloat(price), stock: parseInt(stock, 10) });
    limpiar();
  };

  const sumarStock = async () => {
    if (!productId) return setError('Seleccioná un producto');
    if (!ENTERO_OK.test(cantidad) || parseInt(cantidad, 10) === 0) {
      return setError('La cantidad debe ser un número entero mayor a 0');
    }
    await onAddStock(Number(productId), parseInt(cantidad, 10));
    limpiar();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modo === 'nuevo') await crearProducto();
      else await sumarStock();
    } catch (err) {
      setError(err.message); // errores que devuelve el backend
    }
  };

  const cambiarModo = (m) => { setModo(m); limpiar(); };

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <button type="button" onClick={() => cambiarModo('nuevo')} disabled={modo === 'nuevo'}>Nuevo producto</button>
        <button type="button" onClick={() => cambiarModo('stock')} disabled={modo === 'stock'}>Agregar stock</button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {modo === 'nuevo' ? (
          <>
            <input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
            <input placeholder="Precio" type="number" min="0" step="0.01" onKeyDown={bloquearTeclas}
              value={price} onChange={(e) => setPrice(e.target.value)} />
            <input placeholder="Stock inicial" type="number" min="0" step="1" onKeyDown={bloquearTeclas}
              value={stock} onChange={(e) => setStock(e.target.value)} />
            <button type="submit">Guardar producto</button>
          </>
        ) : (
          <>
            <select value={productId} onChange={(e) => setProductId(e.target.value)}>
              <option value="">-- Elegí un producto --</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name} (stock: {p.stock})</option>
              ))}
            </select>
            <input placeholder="Cantidad a sumar" type="number" min="1" step="1" onKeyDown={bloquearTeclas}
              value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
            <button type="submit">Sumar stock</button>
          </>
        )}
      </form>
      {error && <p style={{ color: 'red', margin: '8px 0 0' }}>{error}</p>}
    </div>
  );
}
