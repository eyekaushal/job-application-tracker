function Filter({ search, setSearch }) {
    return (
      <input
        className="search-input"
        type="text"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    );
  }
  
  export default Filter;