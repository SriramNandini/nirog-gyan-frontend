const SearchBar = ({ value, onChange }) => (
  <input
    type="text"
    placeholder="Search by name or specialization..."
    value={value}
    onChange={onChange}
    className="w-full p-2 border rounded mb-4"
  />
);

export default SearchBar;
