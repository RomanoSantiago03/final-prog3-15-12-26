export function ProductList({ products }) {
  if (products.length === 0) return <p>No hay productos.</p>;

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr><th align="left">Nombre</th><th align="left">Precio</th><th align="left">Stock</th><th align="left">Estado</th></tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>${p.price}</td>
            <td>{p.stock}</td>
            <td style={{ color: p.stock > 0 ? 'green' : 'red', fontWeight: 'bold' }}>
              {p.stock > 0 ? 'Disponible' : 'Agotado'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
