import { useState, useCallback, useEffect } from 'react';
import { useCharacterStore } from './features/characters/store/characterStore';
import { useCharacterSearch } from './features/characters/hooks/useCharacterSearch';
import { PortalBackground } from './components/PortalBackground';
import SearchSection from './components/SearchSection';
import CharacterDisplay from './components/CharacterDisplay';
import CacheList from './components/CacheList';

type AppState = 'idle' | 'loading' | 'error' | 'success';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [appState, setAppState] = useState<AppState>('idle');
  const [currentCharacterId, setCurrentCharacterId] = useState<number | null>(null);
  const [isFromCache, setIsFromCache] = useState(false);

  const { searchCharacter, error } = useCharacterSearch();
  const { selectedId, setSelectedId, setError, getCharacter, cache } = useCharacterStore();

  const currentCharacter = currentCharacterId ? getCharacter(currentCharacterId) : null;

  // Instantly show a cached character as user types a matching ID
  useEffect(() => {
    const id = parseInt(inputValue.trim(), 10);
    if (!isNaN(id) && id > 0) {
      const cached = getCharacter(id);
      if (cached) {
        setCurrentCharacterId(id);
        setSelectedId(id);
        setIsFromCache(true);
        setAppState('success');
        setError(null);
      }
    }
  }, [inputValue, getCharacter, setSelectedId, setError]);

  const handleSearch = useCallback(async () => {
    const id = inputValue.trim();
    if (!id) return;
    const numId = parseInt(id, 10);

    // Serve from cache without triggering loading state
    const cached = getCharacter(numId);
    if (cached) {
      setCurrentCharacterId(numId);
      setSelectedId(numId);
      setIsFromCache(true);
      setAppState('success');
      setError(null);
      return;
    }

    setAppState('loading');
    setIsFromCache(false);

    const success = await searchCharacter(id);
    if (success) {
      setCurrentCharacterId(numId);
      setSelectedId(numId);
      setAppState('success');
    } else {
      setCurrentCharacterId(null);
      setAppState('error');
    }
  }, [inputValue, getCharacter, searchCharacter, setSelectedId, setError]);

  const handleSelectCached = useCallback(
    (id: number) => {
      setCurrentCharacterId(id);
      setSelectedId(id);
      setInputValue(id.toString());
      setIsFromCache(true);
      setAppState('success');
      setError(null);
    },
    [setSelectedId, setError]
  );

  const cachedIds = Object.keys(cache).map(Number).sort((a, b) => a - b);

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ fontFamily: "'Nunito', 'Segoe UI', system-ui, sans-serif", background: '#050510' }}
    >
      <PortalBackground />

      <div className="relative z-10 flex flex-col min-h-screen lg:h-screen p-4 lg:p-6 lg:overflow-hidden">
        {/* Header */}
        <header className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-1">
            <span className="text-3xl" style={{ filter: 'drop-shadow(0 0 10px #39ff14)' }}>🧪</span>
            <h1
              className="text-3xl lg:text-4xl font-black tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #39ff14, #00ffaa, #0080ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 20px rgba(57,255,20,0.4))',
              }}
            >
              Fetch 'n' Cache
            </h1>
            <span className="text-3xl" style={{ filter: 'drop-shadow(0 0 10px #b026ff)' }}>🌀</span>
          </div>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Rick &amp; Morty Character Explorer • Portal Powered
          </p>
        </header>

        {/* Two-column Layout */}
        <div className="flex-1 flex flex-col lg:flex-row gap-4 max-w-6xl mx-auto w-full min-h-0">
          {/* Left Panel — Search + Character Display */}
          <div
            className="flex flex-col lg:w-[420px] flex-shrink-0 overflow-hidden"
            style={{
              background: 'rgba(10,10,30,0.75)',
              border: '1px solid rgba(57,255,20,0.2)',
              borderRadius: '20px',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 0 40px rgba(57,255,20,0.05), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            <SearchSection
              value={inputValue}
              onChange={setInputValue}
              onSearch={handleSearch}
              isLoading={appState === 'loading'}
              cachedCount={cachedIds.length}
              cachedIds={cachedIds}
            />
            <div className="flex-1" style={{ minHeight: 300 }}>
              <CharacterDisplay
                state={appState}
                character={currentCharacter}
                error={error}
                isFromCache={isFromCache}
              />
            </div>
          </div>

          {/* Right Panel — Cache List */}
          <div className="flex-1 min-h-[400px] lg:min-h-0 flex flex-col">
            <CacheList selectedId={selectedId} onSelectCharacter={handleSelectCached} />
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-4">
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Powered by Rick's Portal Gun • rickandmortyapi.com • Cache TTL: 1 hour
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
