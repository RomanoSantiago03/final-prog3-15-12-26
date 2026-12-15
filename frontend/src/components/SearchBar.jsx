export function SearchBar({ value, onChange }) {
  return (
    <input
      placeholder="Buscar por nombre..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ width: '100%', padding: 8, marginBottom: 16 }}
    />
  );
}
