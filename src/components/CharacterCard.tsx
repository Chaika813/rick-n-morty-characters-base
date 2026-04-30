import React from 'react';
import { Character } from '../features/characters/types';

interface CharacterCardProps {
  character: Character;
  isSelected?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  variant?: 'full' | 'compact';
}

/**
 * Character card component - displays character details
 * Can be used in full or compact (cache list) mode
 */
const CharacterCard = React.forwardRef<HTMLDivElement, CharacterCardProps>(
  ({ character, isSelected = false, onClick, onRemove, variant = 'full' }, ref) => {
    if (variant === 'compact') {
      return (
        <div
          ref={ref}
          className={`relative overflow-hidden rounded-lg cursor-pointer transition-all duration-200 transform hover:scale-105 ${
            isSelected ? 'ring-2 ring-blue-600 shadow-lg' : 'hover:shadow-md'
          }`}
          onClick={onClick}
          role="button"
          tabIndex={0}
          aria-pressed={isSelected}
          aria-label={`Select character ${character.name}`}
          onKeyPress={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              onClick?.();
            }
          }}
        >
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-full object-cover"
          />
          {onRemove && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white rounded-full p-1 transition-colors shadow-md"
              aria-label={`Remove ${character.name} from cache`}
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>
      );
    }

    // Full variant
    return (
      <div
        ref={ref}
        className="bg-white rounded-lg shadow-lg overflow-hidden animate-slide-in"
      >
        <div className="aspect-square overflow-hidden bg-gray-200">
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4 space-y-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{character.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{character.species}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-gray-500">Status</p>
              <p className={`font-semibold ${character.status === 'Alive' ? 'text-green-600' : character.status === 'Dead' ? 'text-red-600' : 'text-gray-600'}`}>
                {character.status}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Gender</p>
              <p className="font-semibold text-gray-900">{character.gender}</p>
            </div>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Origin</p>
            <p className="font-semibold text-gray-900">{character.origin.name}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Location</p>
            <p className="font-semibold text-gray-900">{character.location.name}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Episodes</p>
            <p className="font-semibold text-gray-900">{character.episode.length} episodes</p>
          </div>
        </div>
      </div>
    );
  }
);

CharacterCard.displayName = 'CharacterCard';

export default CharacterCard;
