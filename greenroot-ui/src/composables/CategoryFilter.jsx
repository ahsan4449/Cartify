import useProductStore from '../stores/useProductStore';

export default function CategoryFilter({ selectedCategory, onSelect }) {
  const { categories } = useProductStore();

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
          !selectedCategory
            ? 'bg-leaf-600 text-white shadow-lg shadow-leaf-500/25'
            : 'bg-white text-bark-600 border border-leaf-200 hover:border-leaf-400 hover:text-leaf-700'
        }`}
      >
        All Products
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
            selectedCategory === cat.id
              ? 'bg-leaf-600 text-white shadow-lg shadow-leaf-500/25'
              : 'bg-white text-bark-600 border border-leaf-200 hover:border-leaf-400 hover:text-leaf-700'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
