function FilterSelect({ label, value, options, onChange }) {
  return (
    <select
      className={`pill ${value ? "pill--active" : ""}`}
      aria-label={`Filter by ${label.toLowerCase()}`}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">{label}: all</option>
      {options.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );
}

function SearchFilters({ filters, options, onChange, onClear }) {
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
      <input
        type="search"
        className="search__box"
        placeholder="Search by launch name"
        aria-label="Search by launch name"
        value={filters.name}
        onChange={(event) => onChange("name", event.target.value)}
      />
      <div className="search__filters">
        {["Year", "Rocket", "Result", "Company"].map((label) => {
          const key = label.toLowerCase();
          return (
            <FilterSelect key={key} label={label} value={filters[key]} options={options[key]}
              onChange={(value) => onChange(key, value)} />
          );
        })}
        {hasFilters && (
          <button type="button" className="link-button" onClick={onClear}>Show all</button>
        )}
      </div>
    </form>
  );
}

export default SearchFilters;
