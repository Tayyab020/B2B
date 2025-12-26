import { Input } from 'antd';
import { useEffect, useState } from 'react';
import { MagnifyingGlass } from '@phosphor-icons/react';

interface SearchInputProps {
  setQuery: React.Dispatch<
    React.SetStateAction<{
      page: number;
      limit: number;
      search: string;
    }>
  >;
  placeholder?: string;
}

const SearchInput = ({ setQuery, placeholder = 'Search…' }: SearchInputProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const debounceId = setTimeout(() => {
      setQuery((prev) => ({ ...prev, search: searchTerm }));
    }, 500);

    return () => {
      clearTimeout(debounceId);
    };
  }, [searchTerm]);

  return (
    <div>
      <Input
        size='large'
        style={{
          minWidth: '300px',
          borderRadius: '12px',
          background: '#ffffff',
          border: '1px solid #d1d5db',
        }}
        placeholder={placeholder}
        onChange={(e) => setSearchTerm(e.target.value)}
        prefix={<MagnifyingGlass size={18} weight="bold" style={{ color: '#6366f1' }} />}
      />
    </div>
  );
};

export default SearchInput;
