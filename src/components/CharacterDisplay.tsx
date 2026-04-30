import { Character } from '../features/characters/types';

type AppState = 'idle' | 'loading' | 'error' | 'success';

interface CharacterDisplayProps {
  state: AppState;
  character: Character | null;
  error: string | null;
  isFromCache?: boolean;
}

function StatusBadge({ status }: { status: Character['status'] }) {
  const config = {
    Alive: { color: 'bg-green-400 text-green-900', dot: 'bg-green-600', label: 'Alive' },
    Dead: { color: 'bg-red-400 text-red-900', dot: 'bg-red-700', label: 'Dead' },
    unknown: { color: 'bg-gray-400 text-gray-900', dot: 'bg-gray-600', label: 'Unknown' },
  };
  const c = config[status] ?? config.unknown;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.color}`}>
      <span className={`w-2 h-2 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

function GenderIcon({ gender }: { gender: string }) {
  const icons: Record<string, string> = { Male: '♂', Female: '♀', Genderless: '⚧', unknown: '?' };
  return <span>{icons[gender] ?? '?'}</span>;
}

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div
      className="flex items-start gap-2 px-3 py-2 rounded-xl"
      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      <span className="text-sm mt-0.5">{icon}</span>
      <div className="min-w-0">
        <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</div>
        <div className="text-sm font-medium truncate" style={{ color: 'rgba(255,255,255,0.9)' }}>{value}</div>
      </div>
    </div>
  );
}

const CharacterDisplay = ({ state, character, error, isFromCache = false }: CharacterDisplayProps) => {
  if (state === 'idle') {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-6 py-8">
        <div className="relative">
          <div
            className="w-40 h-40 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, #39ff1440 0%, #00ffaa20 50%, transparent 70%)',
              boxShadow: '0 0 40px #39ff1460, 0 0 80px #39ff1420',
              animation: 'portalPulse 3s ease-in-out infinite',
            }}
          >
            <span style={{ fontSize: '5rem' }}>🛸</span>
          </div>
          <div
            className="absolute inset-0 rounded-full border-2 border-green-400 opacity-40"
            style={{ animation: 'spinSlow 8s linear infinite' }}
          />
          <div
            className="absolute inset-2 rounded-full border border-cyan-400 opacity-30"
            style={{ animation: 'spinSlow 5s linear infinite reverse' }}
          />
        </div>

        <div className="text-center px-4">
          <h2
            className="text-2xl font-black mb-2"
            style={{ color: '#39ff14', textShadow: '0 0 20px #39ff1480' }}
          >
            Wubba Lubba Dub Dub!
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed max-w-xs mx-auto">
            Enter a character ID and hit{' '}
            <span style={{ color: '#f5b638' }}>Search</span>{' '}
            to fetch your Rick &amp; Morty character from across the multiverse!
          </p>
        </div>

        <div className="flex gap-2 text-2xl" style={{ animation: 'bounce 2s ease-in-out infinite' }}>
          <span>🧪</span>
          <span>🌀</span>
          <span>👾</span>
        </div>
      </div>
    );
  }

  if (state === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-6 py-8">
        <div className="relative w-36 h-36">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, #39ff14, #00ffaa, #0080ff, #b026ff, #39ff14)',
              animation: 'spinSlow 1.2s linear infinite',
              padding: '4px',
            }}
          >
            <div className="w-full h-full rounded-full" style={{ background: '#0a0a1f' }} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span style={{ fontSize: '3.5rem', animation: 'portalPulse 1s ease-in-out infinite' }}>🌀</span>
          </div>
        </div>

        <div className="text-center">
          <p
            className="text-lg font-bold"
            style={{ color: '#39ff14', textShadow: '0 0 10px #39ff14' }}
          >
            Traversing the Multiverse...
          </p>
          <p className="text-gray-400 text-sm mt-1">Rick is calculating the portal coordinates</p>
        </div>

        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full"
              style={{
                background: '#39ff14',
                animation: `bounceDot 0.8s ease-in-out ${i * 0.2}s infinite`,
                boxShadow: '0 0 8px #39ff14',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-5 py-8 px-4">
        <div className="relative">
          <span style={{ fontSize: '5rem', filter: 'drop-shadow(0 0 20px #ff2244)' }}>💀</span>
          <div
            className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white"
            style={{ background: '#e43b44', boxShadow: '0 0 10px #e43b4480' }}
          >
            !
          </div>
        </div>

        <div className="text-center">
          <h2
            className="text-xl font-black mb-2"
            style={{ color: '#ff4466', textShadow: '0 0 15px #ff446660' }}
          >
            Oh geez, Rick!
          </h2>
          <div
            className="px-4 py-3 rounded-xl border text-sm max-w-xs mx-auto"
            style={{
              background: 'rgba(228,59,68,0.15)',
              borderColor: 'rgba(228,59,68,0.4)',
              color: '#ff8899',
            }}
          >
            {error || "Morty messed up the portal gun again. Character not found!"}
          </div>
        </div>

        <p className="text-gray-500 text-xs text-center max-w-xs">
          Try IDs between 1–826. Rick only catalogued that many so far.
        </p>

        <span className="text-3xl" style={{ animation: 'shake 0.5s ease-in-out infinite' }}>🔫</span>
      </div>
    );
  }

  if (state === 'success' && character) {
    const statusBorderColor =
      character.status === 'Alive' ? '#39ff14' : character.status === 'Dead' ? '#e43b44' : '#666688';
    const statusGlow =
      character.status === 'Alive'
        ? '0 0 20px #39ff1460'
        : character.status === 'Dead'
        ? '0 0 20px #e43b4460'
        : '0 0 20px #66668860';

    return (
      <div className="flex flex-col h-full py-4 px-4 overflow-y-auto gap-4">
        {isFromCache && (
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold self-start"
            style={{
              background: 'rgba(245,182,56,0.2)',
              border: '1px solid rgba(245,182,56,0.5)',
              color: '#f5b638',
            }}
          >
            ⚡ Loaded from Cache — Instant!
          </div>
        )}

        {/* Character Image */}
        <div className="flex justify-center">
          <div className="relative">
            <div
              className="absolute -inset-1 rounded-2xl opacity-70"
              style={{
                background:
                  character.status === 'Alive'
                    ? 'linear-gradient(135deg, #39ff14, #00ffaa)'
                    : character.status === 'Dead'
                    ? 'linear-gradient(135deg, #e43b44, #ff6600)'
                    : 'linear-gradient(135deg, #8888aa, #555577)',
                filter: 'blur(8px)',
              }}
            />
            <img
              src={character.image}
              alt={character.name}
              className="relative rounded-2xl object-cover"
              style={{
                width: 200,
                height: 200,
                border: `3px solid ${statusBorderColor}`,
                boxShadow: statusGlow,
              }}
            />
          </div>
        </div>

        {/* Name and badges */}
        <div className="text-center">
          <h2
            className="text-xl font-black mb-2"
            style={{ color: '#ffffff', textShadow: '0 0 10px rgba(255,255,255,0.3)' }}
          >
            {character.name}
          </h2>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <StatusBadge status={character.status} />
            <span
              className="px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(128,0,255,0.2)',
                border: '1px solid rgba(128,0,255,0.5)',
                color: '#cc80ff',
              }}
            >
              {character.species}
            </span>
            {character.gender !== 'unknown' && (
              <span
                className="px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                style={{
                  background: 'rgba(0,128,255,0.2)',
                  border: '1px solid rgba(0,128,255,0.4)',
                  color: '#80c0ff',
                }}
              >
                <GenderIcon gender={character.gender} /> {character.gender}
              </span>
            )}
          </div>
        </div>

        {/* Info rows */}
        <div className="grid grid-cols-1 gap-2">
          <InfoRow icon="🌍" label="Origin" value={character.origin.name} />
          <InfoRow icon="📍" label="Location" value={character.location.name} />
          <InfoRow
            icon="🎬"
            label="Episodes"
            value={`Appeared in ${character.episode.length} episode${character.episode.length !== 1 ? 's' : ''}`}
          />
          {character.type && <InfoRow icon="🔬" label="Type" value={character.type} />}
        </div>

        <div className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
          ID #{character.id} • {character.gender}
        </div>
      </div>
    );
  }

  return null;
};

export default CharacterDisplay;
