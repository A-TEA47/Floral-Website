import { Heart, Users, Award, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export default function About() {
  return (
    <div className="bg-background min-h-screen">
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1591478575987-26813f967629?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBmbG9yYWwlMjBhcnJhbmdlbWVudHMlMjByb3NlcyUyMHBlb25pZXMlMjBlbGVnYW50JTIwYm91cXVldHxlbnwxfHx8fDE3NzY1MDQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Beautiful floral arrangement"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-6xl md:text-7xl mb-6 text-white" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Our Story
          </h1>
          <p className="text-xl text-white/90">
            A passion for flowers, a commitment to excellence, and a celebration of love in all its forms
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="bg-gradient-to-br from-[var(--blush-pink)] to-[var(--soft-beige)] p-8 rounded-3xl text-center">
              <Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Women-Owned
              </h3>
              <p className="text-muted-foreground">
                Founded and operated by passionate women who believe in the power of beauty and entrepreneurship
              </p>
            </div>
            <div className="bg-gradient-to-br from-[var(--blush-pink)] to-[var(--soft-beige)] p-8 rounded-3xl text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                LGBTQ+ Friendly
              </h3>
              <p className="text-muted-foreground">
                We celebrate love in all its beautiful forms and welcome everyone with open arms
              </p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-4xl mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Welcome to La Fleur Adorée
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nestled in the heart of Quebec City's charming Maguire Avenue, La Fleur Adorée was born from a simple dream: to create a space where flowers tell stories, celebrate moments, and bring people together.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Founded in 2018 by Marie-Claire Beaumont, our boutique florist began as a small studio where passion met craftsmanship. Marie-Claire, a second-generation florist with over 15 years of experience, envisioned a place that honored traditional floral artistry while embracing modern elegance and inclusivity.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Today, La Fleur Adorée stands as a proud women-owned business and a welcoming haven for the LGBTQ+ community. We believe that every love story deserves to be celebrated with beauty, and every milestone should be marked with the perfect bloom.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--soft-beige)]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-12 text-center" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            What Makes Us Special
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl text-center">
              <div className="w-16 h-16 bg-[var(--blush-pink)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Premium Quality
              </h3>
              <p className="text-muted-foreground">
                We source only the freshest, highest-quality blooms from trusted local and international growers.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl text-center">
              <div className="w-16 h-16 bg-[var(--blush-pink)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Custom Design
              </h3>
              <p className="text-muted-foreground">
                Each arrangement is thoughtfully crafted by hand, tailored to your unique vision and occasion.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl text-center">
              <div className="w-16 h-16 bg-[var(--blush-pink)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Made with Love
              </h3>
              <p className="text-muted-foreground">
                Every bouquet is created with genuine care, attention to detail, and a passion for bringing joy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Meet Marie-Claire
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Growing up in her mother's flower shop in Montreal, Marie-Claire learned early that flowers are more than just decoration—they're a language of emotion, a celebration of life's precious moments.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                After studying floral design in Paris and working with renowned florists across Europe, she returned to Quebec to create something uniquely her own: a space where artistry meets authenticity, and everyone is celebrated.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                "Flowers have this incredible power to make people feel seen, loved, and special," Marie-Claire says. "That's what drives everything we do at La Fleur Adorée."
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden aspect-[3/4]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1621757933040-46123d06506a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxOXx8bHV4dXJ5JTIwZmxvcmFsJTIwYXJyYW5nZW1lbnRzJTIwcm9zZXMlMjBwZW9uaWVzJTIwZWxlZ2FudCUyMGJvdXF1ZXR8ZW58MXx8fHwxNzc2NTA0MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Florist with bouquet"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--blush-pink)] to-[var(--soft-beige)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Our Commitment to You
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            At La Fleur Adorée, we're committed to creating not just beautiful arrangements, but meaningful experiences. Whether you're celebrating a wedding, honoring a memory, or simply brightening someone's day, we pour our hearts into every petal, every stem, every detail.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Thank you for supporting our small, women-owned business. We can't wait to be part of your special moments.
          </p>
        </div>
      </section>
    </div>
  );
}
