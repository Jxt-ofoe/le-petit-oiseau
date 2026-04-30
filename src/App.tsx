import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  ExternalLink, 
  ChefHat, 
  Instagram, 
  ArrowUp,
  Menu as MenuIcon,
  ChevronRight,
  UtensilsCrossed,
  MessageSquare,
  Info,
  Image as ImageIcon
} from 'lucide-react';

// --- Constants ---

const TABS = [
  { id: 'home', label: 'Home', icon: UtensilsCrossed },
  { id: 'menu', label: 'Menu', icon: MenuIcon },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  { id: 'info', label: 'Info & Hours', icon: Info },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
];

const MENU_ITEMS = [
  // Appetizers
  {
    name: 'Snail Bourguignon',
    category: 'Les Entrées',
    description: 'French snails with garlic herb butter on fermented Kenkey blinis',
    price: 'GH₵140',
    image: '/Snail Bourguignon.jpg',
    alt: 'Image: Snail Bourguignon'
  },
  {
    name: 'Foie Gras on Agege Toast',
    category: 'Les Entrées',
    description: 'Seared foie gras served on sweet, toasted local Agege bread with hibiscus reduction',
    price: 'GH₵310',
    image: '/Foie Gras on Agege Toast.jpg',
    alt: 'Image: Foie Gras'
  },

  // Main Courses
  {
    name: 'Wagyu Beef Burger',
    category: 'Les Plats',
    description: 'Juicy Wagyu burger crafted with Ghanaian flair',
    price: 'GH₵504',
    image: '/Wagyu Beef Burger.jpg',
    alt: 'Image: Wagyu burger'
  },
  {
    name: 'Lamb Chops',
    category: 'Les Plats',
    description: 'Exquisite lamb chops, seared to perfection with rosemary jus',
    price: 'GH₵450',
    image: '/Lamb Chops.jpg',
    alt: 'Image: Lamb chops'
  },
  

  // Sides
  {
    name: 'Truffle Yam Fries',
    category: 'Accompagnements',
    description: 'Crispy yam fries tossed in white truffle oil and sea salt',
    price: 'GH₵65',
    image: '/Truffle Yam Fries.jpg',
    alt: 'Image: Truffle Yam Fries'
  },
  {
    name: 'Spiced Plantain Chips',
    category: 'Accompagnements',
    description: 'Thinly sliced, house-seasoned plantain chips',
    price: 'GH₵45',
    image: '/Spiced Plantain Chips.jpg',
    alt: 'Image: Plantain Chips'
  },

  // Desserts
  {
    name: 'Artisanal Pastries',
    category: 'Les Desserts',
    description: 'Delicate French pastries with local twists',
    price: 'GH₵65',
    image: '/Artisanal Pastries.jpg',
    alt: 'Image: Artisanal pastries'
  },
 
  
  
];

const REVIEWS = [
  {
    author: 'Gina Walker',
    rating: 5,
    text: 'I came here for a private dinner party and it was peeeeerfect!! Armando gave the best service.',
  },
  {
    author: 'claudia donkor',
    rating: 5,
    text: 'Wanted a date night somewhere new. Great food, great service.',
  },
  {
    author: 'The Infatuation',
    rating: 5,
    text: 'Accra has no shortage of high‑end restaurants, but Le Petit Oiseau delivers…',
  }
];

const GALLERY_IMAGES = [
  '/gallery1.jpg',
  '/gallery2.jpg',
  '/gallery3.jpg',
  '/gallery4.jpg',
  '/gallery5.jpg',
  '/gallery6.jpg',
];

// --- Sub-components ---

const HomeTab = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="relative flex flex-col flex-grow"
  >
    <div className="grid lg:grid-cols-[1fr,1.2fr] gap-8 lg:gap-20 items-center mb-16 md:mb-24">
      <div className="hero-content space-y-6 md:space-y-8 text-center lg:text-left">
        <h1 className="text-5xl md:text-7xl font-heading font-bold text-terracotta leading-[1.1]">
          Afro‑French Fusion.
        </h1>
        <p className="tagline text-xl md:text-3xl font-serif italic text-olive">
          In the heart of Accra
        </p>
        
        <div className="flex items-center justify-center lg:justify-start gap-4">
          <div className="flex text-gold tracking-widest text-lg md:text-xl">
            ★★★★★
          </div>
          <span className="font-bold text-olive">4.8</span>
          <span className="opacity-50 text-sm">(713 reviews)</span>
        </div>

        <p className="text-sm md:text-lg leading-relaxed text-olive max-w-md mx-auto lg:mx-0">
          A charming French‑inspired café celebrated for delicate pastries, artisanal coffee, and a cozy ambiance that blends Parisian flair with Ghanaian warmth.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 pt-2">
          <a href="https://bolt.eu/en-gh/food/" target="_blank" rel="noreferrer" className="btn-primary w-full sm:w-auto">
            Order Pickup / Delivery
          </a>
          <a href="tel:+233599420024" className="btn-secondary w-full sm:w-auto">
            Reserve a Table
          </a>
        </div>
      </div>

      <div className="hero-visual-arch h-[320px] md:h-[440px]">
        <div className="text-center p-8">
          <div className="text-6xl md:text-8xl mb-4">🍔</div>
          <p className="font-serif italic text-olive opacity-50 text-sm md:text-base">Image: Signature Wagyu Burger</p>
          <img 
            src="/Wagyu Beef Burger.jpg" 
            alt="Signature Wagyu Burger"
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          />
        </div>
      </div>
    </div>

    {/* Info Strip - Positioned at bottom of home section */}
    <div className="bg-white px-6 md:px-12 py-6 md:py-8 rounded-lg shadow-[0_10px_30px_rgba(90,107,74,0.05)] border border-olive/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
      <div className="space-y-1">
        <span className="text-[10px] uppercase font-bold tracking-widest text-olive opacity-60">Address</span>
        <span className="block text-sm md:text-base font-medium">Ring Rd E, Accra, Ghana</span>
      </div>
      <div className="space-y-1">
        <span className="text-[10px] uppercase font-bold tracking-widest text-olive opacity-60">Phone</span>
        <span className="block text-sm md:text-base font-medium">+233 59 942 0024</span>
      </div>
      <div className="space-y-1">
        <span className="text-[10px] uppercase font-bold tracking-widest text-olive opacity-60">Status</span>
        <div className="flex items-center gap-3">
          <span className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Closed</span>
          <span className="text-xs md:text-sm">Opens 12:00 PM</span>
        </div>
      </div>
      <div className="space-y-1 lg:text-right">
        <span className="text-[10px] uppercase font-bold tracking-widest text-olive opacity-60">Popular Times</span>
        <span className="block text-sm md:text-base font-medium">Busy at 4:00 PM</span>
      </div>
    </div>
  </motion.div>
);

const MenuTab = () => {
  const CATEGORY_ORDER = ['Les Entrées', 'Les Plats', 'Accompagnements', 'Les Desserts'];
  const categories = CATEGORY_ORDER.filter(cat => MENU_ITEMS.some(item => item.category === cat));

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12 md:space-y-24"
    >
      {/* Sticky Category Navigation */}
      <div className="sticky top-0 z-30 bg-cream/80 backdrop-blur-md py-4 -mx-4 px-4 border-b border-olive/5 overflow-x-auto no-scrollbar">
        <div className="flex justify-center gap-4 min-w-max">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => scrollToSection(category.toLowerCase().replace(/\s+/g, '-'))}
              className="px-6 py-2 rounded-full border border-olive/10 text-xs font-bold uppercase tracking-widest text-olive hover:bg-olive hover:text-cream transition-all whitespace-nowrap"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {categories.map((category, catIdx) => (
        <section 
          key={category} 
          id={category.toLowerCase().replace(/\s+/g, '-')}
          className="scroll-mt-32 space-y-10"
        >
          <div className="flex items-center gap-6 border-b border-olive/10 pb-6">
            <h2 className="text-4xl font-heading font-bold text-olive">{category}</h2>
            <div className="flex-grow h-[1px] bg-olive/5"></div>
            <span className="text-gold font-medium italic text-sm tracking-widest uppercase">
              Section {catIdx + 1}
            </span>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MENU_ITEMS.filter(item => item.category === category).map((item, idx) => (
              <motion.div 
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ 
                  scale: 1.02,
                  y: -8,
                  backgroundColor: "#ffffff",
                  boxShadow: "0 20px 40px -12px rgba(90, 107, 74, 0.15)",
                }}
                transition={{ 
                  delay: idx * 0.05,
                  type: "spring",
                  stiffness: 400,
                  damping: 25
                }}
                className="group cursor-pointer bg-white/40 p-4 rounded-[24px] border border-olive/5 transition-colors duration-300"
              >
                <div className="relative aspect-square rounded-[16px] overflow-hidden mb-4 shadow-sm">
                  <img src={item.image} alt={item.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-cream/90 px-3 py-1 rounded-full text-[10px] font-bold text-terracotta uppercase tracking-wider">
                    {item.price}
                  </div>
                </div>
                <h3 className="text-lg font-heading font-bold mb-2 group-hover:text-terracotta transition-colors">{item.name}</h3>
                <p className="text-xs opacity-70 leading-relaxed line-clamp-2">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </motion.div>
  );
};

const ReviewsTab = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="space-y-12"
  >
    <div className="text-center space-y-4">
      <div className="text-6xl font-heading font-bold text-terracotta">4.8</div>
      <div className="flex justify-center text-gold">
        {[...Array(5)].map((_, i) => <Star key={i} size={32} fill="#D4AF37" className="text-gold" />)}
      </div>
      <p className="text-lg opacity-80">Based on 713 Google reviews + 663 Top‑Rated-Online</p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {REVIEWS.map((review, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-olive/5 relative"
        >
          <MessageSquare className="absolute top-4 right-4 text-cream/80" size={40} />
          <div className="flex mb-4">
            {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="#D4AF37" className="text-gold" />)}
          </div>
          <p className="text-lg italic leading-relaxed mb-6">"{review.text}"</p>
          <div className="font-bold text-terracotta">— {review.author}</div>
        </motion.div>
      ))}
    </div>

    <div className="text-center">
      <a href="#" className="text-olive hover:text-terracotta font-medium flex items-center justify-center gap-2 underline underline-offset-4">
        Read all reviews on Google <ExternalLink size={18} />
      </a>
    </div>
  </motion.div>
);

const InfoTab = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="grid md:grid-cols-2 gap-12"
  >
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-heading">Hours & Visit</h2>
        <div className="flex items-center gap-4 text-xl">
          <Clock className="text-terracotta" />
          <span>Daily: 12 pm – 11 pm</span>
        </div>
        <p className="bg-gold/10 text-gold-700 px-4 py-3 rounded-xl border border-gold/20 inline-block font-medium">
          <strong>Popular times:</strong> Usually busy at 4 pm, typical visit 1–2 hours
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-heading">Location</h3>
        <p className="flex items-center gap-4">
          <MapPin className="text-terracotta" />
          Ring Rd E, Accra, Ghana
        </p>
        <a 
          href="https://goo.gl/maps/ax9vD1YwV3u" 
          target="_blank" 
          rel="noreferrer"
          className="btn-secondary inline-block"
        >
          Get Directions on Maps
        </a>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-heading">Private Events</h3>
        <p className="opacity-80">Host your private dinner party with us – contact us directly for personalized arrangements.</p>
        <button className="btn-primary">Inquire About Events</button>
      </div>
    </div>

    <div className="space-y-6">
      <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg border-2 border-white">
        <img 
          src="/Lamb Chops.jpg" 
          alt="Image: interior Le Petit Oiseau detail" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-olive p-6 rounded-2xl text-cream text-center">
            <h4 className="font-heading text-xl mb-2">Delivery</h4>
            <p className="text-sm opacity-70 mb-4">Enjoy at home</p>
            <a href="https://bolt.eu/en-gh/food/" target="_blank" rel="noreferrer" className="text-gold font-bold hover:underline">Bolt Food</a>
        </div>
        <div className="bg-terracotta p-6 rounded-2xl text-cream text-center">
            <h4 className="font-heading text-xl mb-2">Call Us</h4>
            <p className="text-sm opacity-70 mb-4">+233 59 942 0024</p>
            <a href="tel:+233599420024" className="text-cream font-bold hover:underline">Phone</a>
        </div>
      </div>
    </div>
  </motion.div>
);

const GalleryTab = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const instagramPreviews = [
    '/Snail Bourguignon.jpg',
    '/Foie Gras on Agege Toast.jpg',
    '/Artisanal Pastries.jpg'
  ];

  const allImages = [...instagramPreviews, ...GALLERY_IMAGES];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((selectedIndex + 1) % allImages.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((selectedIndex - 1 + allImages.length) % allImages.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, allImages.length]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12"
    >
      {/* Lightbox / Zoom Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={allImages[selectedIndex]} 
                alt="Enlarged view" 
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl transition-all duration-300"
              />
              
              {/* Controls */}
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedIndex(null); }}
                className="absolute -top-16 right-0 text-white/60 hover:text-terracotta transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-[10px]"
              >
                Close <span className="p-2 bg-white/10 rounded-full">✕</span>
              </button>

              <div className="absolute inset-y-0 -left-4 -right-4 flex items-center justify-between pointer-events-none">
                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex((selectedIndex - 1 + allImages.length) % allImages.length); }}
                  className="pointer-events-auto p-4 bg-white/5 hover:bg-white/10 text-white rounded-full backdrop-blur-md transition-all group"
                  aria-label="Previous"
                >
                  <ChevronRight size={32} className="rotate-180 group-hover:text-gold" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex((selectedIndex + 1) % allImages.length); }}
                  className="pointer-events-auto p-4 bg-white/5 hover:bg-white/10 text-white rounded-full backdrop-blur-md transition-all group"
                  aria-label="Next"
                >
                  <ChevronRight size={32} className="group-hover:text-gold" />
                </button>
              </div>

              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">
                {selectedIndex + 1} / {allImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-olive/10">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-0.5">
              <div className="w-full h-full rounded-full bg-white p-0.5">
                <div className="w-full h-full rounded-full bg-olive/10 flex items-center justify-center">
                  <ChefHat className="text-olive" />
                </div>
              </div>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-bold text-lg text-olive">@lepetitoiseaugh</h3>
              <p className="text-olive/60 text-xs">Accra, Ghana</p>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <div className="font-bold text-xl text-olive">18.4K+</div>
              <p className="text-[10px] uppercase font-bold opacity-40">Followers</p>
            </div>
            <a href="https://www.instagram.com/lepetitoiseaugh" target="_blank" rel="noreferrer" className="btn-primary">
              Follow
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {instagramPreviews.map((src, i) => (
            <div 
              key={i} 
              className="aspect-square relative group cursor-zoom-in overflow-hidden rounded-xl shadow-[0_4px_15px_rgba(0,0,0,0.05)] border border-olive/5"
              onClick={() => setSelectedIndex(i)}
            >
              <img 
                src={src} 
                alt="Instagram preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] uppercase font-bold tracking-widest">
                <Instagram className="mb-2" size={24} />
                <span>View</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-xs italic opacity-40">Tag us #LePetitOiseauAccra</p>
      </div>

      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="h-[1px] bg-olive/10 flex-grow"></div>
          <h2 className="text-2xl md:text-3xl font-heading text-olive/80">The Gallery</h2>
          <div className="h-[1px] bg-olive/10 flex-grow"></div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((src, i) => (
            <motion.div 
              key={i}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(90, 107, 74, 0.15)"
              }}
              className="aspect-square rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(90, 107, 74, 0.08)] border border-white/60 cursor-zoom-in relative group bg-white"
              onClick={() => setSelectedIndex(i + instagramPreviews.length)}
            >
              <img src={src} alt="Gallery item" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="bg-white/90 px-5 py-2.5 rounded-full text-[10px] font-bold text-olive shadow-xl uppercase tracking-[0.2em] translate-y-4 group-hover:translate-y-0 transition-transform">
                  Expand Photo
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const renderContent = () => {
    switch (activeTab) {
      case 0: return <HomeTab />;
      case 1: return <MenuTab />;
      case 2: return <ReviewsTab />;
      case 3: return <InfoTab />;
      case 4: return <GalleryTab />;
      default: return <HomeTab />;
    }
  };

  return (
    <div className="min-h-screen bg-cream selection:bg-terracotta selection:text-cream">
      {/* Top Banner - Subtle refined line */}
      <div className="bg-olive/10 text-olive text-center py-2 text-[10px] uppercase tracking-[0.2em] font-bold border-b border-olive/5">
        New Seasonal Fusion Menu Available Now
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-12 pb-24 min-h-screen flex flex-col">
        
        {/* Artistic Header */}
        <header className="flex justify-between items-center md:items-end mb-12 md:mb-16 border-b border-olive/10 pb-6 md:pb-8 gap-6 md:gap-8">
          <div className="logo font-heading text-3xl md:text-5xl font-bold text-olive tracking-tighter">
            Le Petit Oiseau
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {TABS.map((tab, idx) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`tab-item ${activeTab === idx ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-3 text-olive hover:text-terracotta transition-colors z-[70] relative"
            aria-label="Menu"
          >
            {isMenuOpen ? <ChefHat size={32} /> : <MenuIcon size={32} />}
          </button>
        </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-olive/20 backdrop-blur-sm z-[55] md:hidden"
                onClick={() => setIsMenuOpen(false)}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-cream z-[60] md:hidden shadow-2xl p-12 flex flex-col justify-center gap-12"
              >
                <div className="space-y-8">
                  {TABS.map((tab, idx) => (
                    <motion.button
                      key={tab.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 + 0.2 }}
                      onClick={() => {
                        setActiveTab(idx);
                        setIsMenuOpen(false);
                      }}
                      className={`block font-heading text-3xl font-bold text-left transition-colors ${
                        activeTab === idx ? 'text-terracotta' : 'text-olive/60'
                      }`}
                    >
                      {tab.label}
                    </motion.button>
                  ))}
                </div>
                <div className="pt-12 border-t border-olive/10">
                  <p className="text-xs uppercase tracking-widest font-bold text-olive/40 mb-6 font-sans">Contact Us</p>
                  <div className="space-y-4">
                    <a href="tel:+233599420024" className="flex items-center gap-4 text-olive text-lg">
                      <Phone size={20} className="text-terracotta" />
                      <span>+233 59 942 0024</span>
                    </a>
                    <a href="https://www.instagram.com/lepetitoiseaugh" className="flex items-center gap-4 text-olive text-lg">
                      <Instagram size={20} className="text-terracotta" />
                      <span>@lepetitoiseaugh</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Dynamic Content Container */}
        <main className="flex-grow flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col flex-grow"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Footer */}
      <footer className="py-20 border-t border-olive/10 bg-white/40">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2 space-y-4">
                <h2 className="text-3xl font-heading text-terracotta">Le Petit Oiseau</h2>
                <p className="opacity-70 max-w-xs leading-relaxed">An Afro‑French culinary bridge in the heart of Accra, where tradition meets elegance.</p>
                <div className="flex gap-4 pt-4">
                    <a href="https://www.instagram.com/lepetitoiseaugh" target="_blank" rel="noreferrer" className="p-3 bg-olive text-cream rounded-full hover:bg-terracotta transition-colors"><Instagram size={20} /></a>
                    <a href="tel:+233599420024" className="p-3 bg-olive text-cream rounded-full hover:bg-terracotta transition-colors"><Phone size={20} /></a>
                </div>
            </div>
            <div className="space-y-4">
                <h4 className="font-bold text-olive text-lg uppercase tracking-wider">Quick Links</h4>
                <ul className="space-y-3 text-sm font-medium opacity-80">
                    <li><button onClick={() => { setActiveTab(1); window.scrollTo({top: 250, behavior: 'smooth'}); }} className="hover:text-terracotta transition-colors">View Menu</button></li>
                    <li><button onClick={() => { setActiveTab(2); window.scrollTo({top: 250, behavior: 'smooth'}); }} className="hover:text-terracotta transition-colors">Customer Reviews</button></li>
                    <li><button onClick={() => { setActiveTab(3); window.scrollTo({top: 250, behavior: 'smooth'}); }} className="hover:text-terracotta transition-colors">Restaurant Info</button></li>
                    <li><button onClick={() => { setActiveTab(4); window.scrollTo({top: 250, behavior: 'smooth'}); }} className="hover:text-terracotta transition-colors">Our Gallery</button></li>
                </ul>
            </div>
            <div className="space-y-4">
                <h4 className="font-bold text-olive text-lg uppercase tracking-wider">Visit Us</h4>
                <address className="not-italic text-sm leading-relaxed opacity-80">
                    Ring Rd E, Accra, Ghana<br />
                    Daily: 12 PM - 11 PM<br />
                    +233 59 942 0024
                </address>
            </div>
        </div>
        <div className="text-center mt-16 pt-8 border-t border-olive/5 text-xs opacity-40">
            © 2026 Le Petit Oiseau Accra. Crafted with care.
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, bottom: -20 }}
            animate={{ opacity: 1, bottom: 20 }}
            exit={{ opacity: 0, bottom: -20 }}
            onClick={scrollToTop}
            className="fixed right-6 p-4 bg-terracotta text-cream rounded-full shadow-2xl hover:bg-olive transition-colors z-50 focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label="Back to top"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
