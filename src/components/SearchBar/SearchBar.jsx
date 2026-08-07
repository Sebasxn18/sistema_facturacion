import { Search } from 'lucide-react';
import './SearchBar.css';

function SearchBar({ placeholder, value, onChange }) {
  return (
    <div className="search-bar">
      <div className="search-bar__icon">
        <Search size={18} />
      </div>
      <input
        type="search"
        className="search-bar__input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default SearchBar;
