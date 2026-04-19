import { Link } from 'react-router';
import { Heart, Star, Truck, Users, Award, Clock } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const categories = [
  { name: 'Wedding Flowers', image: 'https://images.unsplash.com/photo-1771847236414-2ca0f3d1de8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'Birthday Bouquets', image: 'https://images.unsplash.com/photo-1591478575987-26813f967629?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'Sympathy Arrangements', image: 'https://images.unsplash.com/photo-1672665908764-096f5100d87c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'Custom Designs', image: 'https://images.unsplash.com/photo-1676550666955-21a17375ed7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
];

const products = [
  { id: 1, name: 'Rose Garden Elegance', price: 89, image: 'https://images.unsplash.com/photo-1680166651323-440d2bfcfd08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080', rating: 5 },
  { id: 2, name: 'Peony Dreams', price: 125, image: 'https://images.unsplash.com/photo-1652102619680-1fbbaf72aad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080', rating: 5 },
  { id: 3, name: 'Blush Romance', price: 95, image: 'https://images.unsplash.com/photo-1641939015822-f03cda0eb2ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080', rating: 5 },
  { id: 4, name: 'Garden Paradise', price: 110, image: 'https://images.unsplash.com/photo-1593011951456-39c49f019ce9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080', rating: 5 },
];

const testimonials = [
  { name: 'Sophie Laurent', text: 'Absolutely stunning arrangements! They made my wedding day perfect.', rating: 5 },
  { name: 'Marie Dubois', text: 'Beautiful flowers and exceptional service. Highly recommend!', rating: 5 },
  { name: 'Emma Chen', text: 'The most elegant bouquets in Quebec City. Love supporting this inclusive business!', rating: 5 },
];

const galleryImages = [
  'https://images.unsplash.com/photo-1610089252470-e72e5063c5e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1676550658662-9dc3a63eff60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1672665908299-06a9fa92bbc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1652699197354-dc8e033ea623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMnx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1549576207-72dd5179984b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxM3x8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1717436147995-b76f4f3f9519?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxNHx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
];

export default function Home() {
  return (
    <div className="bg-background">
      <section className="relative h-[85vh] flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1771847236414-2ca0f3d1de8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Elegant floral arrangement"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl mb-6 text-white" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Elegant Floral Arrangements for Every Occasion
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Discover handcrafted bouquets created with passion in the heart of Quebec City
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-all inline-flex items-center gap-2"
              >
                Shop Now
              </Link>
              <Link
                to="/contact"
                className="bg-white text-foreground px-8 py-4 rounded-full hover:bg-white/90 transition-all"
              >
                Order Custom Bouquet
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Shop by Occasion
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            From weddings to celebrations, find the perfect arrangement for your special moment
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to="/shop"
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] block"
              >
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <h3 className="text-2xl text-white" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--soft-beige)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              About La Fleur Adorée
            </h2>
            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="flex items-center gap-2 text-primary">
                <Heart className="w-5 h-5" />
                <span>Women-Owned</span>
              </div>
              <div className="flex items-center gap-2 text-primary">
                <Users className="w-5 h-5" />
                <span>LGBTQ+ Friendly</span>
              </div>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're a proud women-owned business celebrating diversity and inclusivity. Every bouquet is crafted with love and care, bringing beauty and joy to every occasion.
            </p>
            <Link to="/about" className="inline-block mt-6 text-primary hover:underline">
              Read Our Story →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Best-Selling Bouquets
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Our customers' favorites, crafted with premium flowers
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex gap-1 mb-2">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--muted-gold)] text-[var(--muted-gold)]" />
                    ))}
                  </div>
                  <h3 className="text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                    {product.name}
                  </h3>
                  <p className="text-2xl text-primary">${product.price}</p>
                  <button className="mt-4 w-full bg-primary text-white py-3 rounded-full hover:bg-primary/90 transition-all">
                    Add to Cart
                  </button>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-all inline-block"
            >
              View All Bouquets
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--soft-beige)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[var(--muted-gold)] text-[var(--muted-gold)]" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                <p className="text-primary">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[var(--blush-pink)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Quebec City Delivery
              </h3>
              <p className="text-muted-foreground">
                Same-day delivery available throughout Quebec City
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[var(--blush-pink)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Premium Quality
              </h3>
              <p className="text-muted-foreground">
                Only the freshest, highest-quality flowers
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[var(--blush-pink)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                7-Day Freshness
              </h3>
              <p className="text-muted-foreground">
                We guarantee your flowers will stay fresh
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--soft-beige)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Follow Us on Instagram
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Get daily floral inspiration @lafleurdoree
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-lg group cursor-pointer">
                <ImageWithFallback
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center bg-gradient-to-br from-[var(--blush-pink)] to-[var(--soft-beige)] rounded-3xl p-12">
          <h2 className="text-4xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Stay in the Loop
          </h2>
          <p className="text-muted-foreground mb-8">
            Subscribe to receive exclusive offers, floral tips, and seasonal collections
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white border-0 focus:ring-2 focus:ring-primary outline-none"
            />
            <button
              type="submit"
              className="bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-all whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
