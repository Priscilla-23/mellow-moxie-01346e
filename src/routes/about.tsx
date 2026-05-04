import { createFileRoute } from '@tanstack/react-router'
import { ChefHat, Globe, BookOpen, ShoppingBag, Users } from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  const features = [
    { icon: Globe, title: 'Global Cuisine', desc: 'Explore authentic recipes from all 6 continents — from Africa and Asia to Oceania and the Americas.' },
    { icon: BookOpen, title: 'Step-by-Step', desc: 'Clear, detailed instructions guide you through every stage of cooking, no matter your skill level.' },
    { icon: ShoppingBag, title: 'Ingredient Guides', desc: 'Find out where to buy specialist ingredients — from local supermarkets to online and international stores.' },
    { icon: Users, title: 'For Everyone', desc: 'Whether you are a complete beginner or an experienced cook, our recipes are designed to help you succeed.' },
    { icon: ChefHat, title: 'Learn & Grow', desc: 'Discover new cooking techniques, flavours, and cultures with every recipe you try.' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-orange-600 to-red-700 text-white py-20 px-4">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <ChefHat className="w-16 h-16 mx-auto mb-4 text-amber-300" />
          <h1 className="text-4xl sm:text-5xl font-black mb-4">About Cook Around the World</h1>
          <p className="text-white/85 text-lg leading-relaxed">
            Your passport to global cuisine — helping you discover, learn, and cook iconic dishes from every corner of the world.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-black text-stone-800 mb-6">Our Story</h2>
          <div className="prose prose-stone prose-lg max-w-none space-y-4 text-stone-600 leading-relaxed">
            <p>
              <strong className="text-orange-600">Cook Around the World</strong> was created for curious cooks who want to explore the incredible diversity of global cuisine from their own kitchen. Food is one of the most powerful ways to understand different cultures — and cooking a dish from another country is one of the most personal ways to experience it.
            </p>
            <p>
              Our website helps people learn how to cook popular dishes from around the world in a simple, step-by-step way. From the aromatic Jollof Rice of Ghana to the comforting Ramen of Japan, from the elegant Spaghetti Carbonara of Rome to the celebratory Feijoada of Brazil — every recipe tells a story.
            </p>
            <p>
              We believe that great cooking should be accessible to everyone. That's why every recipe on this site includes clear preparation and cooking times, a full ingredients list with shopping guidance, and detailed step-by-step instructions written in plain language.
            </p>
            <p>
              Whether you are cooking for yourself, for family, or for friends, we hope that Cook Around the World inspires you to try something new — and to bring a little bit of the world into your kitchen.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-amber-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-stone-800 mb-2">What We Offer</h2>
            <p className="text-stone-500">Everything you need to cook confidently from around the world</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 card-hover">
                <div className="p-3 rounded-xl bg-orange-100 w-fit mb-4">
                  <Icon className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-bold text-stone-800 text-lg mb-2">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Continents covered */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-stone-800 mb-4">6 Continents. 18 Recipes. Endless Learning.</h2>
          <p className="text-stone-500 leading-relaxed mb-8">
            We currently feature recipes from Africa, Asia, Europe, North America, South America, and Oceania — with more dishes being added regularly. Each continent page showcases 3 iconic dishes with full recipe pages and ingredient shopping guides.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'].map((c) => (
              <span key={c} className="bg-orange-100 text-orange-700 font-semibold px-4 py-2 rounded-full text-sm">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
