import SearchInput from './SearchInput';

interface SearchSectionProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  isLoading: boolean;
  cachedCount?: number;
  cachedIds?: number[];
}

const SearchSection = ({
  value,
  onChange,
  onSearch,
  isLoading,
  cachedCount = 0,
  cachedIds = [],
}: SearchSectionProps) => {
  return (
    <div
      className="px-4 pt-4 pb-3 border-b"
      style={{ borderColor: 'rgba(57,255,20,0.12)' }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">🔍</span>
        <h2 className="text-sm font-black" style={{ color: 'rgba(255,255,255,0.7)' }}>
          Search by Character ID
        </h2>
      </div>

      <SearchInput
        value={value}
        onChange={onChange}
        onSearch={onSearch}
        isLoading={isLoading}
        placeholder="Enter character ID (1–826)..."
      />

      {cachedCount > 0 && (
        <p className="mt-2 text-xs" style={{ color: 'rgba(245,182,56,0.6)' }}>
          ⚡ {cachedCount} character{cachedCount !== 1 ? 's' : ''} cached • IDs:{' '}
          {cachedIds.slice(0, 5).join(', ')}{cachedIds.length > 5 ? '...' : ''}
        </p>
      )}
    </div>
  );
};

export default SearchSection;
