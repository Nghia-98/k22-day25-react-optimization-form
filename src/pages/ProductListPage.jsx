import { useMemo, useState } from 'react';

const PRODUCTS = Array.from({ length: 1000 }, (_, index) => {
  const categories = ['Điện thoại', 'Laptop', 'Thời trang', 'Gia dụng', 'Sách'];

  return {
    id: index + 1,
    name: `Sản phẩm ${index + 1}`,
    category: categories[index % categories.length],
    price: (index % 50) * 20 + 100,
    rating: (index % 5) + 1,
  };
});

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'Tất cả' },
  { value: 'phone', label: 'Điện thoại' },
  { value: 'laptop', label: 'Laptop' },
  { value: 'fashion', label: 'Thời trang' },
  { value: 'home-appliance', label: 'Gia dụng' },
  { value: 'book', label: 'Sách' },
];

function ProductListPage() {
  const [count, setCount] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('all');
  const [sortType, setSortType] = useState('default');

  const filteredProducts = useMemo(() => {
    console.log('ĐANG LỌC VÀ SẮP XẾP LẠI DANH SÁCH...');

    const categoryLabel = CATEGORY_OPTIONS.find((option) => option.value === category)?.label;
    const keyword = searchText.trim().toLowerCase();
    const result = PRODUCTS.filter((product) => {
      const matchKeyword = keyword === '' || product.name.toLowerCase().includes(keyword);
      const matchCategory = category === 'all' || product.category === categoryLabel;
      return matchKeyword && matchCategory;
    });

    if (sortType === 'price-asc') {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sortType === 'price-desc') {
      return [...result].sort((a, b) => b.price - a.price);
    }
    return result;
  }, [searchText, category, sortType]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-center gap-4 rounded-xl bg-white p-4 shadow-sm">
        <p className="text-sm text-gray-600">
          Count: <span className="font-semibold text-gray-900">{count}</span>
        </p>
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="cursor-pointer rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-md"
        >
          Tăng count
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Tìm theo tên sản phẩm..."
          className="flex-1 rounded-xl bg-gray-50 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl bg-gray-50 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        >
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
          className="rounded-xl bg-gray-50 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="default">Mặc định</option>
          <option value="price-asc">Giá tăng dần</option>
          <option value="price-desc">Giá giảm dần</option>
        </select>
      </div>

      <p className="text-sm text-gray-600">
        Tìm thấy {filteredProducts.length} / {PRODUCTS.length} sản phẩm
      </p>

      {filteredProducts.length === 0 ? (
        <p className="text-sm text-gray-500">Không có sản phẩm phù hợp.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm"
            >
              <div>
                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.category}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{product.price}k</p>
                <p className="text-sm text-gray-500">{'★'.repeat(product.rating)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductListPage;
