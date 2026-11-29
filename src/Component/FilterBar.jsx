function FilterBar({
  search,
  setSearch,
  order,
  setOrder,
  placeholder,
  children,
}) {
  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {children}
      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="asc">Ordre : A - Z</option>
        <option value="desc">Ordre : Z - A</option>
      </select>
    </div>
  );
}

export default FilterBar;
