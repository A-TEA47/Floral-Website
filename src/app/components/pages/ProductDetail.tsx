import { Link, useParams } from 'react-router';
import { Star, Heart, Truck, Award, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const productDetails = {
  1: { name: 'Rose Garden Elegance', price: 89, description: 'A stunning arrangement of premium roses in soft pink and cream tones. Perfect for weddings, anniversaries, or any romantic occasion.', image: 'https://images.unsplash.com/photo-1680166651323-440d2bfcfd08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  2: { name: 'Peony Dreams', price: 125, description: 'Luxurious peonies arranged with delicate greenery. These seasonal blooms create an unforgettable statement.', image: 'https://images.unsplash.com/photo-1652102619680-1fbbaf72aad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  3: { name: 'Blush Romance', price: 95, description: 'A romantic blend of blush pink roses and delicate blooms, elegantly wrapped and ready to charm.', image: 'https://images.unsplash.com/photo-1641939015822-f03cda0eb2ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  4: { name: 'Garden Paradise', price: 110, description: 'A lush garden-inspired arrangement featuring a vibrant mix of seasonal blooms and natural textures.', image: 'https://images.unsplash.com/photo-1593011951456-39c49f019ce9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
};

const relatedProducts = [
  { id: 5, name: 'Soft Serenity', price: 75, image: 'https://images.unsplash.com/photo-1610089252470-e72e5063c5e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 6, name: 'Pink Perfection', price: 105, image: 'https://images.unsplash.com/photo-1676550658662-9dc3a63eff60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 7, name: 'Ivory Elegance', price: 135, image: 'https://images.unsplash.com/photo-1672665908299-06a9fa92bbc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 8, name: 'Spring Bouquet', price: 88, image: 'https://images.unsplash.com/photo-1652699197354-dc8e033ea623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMnx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const [size, setSize] = useState('Standard');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [addOns, setAddOns] = useState<string[]>([]);

  const product = productDetails[Number(id) as keyof typeof productDetails] || productDetails[1];

  const toggleAddOn = (addon: string) => {
    setAddOns((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ChevronLeft className="w-5 h-5" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-white">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[var(--muted-gold)] text-[var(--muted-gold)]" />
              ))}
              <span className="ml-2 text-muted-foreground">(127 reviews)</span>
            </div>

            <h1 className="text-5xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              {product.name}
            </h1>

            <p className="text-3xl text-primary mb-6">${product.price}</p>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block mb-3">Size</label>
                <div className="flex gap-3">
                  {['Small', 'Standard', 'Large', 'Premium'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-6 py-3 rounded-full border-2 transition-all ${
                        size === s
                          ? 'border-primary bg-primary text-white'
                          : 'border-border hover:border-primary'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Add-ons</label>
                <div className="space-y-2">
                  {['Premium Vase (+$25)', 'Chocolates (+$15)', 'Greeting Card (+$5)'].map((addon) => (
                    <label key={addon} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={addOns.includes(addon)}
                        onChange={() => toggleAddOn(addon)}
                        className="w-5 h-5 rounded text-primary"
                      />
                      <span className="group-hover:text-primary transition-colors">{addon}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Delivery Date</label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-6 py-4 rounded-full border-2 border-border focus:border-primary outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <button className="flex-1 bg-primary text-white py-4 rounded-full hover:bg-primary/90 transition-all">
                Add to Cart
              </button>
              <button className="w-14 h-14 border-2 border-border rounded-full hover:border-primary hover:bg-accent transition-all flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 p-6 bg-[var(--soft-beige)] rounded-2xl">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm">Free Delivery</p>
                  <p className="text-xs text-muted-foreground">Quebec City Area</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm">Fresh Guarantee</p>
                  <p className="text-xs text-muted-foreground">7-Day Freshness</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-4xl mb-8 text-center" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            You May Also Love
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/product/${relatedProduct.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                    {relatedProduct.name}
                  </h3>
                  <p className="text-2xl text-primary">${relatedProduct.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
