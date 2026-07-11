import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Star,
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Instagram,
  Facebook,
  ArrowUp,
  Menu as MenuIcon,
  ChevronRight,
  Sparkles,
  MessageSquare,
  Info,
  Image as ImageIcon,
  Utensils,
  Coffee,
  ShoppingBag,
  Users,
  Compass,
  CheckCircle,
  AlertTriangle,
  Flame,
  Droplet,
  PieChart,
  Tag
} from 'lucide-react';

// --- Constants ---

const TABS = [
  { id: 'home', label: 'Home', icon: Compass },
  { id: 'menu', label: 'Menu & Customize', icon: Utensils },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  { id: 'info', label: 'Info & Hours', icon: Info },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
];

const MENU_ITEMS = [
  // --- DRINKS ---
  // Shooters
  { name: 'Tequila', section: 'Shooters', category: 'Drinks', price: 'Ghc30', description: 'Premium shot of white tequila.' },

  // Local Shots
  { name: 'Alomo', section: 'Local Shots', category: 'Drinks', price: 'Ghc10', description: 'Traditional Ghanaian herbal bitters shot.' },
  { name: 'Mandingo', section: 'Local Shots', category: 'Drinks', price: 'Ghc10', description: 'Popular local spiced aphrodisiac bitters.' },
  { name: 'Lime cordial', section: 'Local Shots', category: 'Drinks', price: 'Ghc5', description: 'Sweet, tangy citrus shot.' },

  // House Special Shot
  { name: 'Spiked punch', section: 'House Special Shot', category: 'Drinks', price: 'Ghc20', description: 'ChopShop secret recipe fruit punch with a local spirit twist.' },

  // Shots
  { name: 'Red label', section: 'Shots', category: 'Drinks', price: 'Ghc35', description: 'Johnnie Walker Red Label scotch whisky.' },
  { name: 'Black label', section: 'Shots', category: 'Drinks', price: 'Ghc40', description: 'Johnnie Walker Black Label premium 12-year blended scotch.' },
  { name: 'Remy Martin', section: 'Shots', category: 'Drinks', price: 'Ghc55', description: 'Fine Champagne Cognac shot.' },
  { name: 'Hennessy', section: 'Shots', category: 'Drinks', price: 'Ghc50', description: 'Classic Hennessy Very Special Cognac.' },
  { name: 'Campari', section: 'Shots', category: 'Drinks', price: 'Ghc25', description: 'Vibrant red Italian bitter infusion shot.' },
  { name: 'Gordon gin', section: 'Shots', category: 'Drinks', price: 'Ghc30', description: 'Gordon\'s London Dry Gin shot.' },

  // Soft Drinks
  { name: 'Coke', section: 'Soft Drinks', category: 'Drinks', price: 'Ghc20', description: 'Chilled classic Coca-Cola.' },
  { name: 'Fanta', section: 'Soft Drinks', category: 'Drinks', price: 'Ghc20', description: 'Chilled sparkling Fanta Orange.' },
  { name: 'Malt', section: 'Soft Drinks', category: 'Drinks', price: 'Ghc25', description: 'Nutritious non-alcoholic brewed malt beverage.' },
  { name: 'Sprite', section: 'Soft Drinks', category: 'Drinks', price: 'Ghc20', description: 'Crisp lemon-lime carbonated soft drink.' },
  { name: 'Bissap', section: 'Soft Drinks', category: 'Drinks', price: 'Ghc30', description: 'Traditional house-brewed sweet hibiscus tea with spices.' },
  { name: 'Pineapple Juice', section: 'Soft Drinks', category: 'Drinks', price: 'Ghc50', description: '100% natural freshly squeezed pineapple juice.' },
  { name: 'Water', section: 'Soft Drinks', category: 'Drinks', price: 'Ghc10', description: 'Chilled bottled mineral water.' },

  // Ciders & Beers
  { name: 'Guinness', section: 'Ciders & Beers', category: 'Drinks', price: 'Ghc25', description: 'Rich, dark Guinness Foreign Extra Stout.' },
  { name: 'Palm Wine', section: 'Ciders & Beers', category: 'Drinks', price: 'Ghc20', description: 'Freshly tapped sweet local palm wine.' },
  { name: 'Club', section: 'Ciders & Beers', category: 'Drinks', price: 'Ghc25', description: 'Ghana\'s premium lager beer.' },
  { name: 'Smirnoff', section: 'Ciders & Beers', category: 'Drinks', price: 'Ghc20', description: 'Refreshing Smirnoff Ice malt beverage.' },

  // Milkshake
  { name: 'Vanilla Milkshake', section: 'Milkshakes', category: 'Drinks', price: 'Ghc50', description: 'Thick, creamy milkshake made with real vanilla bean ice cream.' },
  { name: 'Chocolate milkshake', section: 'Milkshakes', category: 'Drinks', price: 'Ghc50', description: 'Rich Belgian chocolate blended with creamy whole milk.' },
  { name: 'Strawberry milkshake', section: 'Milkshakes', category: 'Drinks', price: 'Ghc50', description: 'Sweet summer strawberry ice cream shake.' },

  // Organic Smoothies
  { name: 'Mango Delight', section: 'Organic Smoothies', category: 'Drinks', price: 'Ghc60', description: 'Fresh tropical mango blended with banana and organic greek yogurt.' },
  { name: 'Cinna Coco', section: 'Organic Smoothies', category: 'Drinks', price: 'Ghc60', description: 'Natural coconut milk, cinnamon, honey, and oat flakes.' },
  { name: 'Twinkle Berry', section: 'Organic Smoothies', category: 'Drinks', price: 'Ghc60', description: 'Mixed blueberries, strawberries, and local wild honey.' },

  // Cocktails
  { name: 'Bar Addict', section: 'Cocktails', category: 'Drinks', price: 'Ghc80', description: 'A bold mix of pineapple juice, Amaretto, premium whiskey, and Peche liqueur.' },
  { name: 'Long island', section: 'Cocktails', category: 'Drinks', price: 'Ghc90', description: 'The classic punch: Rum, vodka, triple sec, gin, and tequila with cola.' },
  { name: 'Sex on the beach', section: 'Cocktails', category: 'Drinks', price: 'Ghc70', description: 'Fruity mix of vodka, orange juice, and sweet cranberry juice.' },
  { name: 'Old fashion', section: 'Cocktails', category: 'Drinks', price: 'Ghc80', description: 'Timeless recipe with whiskey, sugar, and aromatic Angostura bitters.' },
  { name: 'Jagerbomb', section: 'Cocktails', category: 'Drinks', price: 'Ghc80', description: 'A shot of Jagermeister dropped into a cold energy drink.' },

  // Non Alcoholic Cocktails
  { name: 'Virgin colada', section: 'Non-Alcoholic Cocktails', category: 'Drinks', price: 'Ghc55', description: 'Creamy blend of fresh milk, pineapple juice, and coconut syrup.' },
  { name: 'Virgin mojito', section: 'Non-Alcoholic Cocktails', category: 'Drinks', price: 'Ghc55', description: 'Crushed mint leaves, fresh lime juice, simple syrup, topped with soda.' },
  { name: 'Mint lemonade', section: 'Non-Alcoholic Cocktails', category: 'Drinks', price: 'Ghc55', description: 'Refreshing home-style lemonade infused with garden mint.' },
  { name: 'Mint and lime', section: 'Non-Alcoholic Cocktails', category: 'Drinks', price: 'Ghc55', description: 'A light, sparkling zesty citrus tonic.' },
  { name: 'Organic tigernut', section: 'Non-Alcoholic Cocktails', category: 'Drinks', price: 'Ghc60', description: 'Traditional healthy beverage of blended tigernuts, fresh milk, and spicy ginger.' },

  // --- FOOD ---
  // Starters
  { name: 'Spring Rolls', section: 'Starters', category: 'Food', price: 'Ghc40', description: 'Golden crispy rolls packed with spiced garden vegetables.' },
  { name: 'Chicken Wings', section: 'Starters', category: 'Food', price: 'Ghc75', description: 'Crispy fried wings tossed in your choice of sweet glaze or hot chili.' },
  { name: 'Spicy Beef Suya', section: 'Starters', category: 'Food', price: 'Ghc90', description: 'Tender beef strips seasoned with spicy peanut kuli-kuli spices and grilled.' },

  // Afro Pies
  { name: 'Fish Pie', section: 'Afro Pies', category: 'Food', price: 'Ghc25', description: 'Flaky baked pastry filled with rich, seasoned minced fish.' },
  { name: 'Beef Pie', section: 'Afro Pies', category: 'Food', price: 'Ghc25', description: 'Savory pastry stuffed with herb-spiced lean ground beef.' },
  { name: 'Chicken and Mushroom Pie', section: 'Afro Pies', category: 'Food', price: 'Ghc30', description: 'Tender chicken cubes and wild mushrooms in creamy gravy inside flaky pastry.' },
  { name: 'Beef Pie & Pineapple Juice Combo', section: 'Afro Pies', category: 'Food', price: 'Ghc70', description: 'Savory beef pie paired with a chilled glass of fresh pineapple juice.' },
  { name: 'Chicken Pie & Pineapple Juice Combo', section: 'Afro Pies', category: 'Food', price: 'Ghc70', description: 'Flaky chicken pie served with a chilled glass of fresh pineapple juice.' },
  { name: 'Fish Pie & Pineapple Juice Combo', section: 'Afro Pies', category: 'Food', price: 'Ghc70', description: 'Traditional fish pie paired with a chilled glass of fresh pineapple juice.' },
  { name: 'Chicken/Mushroom Pie & Juice Combo', section: 'Afro Pies', category: 'Food', price: 'Ghc75', description: 'Rich chicken-mushroom pie served with your choice of fresh juice.' },

  // Salad
  { name: 'Chicken Salad', section: 'Salads', category: 'Food', price: 'Ghc95', description: 'Crisp green leaves, sweet peppers, red onions, and tomatoes topped with grilled chicken breast and fresh flatbread.' },
  { name: 'Tuna & Olives Salad', section: 'Salads', category: 'Food', price: 'Ghc95', description: 'Flaked tuna, fresh salad greens, onions, and sweet peppers topped with chopped black olives.' },

  // Sides
  { name: 'Ghana Jollof', section: 'Sides', category: 'Food', price: 'Ghc35', description: 'Spicy, tomato-stewed rice packed with signature West African flavors.' },
  { name: 'Vegetable Friedrice', section: 'Sides', category: 'Food', price: 'Ghc30', description: 'Fragrant wok-fried rice tossed with fresh carrots, peas, and green onions.' },
  { name: 'Garifortor', section: 'Sides', category: 'Food', price: 'Ghc35', description: 'Traditional seasoned damp gari (cassava grits) mixed with onions and egg.' },
  { name: 'Yam Chips', section: 'Sides', category: 'Food', price: 'Ghc35', description: 'Crispy deep-fried sweet white yam chunks.', image: '/Truffle Yam Fries.jpg' },
  { name: 'Steamed Rice', section: 'Sides', category: 'Food', price: 'Ghc30', description: 'Fluffy, long-grain white jasmine rice.' },
  { name: 'French Fries', section: 'Sides', category: 'Food', price: 'Ghc0', description: 'Golden, crispy potato fries (Complimentary with selected mains).' },
  { name: 'Sweet Plantain', section: 'Sides', category: 'Food', price: 'Ghc35', description: 'Sweet, caramelized fried ripe plantain slices.', image: '/Spiced Plantain Chips.jpg' },

  // Tomato Basil Gravy (TBG) Options
  { name: 'Steamed Rice / Yam & Chicken in TBG', section: 'Tomato Basil Gravy (TBG) Options', category: 'Food', price: 'Ghc125', description: 'Choice of steamed rice or boiled yam with tender chicken simmered in rich Tomato Basil Gravy.' },
  { name: 'Steamed Rice / Yam & Pork in TBG', section: 'Tomato Basil Gravy (TBG) Options', category: 'Food', price: 'Ghc140', description: 'Choice of steamed rice or boiled yam with seasoned pork pieces cooked in rich Tomato Basil Gravy.' },
  { name: 'Steamed Rice / Yam & Goat in TBG', section: 'Tomato Basil Gravy (TBG) Options', category: 'Food', price: 'Ghc140', description: 'Choice of steamed rice or boiled yam with succulent goat meat cooked in rich Tomato Basil Gravy.' },
  { name: 'Steamed Rice / Yam & Beef in TBG', section: 'Tomato Basil Gravy (TBG) Options', category: 'Food', price: 'Ghc140', description: 'Choice of steamed rice or boiled yam with lean beef cuts simmered in rich Tomato Basil Gravy.' },
  { name: 'Steamed Rice / Yam & Fish in TBG', section: 'Tomato Basil Gravy (TBG) Options', category: 'Food', price: 'Ghc140', description: 'Choice of steamed rice or boiled yam with tender fish fillet stewed in rich Tomato Basil Gravy.' },

  // Seafood Options
  { name: 'Octopus & Shrimp Mix Jollof', section: 'Seafood Options', category: 'Food', price: 'Ghc180', description: 'Our premium Ghana Jollof stir-fried with fresh octopus and juicy shrimp.' },
  { name: 'Octopus & Shrimp Mix Friedrice', section: 'Seafood Options', category: 'Food', price: 'Ghc180', description: 'Wok-tossed green vegetable fried rice loaded with sautéed octopus and shrimp.' },
  { name: 'Octopus & Shrimp Mix Noodle', section: 'Seafood Options', category: 'Food', price: 'Ghc180', description: 'Sautéed egg noodles tossed with fresh octopus, shrimp, and spring vegetables.' },

  // Specials
  { name: 'Banku & Fresh Tilapia / Snail Oiless Okro', section: 'Specials', category: 'Food', price: 'Ghc120', description: 'Fermented corn/cassava dough served with fresh tilapia or snails in oil-free okra soup.' },
  { name: 'Banku & Grilled Tilapia', section: 'Specials', category: 'Food', price: 'Ghc250', description: 'Soft banku served with a large spiced, grilled tilapia, fresh ground pepper, and onions.' },
  { name: 'Tolobeef & Angwamo', section: 'Specials', category: 'Food', price: 'Ghc100', description: 'Fragrant local oil rice (Angwamo) served with fried salted dried beef (Tolobeef) and hot pepper.' },
  { name: 'Tolobeef Jollof / Sweet Plantain & Omelette', section: 'Specials', category: 'Food', price: 'Ghc100', description: 'Savory salted beef Jollof rice served with sweet fried plantain and a fresh omelette.' },
  { name: 'Yam & Smoked Mackerel in Garden Egg Stew', section: 'Specials', category: 'Food', price: 'Ghc120', description: 'Boiled sweet white yams paired with rich garden egg (eggplant) stew with flaked smoked mackerel.' },
  { name: 'Garifortor and Tilapia', section: 'Specials', category: 'Food', price: 'Ghc250', description: 'A hearty serving of traditional Garifortor paired with seasoned, crispy tilapia.' },
  { name: 'Sea Food, Okro and Banku', section: 'Specials', category: 'Food', price: 'Ghc200', description: 'Assorted shrimp and octopus in traditional rich okra soup, served with soft banku.' },
  { name: 'Goat Meat, Okro and Banku', section: 'Specials', category: 'Food', price: 'Ghc140', description: 'Tender goat meat cooked in thick savory okra soup, served with soft banku.' },
  { name: 'Chicken, Okro and Banku', section: 'Specials', category: 'Food', price: 'Ghc120', description: 'Juicy chicken in rich West African okra soup, served with soft banku.' },
  { name: 'Sea Food, Friedrice and Goat Meat Platter', section: 'Specials', category: 'Food', price: 'Ghc280', description: 'A ultimate sharing feast of mixed seafood fried rice and spicy peppered goat meat.' },
  { name: 'Goat Assorted Jollof', section: 'Specials', category: 'Food', price: 'Ghc130', description: 'Signature Ghana Jollof cooked and topped with tender assorted cuts of goat meat.' },

  // Proteins
  { name: 'Grilled Chicken', section: 'Proteins', category: 'Food', price: 'Ghc75', description: 'Flame-grilled quarter chicken marinated in local herbs.' },
  { name: 'Spicy/BBQ Pork', section: 'Proteins', category: 'Food', price: 'Ghc85', description: 'Tender local pork ribs tossed in your choice of spicy green pepper or sweet BBQ sauce.' },
  { name: 'Peppered Goat', section: 'Proteins', category: 'Food', price: 'Ghc90', description: 'Chewy, delicious fried goat meat sautéed with fiery local chili and onions.' },
  { name: 'Spicy Wings', section: 'Proteins', category: 'Food', price: 'Ghc75', description: 'Crispy fried wings tossed in our signature hot pepper sauce.' },
  { name: 'Spicy Beef', section: 'Proteins', category: 'Food', price: 'Ghc90', description: 'Lean beef strips seasoned, fried, and tossed in spicy bell pepper sauce.' },
  { name: 'Grilled Tilapia', section: 'Proteins', category: 'Food', price: 'Ghc230', description: 'Whole river tilapia seasoned, marinated, and charcoal-grilled to order.' },
  { name: 'Deep Fried Fish', section: 'Proteins', category: 'Food', price: 'Ghc100', description: 'Crispy golden fried fish steak served with fresh pepper sauce.' },
  { name: 'Spicy Octopus & Shrimp', section: 'Proteins', category: 'Food', price: 'Ghc150', description: 'Fresh local octopus and shrimp sautéed in hot garlic butter sauce.' },

  // Sauces
  { name: 'Chicken Sauce & Jollof/FriedRice', section: 'Sauces', category: 'Food', price: 'Ghc125', description: 'Stir-fried vegetable chicken sauce served with your choice of Jollof or Fried Rice.' },
  { name: 'Beef Sauce & Jollof/FriedRice', section: 'Sauces', category: 'Food', price: 'Ghc135', description: 'Savory stir-fried beef and green pepper sauce served with Jollof or Fried Rice.' },
  { name: 'Pork Sauce & Jollof/FriedRice', section: 'Sauces', category: 'Food', price: 'Ghc135', description: 'Spiced pork stir-fry in vegetable oyster sauce served with Jollof or Fried Rice.' },
  { name: 'Goat Sauce & Jollof/FriedRice', section: 'Sauces', category: 'Food', price: 'Ghc130', description: 'Slow-cooked goat meat and bell pepper sauce served with Jollof or Fried Rice.' },
  { name: 'Vegetable Fish Sauce & Jollof/Friedrice', section: 'Sauces', category: 'Food', price: 'Ghc125', description: 'Rich fish fillet and mixed garden vegetable sauce served with Jollof or Fried Rice.' },
  { name: 'Chicken Curry Sauce & Coconut Rice', section: 'Sauces', category: 'Food', price: 'Ghc125', description: 'Mild yellow chicken curry with potatoes, served with aromatic coconut-infused jasmine rice.' },
  { name: 'Goat Curry Sauce & Coconut Rice', section: 'Sauces', category: 'Food', price: 'Ghc125', description: 'Tender goat meat slow-cooked in coconut-curry sauce, served with coconut rice.' },
  { name: 'Fried Rice and Shrimp Sauce', section: 'Sauces', category: 'Food', price: 'Ghc130', description: 'Fragrant fried rice served alongside a savory Chinese-style shrimp stir-fry sauce.' },

  // Chicken / Beef Assorted Options
  { name: 'Chicken / Beef Assorted Friedrice', section: 'Chicken / Beef Assorted Options', category: 'Food', price: 'Ghc140', description: 'Vegetable fried rice stir-fried with diced chicken and beef pieces.' },
  { name: 'Chicken / Beef Assorted Jollof', section: 'Chicken / Beef Assorted Options', category: 'Food', price: 'Ghc140', description: 'Ghana Jollof rice loaded with a mix of chopped chicken and beef.' },
  { name: 'Chicken / Beef Assorted Noodles', section: 'Chicken / Beef Assorted Options', category: 'Food', price: 'Ghc140', description: 'Wok-tossed noodles packed with mixed vegetables, chicken, and beef.' },
  { name: 'Chicken / Beef Assorted Vegetable Rice', section: 'Chicken / Beef Assorted Options', category: 'Food', price: 'Ghc140', description: 'Healthy jasmine rice steamed with assorted garden vegetables, chicken, and beef.' },

  // Pork Assorted Options
  { name: 'Assorted Pork Friedrice', section: 'Pork Assorted Options', category: 'Food', price: 'Ghc140', description: 'Green vegetable fried rice cooked with tender cubes of seasoned pork.' },
  { name: 'Assorted Pork Jollof', section: 'Pork Assorted Options', category: 'Food', price: 'Ghc140', description: 'Flavorful Jollof rice mixed with tender sautéed pork chunks.' },
  { name: 'Assorted Pork Noodles', section: 'Pork Assorted Options', category: 'Food', price: 'Ghc140', description: 'Chinese-style stir-fried wheat noodles tossed with pork and green cabbage.' },

  // Extras
  { name: 'Snail', section: 'Extras', category: 'Food', price: 'Ghc30', description: 'One piece of tender, slow-stewed local snail.', image: '/Snail Bourguignon.jpg' },
  { name: 'Crab', section: 'Extras', category: 'Food', price: 'Ghc20', description: 'Single piece of fresh local sea crab.' },
  { name: 'Wele', section: 'Extras', category: 'Food', price: 'Ghc15', description: 'Extra portion of soft, spiced local cow skin.' },
  { name: 'Oiless Okro Only', section: 'Extras', category: 'Food', price: 'Ghc100', description: 'A large bowl of our popular healthy, oil-free okra soup.' },
  { name: 'Garden Egg Stew Only', section: 'Extras', category: 'Food', price: 'Ghc100', description: 'A large portion of rich, traditional eggplant/garden egg stew.' },
  { name: 'Portion of Goat', section: 'Extras', category: 'Food', price: 'Ghc90', description: 'Side plate of our slow-cooked, tender goat meat.' },
  { name: 'Okro Tilapia', section: 'Extras', category: 'Food', price: 'Ghc70', description: 'A serving of Tilapia pieces simmered in okra sauce.' },
  { name: 'Tolobeef', section: 'Extras', category: 'Food', price: 'Ghc20', description: 'Side portion of fried local salted cured beef.' }
];

const REVIEWS = [
  {
    author: 'Asifa Salam',
    rating: 5,
    relativeTime: 'a month ago',
    text: 'The best part about this place is that it\'s open 24/7. Whether it\'s a late-night craving after a night out in Osu or an early breakfast, ChopShop always delivers. The quality remains top-notch regardless...',
  },
  {
    author: 'Juliet Hatt',
    rating: 1,
    relativeTime: '2 months ago',
    text: 'We went all the way to Chopshop in Osu only to find out that it had permanently closed, even though Google still showed it as open. We ended up wasting time and...',
    ownerResponse: 'Hi Juliet, we sincerely apologize for the experience! We had a temporary closure for a major kitchen upgrade and renovation. We officially reopened and confirmed our 24/7 operation with Google 4 weeks ago. We hope you will give us another chance!'
  },
  {
    author: 'Kate Yarmy',
    rating: 5,
    relativeTime: '2 months ago',
    text: 'Customer service is top notch. They handled my order professionally and everything was exactly as requested.',
  }
];

const GALLERY_IMAGES = [
  { src: '/logo.jpg', title: 'ChopShop Logo' },
  { src: '/specials.jpg', title: 'ChopShop Local Specials' },
  { src: '/organic smoothie.jpg', title: 'Healthy Smoothies' },
  { src: '/proteins.jpg', title: 'Flame-Grilled Proteins' },
  { src: '/seafood.jpg', title: 'Seafood Rice & Noodles' },
  { src: '/salad.jpg', title: 'Fresh Personalized Salad' }
];

// --- Sub-components ---

const WhatsAppIcon = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    fill="currentColor" 
    viewBox="0 0 24 24" 
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const HomeTab = ({ scrollToMenu }: { scrollToMenu: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="relative flex flex-col flex-grow"
  >
    <div className="grid lg:grid-cols-[1fr,1fr] gap-8 lg:gap-16 items-center mb-16 md:mb-24">
      <div className="hero-content space-y-6 md:space-y-8 text-center lg:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-soft-mint text-primary-green text-xs font-bold uppercase tracking-wider">
          <Sparkles size={14} className="text-accent-orange animate-pulse" />
          Confirmed 24 Hours Open
        </div>
        <h1 className="text-5xl md:text-7xl font-heading font-black text-primary-green leading-[1.1] tracking-tight">
          Healthy. <span className="text-accent-orange">Affordable.</span> Personalized.
        </h1>
        <p className="tagline text-xl md:text-2xl font-sans text-primary-green/80 font-medium">
          Freshly prepared local dishes, tailormade for you.
        </p>

        <div className="flex items-center justify-center lg:justify-start gap-4">
          <div className="flex text-gold text-lg md:text-xl">
            <Star fill="#FFB703" className="text-gold" size={18} />
            <Star fill="#FFB703" className="text-gold" size={18} />
            <Star fill="#FFB703" className="text-gold" size={18} />
            <Star fill="#FFB703" className="text-gold" size={18} />
            <Star fill="#FFB703" className="text-gold" size={18} />
          </div>
          <span className="font-extrabold text-primary-green">3.9</span>
          <span className="text-slate-500 text-sm">(7 verified Google reviews)</span>
        </div>

        <p className="text-sm md:text-base leading-relaxed text-slate-600 max-w-lg mx-auto lg:mx-0">
          ChopShop Osu aims to provide healthy, affordable, and personalized meals just for you. Whether you want to eat in, take out, or hang out with friends, we are open 24 hours a day to satisfy your cravings.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 pt-2">
          <button
            onClick={scrollToMenu}
            className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 group"
          >
            Explore Customize Menu
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a 
            href="https://wa.me/233560802184" 
            target="_blank" 
            rel="noreferrer" 
            className="w-full sm:w-auto px-6 py-3.5 rounded-[12px] bg-[#25D366] hover:bg-[#20BA5A] text-white font-heading text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <WhatsAppIcon size={16} />
            WhatsApp Order
          </a>
          <a href="tel:+233560802184" className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2">
            <Phone size={16} />
            Call to Order
          </a>
        </div>
      </div>

      <div className="hero-visual-arch relative h-[380px] md:h-[460px] group border-4 border-white shadow-xl">
        <img
          src="/chopshop_hero.png"
          alt="Premium Ghana Jollof Combo"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-green/90 via-primary-green/40 to-transparent p-8 text-white">
          <p className="text-xs font-bold text-accent-orange uppercase tracking-widest mb-1">Signature Dish</p>
          <h3 className="font-heading text-2xl font-bold">Ghana Jollof & Grilled Chicken Platter</h3>
          <p className="text-xs text-white/80 mt-1">Sustainably sourced, fresh local ingredients prepared daily.</p>
        </div>
      </div>
    </div>

    {/* Info Strip */}
    <div className="bg-white/70 backdrop-blur-md px-6 md:px-12 py-6 md:py-8 rounded-3xl shadow-[0_15px_40px_rgba(27,67,50,0.05)] border border-primary-green/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
      <div className="space-y-1">
        <span className="text-[10px] uppercase font-extrabold tracking-widest text-primary-green/50 flex items-center gap-1"><MapPin size={12} /> Address</span>
        <span className="block text-sm md:text-base font-bold text-primary-green">Oxford St, Accra, Ghana</span>
      </div>
      <div className="space-y-1">
        <span className="text-[10px] uppercase font-extrabold tracking-widest text-primary-green/50 flex items-center gap-1"><Phone size={12} /> Phone</span>
        <a href="tel:+233560802184" className="block text-sm md:text-base font-bold text-accent-orange hover:underline">+233 56 080 2184</a>
      </div>
      <div className="space-y-1">
        <span className="text-[10px] uppercase font-extrabold tracking-widest text-primary-green/50 flex items-center gap-1"><Clock size={12} /> Hours</span>
        <div className="flex flex-col">
          <span className="text-sm md:text-base font-bold text-green-700 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
            Open 24 Hours
          </span>
          <span className="text-[10px] text-slate-400">Confirmed 4 weeks ago</span>
        </div>
      </div>
      <div className="space-y-1 lg:text-right">
        <span className="text-[10px] uppercase font-extrabold tracking-widest text-primary-green/50 flex items-center lg:justify-end gap-1"><Sparkles size={12} /> Dining Style</span>
        <span className="block text-sm md:text-base font-bold text-primary-green">Eat In • Take Away • delivery</span>
      </div>
    </div>
  </motion.div>
);

const MenuSectionBlock: React.FC<{ sectionName: string; items: any[]; bannerImage: string; icon: React.ReactNode }> = ({ sectionName, items, bannerImage, icon }) => {
  return (
    <div id={sectionName.toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="space-y-6 scroll-mt-36">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-primary-green/10 pb-4">
        {icon}
        <h3 className="text-2xl font-heading font-black text-primary-green">{sectionName}</h3>
      </div>

      {/* Split Row Grid with small picture */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left: General Banner Image (Small size) */}
        <div className="relative w-full lg:w-[200px] h-36 lg:h-[200px] rounded-2xl overflow-hidden border border-primary-green/5 shadow-sm lg:sticky lg:top-48 z-10 bg-soft-mint/15 flex-shrink-0">
          <img
            src={bannerImage}
            alt={`${sectionName} banner`}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-green/90 via-transparent to-transparent flex items-end p-4">
            <span className="font-heading text-xs font-bold text-white uppercase tracking-wider">{sectionName}</span>
          </div>
        </div>

        {/* Right: 2-column grid of items */}
        <div className="grid sm:grid-cols-2 gap-4 flex-grow w-full">
          {items.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-5 border border-primary-green/5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h4 className="font-heading font-extrabold text-primary-green text-base leading-tight">
                    {item.name}
                  </h4>
                  <span className="font-extrabold text-red-600 whitespace-nowrap text-base">
                    {item.price}
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <CheckCircle size={10} className="text-green-500" /> Customized
                </span>
                <span className="text-accent-orange hover:underline cursor-pointer">Personalize</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SECTION_CONFIG: { [key: string]: { banner: string; icon: React.ReactNode } } = {
  'Starters': { banner: '/chopshop_appetizers.png', icon: <Flame className="text-red-500" size={24} /> },
  'Afro Pies': { banner: '/afro pies.jpg', icon: <PieChart className="text-amber-600" size={24} /> },
  'Salads': { banner: '/salad.jpg', icon: <Sparkles className="text-emerald-500" size={24} /> },
  'Sides': { banner: '/specials.jpg', icon: <Tag className="text-slate-400" size={24} /> },
  'Tomato Basil Gravy (TBG) Options': { banner: '/tomato basil gravy.jpg', icon: <Utensils className="text-primary-green" size={24} /> },
  'Seafood Options': { banner: '/seafood.jpg', icon: <Sparkles className="text-cyan-500" size={24} /> },
  'Specials': { banner: '/specials.jpg', icon: <Sparkles className="text-purple-500" size={24} /> },
  'Proteins': { banner: '/proteins.jpg', icon: <Utensils className="text-primary-green" size={24} /> },
  'Sauces': { banner: '/sauces.jpg', icon: <Utensils className="text-primary-green" size={24} /> },
  'Chicken / Beef Assorted Options': { banner: '/beef assorted.jpg', icon: <Utensils className="text-primary-green" size={24} /> },
  'Pork Assorted Options': { banner: '/pork assorted.jpg', icon: <Utensils className="text-primary-green" size={24} /> },
  'Extras': { banner: '/extras.jpg', icon: <Tag className="text-slate-400" size={24} /> },
  'Shooters': { banner: '/shooters.jpg', icon: <Flame className="text-orange-500" size={24} /> },
  'Local Shots': { banner: '/local shots.jpg', icon: <Droplet className="text-blue-500" size={24} /> },
  'House Special Shot': { banner: '/house special shot.jpg', icon: <Flame className="text-orange-500" size={24} /> },
  'Shots': { banner: '/shots.jpg', icon: <Flame className="text-orange-500" size={24} /> },
  'Soft Drinks': { banner: '/soft drinks.jpg', icon: <Droplet className="text-blue-500" size={24} /> },
  'Ciders & Beers': { banner: '/beers.jpg', icon: <Droplet className="text-green-600" size={24} /> },
  'Milkshakes': { banner: '/milkshake.jpg', icon: <Coffee className="text-amber-500" size={24} /> },
  'Organic Smoothies': { banner: '/organic smoothie.jpg', icon: <Sparkles className="text-yellow-500" size={24} /> },
  'Cocktails': { banner: '/cocktails.jpg', icon: <Flame className="text-orange-500" size={24} /> },
  'Non-Alcoholic Cocktails': { banner: '/nonalcoholic cocktail.jpg', icon: <Droplet className="text-teal-500" size={24} /> },
};

const FOOD_SECTIONS = [
  'Starters',
  'Afro Pies',
  'Salads',
  'Sides',
  'Tomato Basil Gravy (TBG) Options',
  'Seafood Options',
  'Specials',
  'Proteins',
  'Sauces',
  'Chicken / Beef Assorted Options',
  'Pork Assorted Options',
  'Extras'
];

const DRINKS_SECTIONS = [
  'Shooters',
  'Local Shots',
  'House Special Shot',
  'Shots',
  'Soft Drinks',
  'Ciders & Beers',
  'Milkshakes',
  'Organic Smoothies',
  'Cocktails',
  'Non-Alcoholic Cocktails'
];

const MenuTab = () => {
  return (
    <div className="space-y-24">
      {/* Food Menu Header */}
      <div>
        <div className="bg-primary-green text-white px-8 py-5 rounded-2xl flex items-center gap-3 shadow-md mb-12">
          <span className="text-3xl">🍳</span>
          <div>
            <h2 className="text-2xl font-heading font-black tracking-tight">Food Menu</h2>
            <p className="text-xs text-white/70 font-medium mt-0.5">Healthy, personalized & cooked fresh daily</p>
          </div>
        </div>
        <div className="space-y-16">
          {FOOD_SECTIONS.map(sectionName => {
            const items = MENU_ITEMS.filter(item => item.section === sectionName);
            const config = SECTION_CONFIG[sectionName] || {
              banner: '/specials.jpg',
              icon: <Utensils className="text-primary-green" size={24} />
            };

            return (
              <MenuSectionBlock
                key={sectionName}
                sectionName={sectionName}
                items={items}
                bannerImage={config.banner}
                icon={config.icon}
              />
            );
          })}
        </div>
      </div>

      {/* Drinks Menu Header */}
      <div className="pt-16 border-t border-primary-green/10">
        <div className="bg-primary-green text-white px-8 py-5 rounded-2xl flex items-center gap-3 shadow-md mb-12">
          <span className="text-3xl">🥤</span>
          <div>
            <h2 className="text-2xl font-heading font-black tracking-tight">Drinks & Beverages</h2>
            <p className="text-xs text-white/70 font-medium mt-0.5">Shots, local drinks, fresh juices & signature cocktails</p>
          </div>
        </div>
        <div className="space-y-16">
          {DRINKS_SECTIONS.map(sectionName => {
            const items = MENU_ITEMS.filter(item => item.section === sectionName);
            const config = SECTION_CONFIG[sectionName] || {
              banner: '/shots.jpg',
              icon: <Utensils className="text-primary-green" size={24} />
            };

            return (
              <MenuSectionBlock
                key={sectionName}
                sectionName={sectionName}
                items={items}
                bannerImage={config.banner}
                icon={config.icon}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ReviewsTab = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="space-y-12"
  >
    {/* Aggregate Rating */}
    <div className="bg-white rounded-3xl p-8 border border-primary-green/5 shadow-sm text-center max-w-lg mx-auto space-y-4">
      <div className="text-6xl font-heading font-black text-primary-green">3.9</div>
      <div className="flex justify-center text-gold">
        <Star fill="#FFB703" className="text-gold" size={28} />
        <Star fill="#FFB703" className="text-gold" size={28} />
        <Star fill="#FFB703" className="text-gold" size={28} />
        <Star fill="#FFB703" className="text-gold opacity-40" size={28} />
        <Star className="text-slate-200" size={28} />
      </div>
      <p className="text-slate-500 text-sm font-semibold">Average rating based on 7 verified customer reviews</p>
      <div className="pt-2 flex justify-center gap-6 text-xs text-slate-400 font-medium">
        <span className="flex items-center gap-1"><CheckCircle size={14} className="text-green-500" /> Authenticated</span>
        <span className="flex items-center gap-1"><Clock size={14} className="text-blue-500" /> Real-time Update</span>
      </div>
    </div>

    {/* Reviews Grid */}
    <div className="grid md:grid-cols-3 gap-8">
      {REVIEWS.map((review, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-white p-6 rounded-3xl shadow-sm border border-primary-green/5 relative flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-heading font-bold text-primary-green text-lg">{review.author}</h4>
                <span className="text-[10px] text-slate-400 font-medium">{review.relativeTime}</span>
              </div>
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < review.rating ? "#FFB703" : "none"}
                    className={i < review.rating ? "text-gold" : "text-slate-200"}
                  />
                ))}
              </div>
            </div>

            <p className="text-sm italic leading-relaxed text-slate-600 mb-6">
              "{review.text}"
            </p>
          </div>

          {/* Special Owner Response for Juliet Hatt's Review */}
          {review.ownerResponse ? (
            <div className="mt-4 p-4 rounded-2xl bg-orange-50 border border-orange-100 space-y-1.5">
              <div className="flex items-center gap-1.5 text-accent-orange text-[10px] font-black uppercase tracking-wider">
                <AlertTriangle size={12} />
                Response from ChopShop Ghana:
              </div>
              <p className="text-xs text-orange-950 font-medium leading-relaxed">
                {review.ownerResponse}
              </p>
            </div>
          ) : (
            <div className="text-xs font-bold text-accent-orange uppercase tracking-widest">— Verified Guest</div>
          )}
        </motion.div>
      ))}
    </div>

    <div className="text-center">
      <a
        href="https://facebook.com/chopshopgh"
        target="_blank"
        rel="noreferrer"
        className="text-primary-green hover:text-accent-orange font-bold flex items-center justify-center gap-2 underline underline-offset-4"
      >
        Check our community page on Facebook <ExternalLink size={16} />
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
        <h2 className="text-3xl font-heading font-bold text-primary-green">Hours & Verification</h2>
        <div className="flex items-center gap-4 text-xl">
          <Clock className="text-accent-orange" />
          <span className="font-bold text-primary-green">Open 24 hours daily</span>
        </div>

        <div className="p-4 rounded-2xl bg-green-50 border border-green-100 flex gap-3">
          <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-green-950">Hours Confirmed by Business</h4>
            <p className="text-xs text-green-800 mt-0.5">Operating hours were officially updated and confirmed in Google Business registry 4 weeks ago.</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-heading font-bold text-primary-green">Our Concept</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-primary-green/5 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-soft-mint flex items-center justify-center mx-auto text-primary-green font-bold text-lg">🥗</div>
            <h4 className="text-xs font-bold text-primary-green">Healthy Meals</h4>
            <p className="text-[10px] text-slate-400">Nutrient-rich local options</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-primary-green/5 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-soft-mint flex items-center justify-center mx-auto text-primary-green font-bold text-lg">💳</div>
            <h4 className="text-xs font-bold text-primary-green">Affordable</h4>
            <p className="text-[10px] text-slate-400">Value packed portions</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-primary-green/5 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-soft-mint flex items-center justify-center mx-auto text-primary-green font-bold text-lg">🤝</div>
            <h4 className="text-xs font-bold text-primary-green">Eat with Friends</h4>
            <p className="text-[10px] text-slate-400">Perfect hangout setup</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-heading font-bold text-primary-green">Location & Directions</h3>
        <p className="flex items-center gap-4 text-slate-600">
          <MapPin className="text-accent-orange flex-shrink-0" />
          Oxford St, Accra, Ghana
        </p>
        <a
          href="https://maps.google.com/?q=ChopShop+Oxford+St+Accra"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary inline-flex items-center justify-center gap-2"
        >
          Open in Google Maps <ExternalLink size={14} />
        </a>
      </div>
    </div>

    <div className="space-y-6">
      <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-lg border-2 border-white relative group">
        <img
          src="/chopshop_hero.png"
          alt="Premium Ghana Jollof Combo"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-primary-green p-6 rounded-3xl text-white text-center flex flex-col justify-between">
          <div>
            <h4 className="font-heading text-lg font-bold mb-2">Check Facebook</h4>
            <p className="text-xs text-white/70 mb-4">Join our community of over 4.8K+ followers</p>
          </div>
          <a
            href="https://facebook.com/chopshopgh"
            target="_blank"
            rel="noreferrer"
            className="text-accent-orange font-bold hover:underline flex items-center justify-center gap-1 text-sm cursor-pointer"
          >
            <Facebook size={14} /> Facebook Page
          </a>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-primary-green/5 text-center flex flex-col justify-between">
          <div>
            <h4 className="font-heading text-lg font-bold text-primary-green mb-2">Quick Contact</h4>
            <p className="text-xs text-slate-400 mb-4">Phone support & delivery orders</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <a
              href="tel:+233560802184"
              className="text-primary-green font-bold hover:underline flex items-center justify-center gap-1 text-sm cursor-pointer"
            >
              <Phone size={14} className="text-accent-orange" /> +233 56 080 2184
            </a>
            <a
              href="https://wa.me/233560802184"
              target="_blank"
              rel="noreferrer"
              className="text-[#25D366] font-extrabold hover:underline flex items-center justify-center gap-1.5 text-sm cursor-pointer"
            >
              <WhatsAppIcon size={14} /> WhatsApp Chat
            </a>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const GalleryTab = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((selectedIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12"
    >
      {/* Lightbox Modal */}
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
              className="relative max-w-4xl w-full max-h-[80vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY_IMAGES[selectedIndex].src}
                alt={GALLERY_IMAGES[selectedIndex].title}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
              />

              <button
                onClick={(e) => { e.stopPropagation(); setSelectedIndex(null); }}
                className="absolute -top-16 right-0 text-white/70 hover:text-accent-orange transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-xs"
              >
                Close <span className="p-2 bg-white/10 rounded-full">✕</span>
              </button>

              <div className="absolute inset-y-0 -left-4 -right-4 flex items-center justify-between pointer-events-none">
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex((selectedIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length); }}
                  className="pointer-events-auto p-4 bg-white/5 hover:bg-white/10 text-white rounded-full backdrop-blur-md transition-all cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronRight size={24} className="rotate-180" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length); }}
                  className="pointer-events-auto p-4 bg-white/5 hover:bg-white/10 text-white rounded-full backdrop-blur-md transition-all cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center text-white space-y-1">
                <h4 className="font-heading text-lg font-bold">{GALLERY_IMAGES[selectedIndex].title}</h4>
                <p className="text-[10px] uppercase tracking-widest text-white/50">{selectedIndex + 1} / {GALLERY_IMAGES.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {GALLERY_IMAGES.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className="aspect-square rounded-3xl overflow-hidden shadow-md border-4 border-white cursor-zoom-in relative group bg-white"
            onClick={() => setSelectedIndex(i)}
          >
            <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-center p-4">
              <span className="font-heading font-bold text-lg mb-1">{img.title}</span>
              <span className="text-[10px] uppercase tracking-wider text-accent-orange font-bold">Zoom Photo</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 140; // Banner + Header heights combined
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPosition = elRect - bodyRect;
      const offsetPosition = elPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      const sections = ['home', 'menu', 'reviews', 'info', 'gallery'];
      const scrollPosition = window.scrollY + 200; // threshold offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-cream bg-grid-lines text-text-dark font-sans selection:bg-accent-orange selection:text-white">
      {/* Top Banner */}
      <div className="bg-primary-green text-white text-center py-2 text-[10px] uppercase tracking-[0.2em] font-bold border-b border-primary-green/10 flex items-center justify-center gap-2 sticky top-0 z-50">
        <span className="h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
        Healthy, Affordable & Personalized Meals 24/7 in Osu
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-12 pb-24 min-h-screen flex flex-col">

        {/* Header */}
        <header className="flex justify-between items-center md:items-end mb-12 md:mb-16 border-b border-primary-green/10 pb-6 md:pb-8 gap-6 md:gap-8 sticky top-[32px] bg-cream/90 backdrop-blur-md z-40 py-4 -mx-4 px-4">
          <div
            onClick={() => scrollToSection('home')}
            className="logo flex items-center gap-3 cursor-pointer select-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-white border border-primary-green/10 shadow-sm flex items-center justify-center overflow-hidden">
              <img src="/logo.jpg" alt="ChopShop Logo" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <span className="font-heading text-2xl md:text-3xl font-black text-primary-green tracking-tight">
                ChopShop<span className="text-accent-orange"> Osu</span>
              </span>
              <span className="block text-[8px] uppercase tracking-[0.3em] font-bold text-slate-400">Ghana</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`tab-item ${activeSection === tab.id ? 'active' : ''} cursor-pointer`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Mobile Navigation Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-xl border border-primary-green/10 text-primary-green hover:text-accent-orange transition-colors z-[70] relative cursor-pointer"
            aria-label="Toggle navigation"
          >
            <MenuIcon size={24} />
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
                className="fixed inset-0 bg-primary-green/20 backdrop-blur-sm z-[55] md:hidden"
                onClick={() => setIsMenuOpen(false)}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-cream z-[60] md:hidden shadow-2xl p-8 flex flex-col justify-between"
              >
                <div className="space-y-8 pt-16">
                  {TABS.map((tab, idx) => (
                    <motion.button
                      key={tab.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => {
                        scrollToSection(tab.id);
                      }}
                      className={`flex items-center gap-3 font-heading text-2xl font-bold text-left transition-colors cursor-pointer ${activeSection === tab.id ? 'text-accent-orange' : 'text-primary-green/60'
                        }`}
                    >
                      <tab.icon size={20} className={activeSection === tab.id ? 'text-accent-orange' : 'text-primary-green/40'} />
                      {tab.label}
                    </motion.button>
                  ))}
                </div>

                <div className="pt-8 border-t border-primary-green/10 space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-extrabold text-primary-green/40 mb-3">Order Now</p>
                    <a href="tel:+233560802184" className="flex items-center gap-3 text-primary-green font-bold text-base hover:underline">
                      <Phone size={18} className="text-accent-orange" />
                      <span>+233 56 080 2184</span>
                    </a>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-extrabold text-primary-green/40 mb-3">Our Socials</p>
                    <a href="https://facebook.com/chopshopgh" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-primary-green font-bold text-base hover:underline">
                      <Facebook size={18} className="text-accent-orange" />
                      <span>@chopshopgh</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Continuous Sections Stack */}
        <main className="flex-grow flex flex-col space-y-24 md:space-y-36">
          <section id="home" className="scroll-mt-36">
            <HomeTab scrollToMenu={() => scrollToSection('menu')} />
          </section>

          <section id="menu" className="scroll-mt-36 space-y-8">
            <div className="flex items-center gap-4 border-b border-primary-green/10 pb-6">
              <h2 className="text-4xl font-heading font-black text-primary-green">Customize Menu</h2>
              <div className="flex-grow h-[1px] bg-primary-green/5"></div>
              <span className="text-accent-orange font-bold italic text-sm tracking-wider uppercase">ChopShop Ghana</span>
            </div>
            <MenuTab />
          </section>

          <section id="reviews" className="scroll-mt-36 space-y-8">
            <div className="flex items-center gap-4 border-b border-primary-green/10 pb-6">
              <h2 className="text-4xl font-heading font-black text-primary-green">Guest Reviews</h2>
              <div className="flex-grow h-[1px] bg-primary-green/5"></div>
              <span className="text-accent-orange font-bold italic text-sm tracking-wider uppercase">ChopShop Ghana</span>
            </div>
            <ReviewsTab />
          </section>

          <section id="info" className="scroll-mt-36 space-y-8">
            <div className="flex items-center gap-4 border-b border-primary-green/10 pb-6">
              <h2 className="text-4xl font-heading font-black text-primary-green">Hours & Location</h2>
              <div className="flex-grow h-[1px] bg-primary-green/5"></div>
              <span className="text-accent-orange font-bold italic text-sm tracking-wider uppercase">ChopShop Ghana</span>
            </div>
            <InfoTab />
          </section>

          <section id="gallery" className="scroll-mt-36 space-y-8">
            <div className="flex items-center gap-4 border-b border-primary-green/10 pb-6">
              <h2 className="text-4xl font-heading font-black text-primary-green">Media Gallery</h2>
              <div className="flex-grow h-[1px] bg-primary-green/5"></div>
              <span className="text-accent-orange font-bold italic text-sm tracking-wider uppercase">ChopShop Ghana</span>
            </div>
            <GalleryTab />
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer className="py-16 border-t border-primary-green/10 bg-white/40">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-primary-green/5 shadow-inner flex items-center justify-center overflow-hidden">
                <img src="/logo.jpg" alt="ChopShop Logo" className="w-8 h-8 object-contain" />
              </div>
              <h2 className="text-2xl font-heading font-black text-primary-green">ChopShop Osu</h2>
            </div>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed">Providing fresh, healthy, affordable, and personalized meals in Osu, Accra. Eat in, take out, or order delivery 24/7.</p>
            <div className="flex gap-3 pt-2">
              <a href="https://facebook.com/chopshopgh" target="_blank" rel="noreferrer" className="p-2.5 bg-primary-green text-white rounded-xl hover:bg-accent-orange transition-colors"><Facebook size={18} /></a>
              <a href="https://wa.me/233560802184" target="_blank" rel="noreferrer" className="p-2.5 bg-[#25D366] text-white rounded-xl hover:bg-accent-orange transition-colors"><WhatsAppIcon size={18} /></a>
              <a href="tel:+233560802184" className="p-2.5 bg-primary-green text-white rounded-xl hover:bg-accent-orange transition-colors"><Phone size={18} /></a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-primary-green text-base uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm font-semibold text-slate-600">
              <li><button onClick={() => scrollToSection('menu')} className="hover:text-accent-orange transition-colors cursor-pointer text-left">Customize Menu</button></li>
              <li><button onClick={() => scrollToSection('reviews')} className="hover:text-accent-orange transition-colors cursor-pointer text-left">Guest Reviews</button></li>
              <li><button onClick={() => scrollToSection('info')} className="hover:text-accent-orange transition-colors cursor-pointer text-left">Hours & Support</button></li>
              <li><button onClick={() => scrollToSection('gallery')} className="hover:text-accent-orange transition-colors cursor-pointer text-left">Media Gallery</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-primary-green text-base uppercase tracking-wider">Address & Contact</h4>
            <address className="not-italic text-sm leading-relaxed text-slate-600 space-y-1">
              <p className="font-bold">Oxford St, Accra, Ghana</p>
              <p>Open 24 Hours Daily</p>
              <a href="tel:+233560802184" className="block text-accent-orange font-bold hover:underline">+233 56 080 2184</a>
            </address>
          </div>
        </div>
        <div className="text-center mt-12 pt-8 border-t border-primary-green/5 text-xs text-slate-400 font-medium">
          © 2026 ChopShop Ghana (ChopShop Osu). All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/233560802184"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 p-4 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20BA5A] transition-all z-50 cursor-pointer flex items-center justify-center hover:scale-110"
        aria-label="Order on WhatsApp"
      >
        <WhatsAppIcon size={24} />
      </a>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, bottom: -20 }}
            animate={{ opacity: 1, bottom: 90 }}
            exit={{ opacity: 0, bottom: -20 }}
            onClick={scrollToTop}
            className="fixed right-6 p-4 bg-accent-orange text-white rounded-full shadow-2xl hover:bg-primary-green transition-all z-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-orange"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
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
