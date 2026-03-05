import type React from 'react';
import type { Store } from '../types';

type StoreListItemProps = {
  store: Store;
  className?: string;
};

export const StoreListItem: React.FC<StoreListItemProps> = ({ store, className }) => {
  return (
    <li
      className={`bg-white rounded-2xl shadow-sm p-4 shrink-0 w-[220px] sm:w-[260px] ${className ?? ''}`}
    >
      <div>
        <img src={store.image} alt={store.name} className="w-full h-56 object-cover rounded-2xl" />
      </div>
      <div className="mt-4">
        <h3 className="text-xl font-semibold text-gray-900">{store.name}</h3>
        <div className="mt-2 flex items-center text-sm text-gray-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4 text-amber-500"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.802-2.036a1 1 0 00-1.175 0l-2.802 2.036c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.88 8.72c-.783-.57-.38-1.81.588-1.81H6.93a1 1 0 00.95-.69l1.07-3.292z" />
          </svg>
          <span className="ml-1 font-medium">{store.review.toFixed(1)}</span>
          {store.address && <span className="mx-2">&middot;</span>}
          <span className="truncate">{store.address}</span>
        </div>
        <p className="mt-3 text-gray-700 line-clamp-3 text-sm">{store.description}</p>
        <div>
          <button
            onClick={() => window.openai?.openExternal?.({ href: '#' })}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-purple-500 px-4 py-2 text-white font-semibold hover:bg-purple-600 active:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
          >
            <span className="text-sm">View Details</span>
          </button>
        </div>
      </div>
    </li>
  );
};
