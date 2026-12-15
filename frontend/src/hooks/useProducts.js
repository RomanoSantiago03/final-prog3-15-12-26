import { useState, useEffect } from 'react';
import { client } from '../graphql/client';
import { GET_PRODUCTS, CREATE_PRODUCT, UPDATE_STOCK } from '../graphql/queries';

// Hook personalizado: toda la lógica de consumo de datos vive acá
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargar = async () => {
    try {
      setLoading(true);
      const { data } = await client.query({ query: GET_PRODUCTS, fetchPolicy: 'network-only' });
      setProducts(data.products);
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const crear = async (input) => {
    await client.mutate({ mutation: CREATE_PRODUCT, variables: { input } });
    await cargar();
  };

  // Suma la cantidad al stock actual del producto elegido
  const agregarStock = async (id, cantidad) => {
    const producto = products.find((p) => p.id === id);
    await client.mutate({
      mutation: UPDATE_STOCK,
      variables: { id, stock: producto.stock + cantidad },
    });
    await cargar();
  };

  return { products, loading, error, crear, agregarStock };
}
