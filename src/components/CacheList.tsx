import { useCharacterStore } from '../features/characters/store/characterStore';
import { Character } from '../features/characters/types';

interface CacheListProps {
  selectedId: number | null;
  onSelectCharacter: (id: number) => void;
}

const statusColors: Record<string, string> = {
  Alive: '#39ff14',
  Dead: '#e43b44',
  unknown: '#8888aa',
};

function CacheItem({
  character,
  isSelected,
  onSelect,
  onRemove,
}: {
  character: Character;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
}) {
  const dotColor = statusColors[character.status] ?? '#8888aa';

  return (
    <div
      className="flex items-center gap-2.5 p-2 rounded-xl cursor-pointer transition-all group"
      style={{
        background: isSelected ? 'rgba(57,255,20,0.12)' : 'rgba(255,255,255,0.04)',
        border: isSelected ? '1px solid rgba(57,255,20,0.4)' : '1px solid rgba(255,255,255,0.07)',
        boxShadow: isSelected ? '0 0 12px rgba(57,255,20,0.15)' : 'none',
        transform: isSelected ? 'translateX(2px)' : 'none',
      }}
      onClick={onSelect}
    >
      {/* Thumbnail */}
      <div className="relative flex-shrink-0">
        <img
          src={character.image}
          alt={character.name}
          className="rounded-lg object-cover"
          style={{
            width: 48,
            height: 48,
            border: `2px solid ${isSelected ? dotColor : 'rgba(255,255,255,0.1)'}`,
          }}
        />
        <div
          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
          style={{ background: dotColor, borderColor: '#0a0a1f', boxShadow: `0 0 4px ${dotColor}` }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div
          className="text-sm font-bold truncate"
          style={{ color: isSelected ? '#39ff14' : 'rgba(255,255,255,0.85)' }}
        >
          {character.name}
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            #{character.id}
          </span>
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>·</span>
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            {character.species}
          </span>
        </div>
      </div>

      {/* Remove button */}
      <button
        className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
        style={{
          background: 'rgba(228,59,68,0.2)',
          border: '1px solid rgba(228,59,68,0.3)',
          color: '#ff8899',
        }}
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        aria-label={`Remove ${character.name} from cache`}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(228,59,68,0.5)';
          (e.currentTarget as HTMLButtonElement).style.opacity = '1';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(228,59,68,0.2)';
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

const CacheList = ({ selectedId, onSelectCharacter }: CacheListProps) => {
  const { getCachedIds, getCharacter, clearOne, clearCache } = useCharacterStore();
  const cachedIds = getCachedIds();

  return (
    <div
      className="flex flex-col flex-1 min-h-0"
      style={{
        background: 'rgba(10,10,30,0.7)',
        border: '1px solid rgba(57,255,20,0.15)',
        borderRadius: '16px',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: 'rgba(57,255,20,0.15)' }}
      >
        <div className="flex items-center gap-2">
          <span className="text-base">🗂️</span>
          <div>
            <h3
              className="text-sm font-black"
              style={{ color: '#39ff14', textShadow: '0 0 8px #39ff1440' }}
            >
              Cached Characters ({cachedIds.length})
            </h3>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {cachedIds.length} character{cachedIds.length !== 1 ? 's' : ''} stored
            </p>
          </div>
        </div>

        <button
          onClick={clearCache}
          disabled={cachedIds.length === 0}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
          style={{
            background: 'rgba(228,59,68,0.2)',
            border: '1px solid rgba(228,59,68,0.4)',
            color: cachedIds.length === 0 ? 'rgba(255,136,153,0.3)' : '#ff8899',
            cursor: cachedIds.length === 0 ? 'not-allowed' : 'pointer',
            opacity: cachedIds.length === 0 ? 0.5 : 1,
          }}
          onMouseEnter={(e) => {
            if (cachedIds.length > 0) {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(228,59,68,0.35)';
            }
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(228,59,68,0.2)';
          }}
          aria-label="Clear all cached characters"
        >
          🗑️ Clear All
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ minHeight: 0 }}>
        {cachedIds.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4 py-10">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(57,255,20,0.05)',
                border: '1px dashed rgba(57,255,20,0.2)',
              }}
            >
              <span className="text-3xl opacity-50">📭</span>
            </div>
            <div className="text-center">
              <p className="text-sm font-bold" style={{ color: 'rgba(255,255,255,0.3)' }}>
                No cached characters yet
              </p>
              <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.2)' }}>
                Search for some to populate the cache!
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {cachedIds.map((id) => {
              const character = getCharacter(id);
              if (!character) return null;
              return (
                <CacheItem
                  key={id}
                  character={character}
                  isSelected={selectedId === id}
                  onSelect={() => onSelectCharacter(id)}
                  onRemove={() => clearOne(id)}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CacheList;
