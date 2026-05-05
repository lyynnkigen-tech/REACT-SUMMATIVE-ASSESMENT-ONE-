function SearchBar({ search, onSearch }) {
  return (
    <div className="search-box">
      <h3>Filter Work</h3>
      <input 
        type="text" 
        placeholder="Search projects by name..." 
        value={search} 
        onChange={(e) => onSearch(e.target.value)} 
      />
    </div>
  );
}

export default SearchBar;