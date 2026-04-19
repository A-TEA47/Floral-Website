import { Link } from 'react-router';
import { useState } from 'react';
import { Star, SlidersHorizontal } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const products = [
  { id: 1, name: 'Rose Garden Elegance', price: 89, category: 'Wedding', image: 'https://images.unsplash.com/photo-1680166651323-440d2bfcfd08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 2, name: 'Peony Dreams', price: 125, category: 'Wedding', image: 'https://images.unsplash.com/photo-1652102619680-1fbbaf72aad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 3, name: 'Blush Romance', price: 95, category: 'Birthday', image: 'https://images.unsplash.com/photo-1641939015822-f03cda0eb2ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 4, name: 'Garden Paradise', price: 110, category: 'Custom', image: 'https://images.unsplash.com/photo-1593011951456-39c49f019ce9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 5, name: 'Soft Serenity', price: 75, category: 'Sympathy', image: 'https://images.unsplash.com/photo-1610089252470-e72e5063c5e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 6, name: 'Pink Perfection', price: 105, category: 'Birthday', image: 'https://images.unsplash.com/photo-1676550658662-9dc3a63eff60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 7, name: 'Ivory Elegance', price: 135, category: 'Wedding', image: 'https://images.unsplash.com/photo-1672665908299-06a9fa92bbc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 8, name: 'Spring Bouquet', price: 88, category: 'Birthday', image: 'https://images.unsplash.com/photo-1652699197354-dc8e033ea623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMnx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 9, name: 'Classic Romance', price: 98, category: 'Custom', image: 'https://images.unsplash.com/photo-1549576207-72dd5179984b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxM3x8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 10, name: 'Blushing Bride', price: 145, category: 'Wedding', image: 'https://images.unsplash.com/photo-1717436147995-b76f4f3f9519?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxNHx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 11, name: 'Tender Moments', price: 79, category: 'Sympathy', image: 'https://images.unsplash.com/photo-1591478575980-c3f37667c77c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxNXx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 12, name: 'Luxe Collection', price: 165, category: 'Custom', image: 'https://images.unsplash.com/photo-1517991155592-ef6f6dd5aa65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxNnx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
];

const categories = ['All', 'Wedding', 'Birthday', 'Sympathy', 'Custom'];
const priceRanges = ['All Prices', 'Under $100', '$100-$150', 'Over $150'];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All Prices');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;

    let priceMatch = true;
    if (selectedPrice === 'Under $100') priceMatch = product.price < 100;
    else if (selectedPrice === '$100-$150') priceMatch = product.price >= 100 && product.price <= 150;
    else if (selectedPrice === 'Over $150') priceMatch = product.price > 150;

    return categoryMatch && priceMatch;
  });

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Our Collection
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated selection of handcrafted floral arrangements, each designed to bring joy and elegance to your special moments.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-2xl shadow-sm sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                  Filters
                </h3>
                <button
                  className="lg:hidden"
                  onClick={() => setShowFilters(false)}
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="mb-3">Occasion</h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === category}
                          onChange={() => setSelectedCategory(category)}
                          className="w-4 h-4 text-primary"
                        />
                        <span className="group-hover:text-primary transition-colors">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h4 className="mb-3">Price Range</h4>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <label key={range} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="price"
                          checked={selectedPrice === range}
                          onChange={() => setSelectedPrice(range)}
                          className="w-4 h-4 text-primary"
                        />
                        <span className="group-hover:text-primary transition-colors">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} bouquet{filteredProducts.length !== 1 ? 's' : ''}
              </p>
              <button
                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm"
                onClick={() => setShowFilters(true)}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="aspect-square overflow-hidden relative">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[var(--muted-gold)] text-[var(--muted-gold)]" />
                      ))}
                    </div>
                    <h3 className="text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                      {product.name}
                    </h3>
                    <p className="text-2xl text-primary mb-4">${product.price}</p>
                    <button className="w-full bg-primary text-white py-3 rounded-full hover:bg-primary/90 transition-all">
                      Add to Cart
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
