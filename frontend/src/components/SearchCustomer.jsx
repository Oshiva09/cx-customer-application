import { useState } from 'react';
import { Search } from 'lucide-react';

const SearchCustomer = ({ onSearch }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(searchTerm);
    };

    return (
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <input
                type="text"
                className="form-control"
                placeholder="Search by Customer ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ maxWidth: '300px' }}
            />
            <button type="submit" className="btn btn-primary">
                <Search size={18} /> Search
            </button>
            {searchTerm && (
                <button type="button" className="btn btn-outline" onClick={() => { setSearchTerm(''); onSearch(''); }}>
                    Clear
                </button>
            )}
        </form>
    );
};

export default SearchCustomer;
