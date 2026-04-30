interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  isLoading: boolean;
  placeholder?: string;
}

const SearchInput = ({
  value,
  onChange,
  onSearch,
  isLoading,
  placeholder = 'Enter character ID (1–826)...',
}: SearchInputProps) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      onSearch();
    }
  };

  const isDisabled = isLoading || !value.trim();

  return (
    <div className="flex gap-2">
      <div className="flex-1">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
          style={{
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(57,255,20,0.25)',
            color: '#ffffff',
            caretColor: '#39ff14',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'rgba(57,255,20,0.6)';
            e.currentTarget.style.boxShadow = '0 0 15px rgba(57,255,20,0.15)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'rgba(57,255,20,0.25)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          aria-label="Character ID search"
        />
      </div>

      <button
        onClick={onSearch}
        disabled={isDisabled}
        className="px-4 py-2.5 rounded-xl text-sm font-black transition-all flex items-center gap-1.5"
        style={{
          background: isDisabled
            ? 'rgba(57,255,20,0.1)'
            : 'linear-gradient(135deg, #39ff14, #00cc00)',
          border: '1px solid rgba(57,255,20,0.4)',
          color: isDisabled ? 'rgba(57,255,20,0.4)' : '#001a00',
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          boxShadow: isDisabled ? 'none' : '0 0 20px rgba(57,255,20,0.3)',
          minWidth: 90,
          justifyContent: 'center',
        }}
        onMouseEnter={(e) => {
          if (!isDisabled) {
            (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.03)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(57,255,20,0.5)';
          }
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
          (e.currentTarget as HTMLButtonElement).style.boxShadow = isDisabled
            ? 'none'
            : '0 0 20px rgba(57,255,20,0.3)';
        }}
        aria-label="Search character"
      >
        {isLoading ? (
          <>
            <div
              className="w-4 h-4 rounded-full border-2"
              style={{
                borderColor: 'rgba(57,255,20,0.4)',
                borderTopColor: '#39ff14',
                animation: 'spin 0.8s linear infinite',
              }}
            />
            <span>...</span>
          </>
        ) : (
          <>
            <span>🚀</span>
            <span>Search</span>
          </>
        )}
      </button>
    </div>
  );
};

export default SearchInput;
