import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dice5, 
  Star, 
  History, 
  Settings2, 
  ChevronRight, 
  UtensilsCrossed, 
  Leaf, 
  Waves, 
  Store, 
  Clock, 
  Banknote, 
  X,
  Heart
} from 'lucide-react';

interface Meal {
  name: string;
  desc: string;
  tags: string[];
  difficulty: string;
  cost: string;
  prepTime: string;
  ingredients: string;
  emoji: string;
  time?: string;
}

const CATEGORY_IMAGES: Record<string, string> = {
  breakfast: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800',
  lunch: 'https://images.unsplash.com/photo-1547524316-e58f005d5351?q=80&w=800',
  dinner: 'https://images.unsplash.com/photo-1534080564607-cc404a2c5aefe?q=80&w=800',
  snack: 'https://images.unsplash.com/photo-1601050690597-df056ecfce04?q=80&w=800',
  dessert: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=800',
  drink: 'https://images.unsplash.com/photo-1621263764490-0556f063e8b3?q=80&w=800'
};

const MEALS_DATA: Record<string, Meal[]> = {
  breakfast: [
    { name: 'Chai & Mandazi', desc: 'Sweet fried dough with Kenyan purple tea', tags: ['vegetarian', 'street'], difficulty: 'Easy', cost: 'Budget', prepTime: '15m', ingredients: 'Flour, sugar, yeast, milk, cardamom, tea leaves, ginger', emoji: '🍵' },
    { name: 'Mahamri', desc: 'Coconut & cardamom fried buns (coastal style)', tags: ['vegetarian', 'coastal'], difficulty: 'Medium', cost: 'Budget', prepTime: '45m', ingredients: 'Flour, coconut milk, cardamom, sugar, yeast', emoji: '🍪' },
    { name: 'Chapati & Omelette', desc: 'Soft layered flatbread with Spanish omelette', tags: ['vegetarian'], difficulty: 'Medium', cost: 'Budget', prepTime: '25m', ingredients: 'Wheat flour, vegetable oil, eggs, onions, tomatoes, bell peppers', emoji: '🍳' },
    { name: 'Uji (Porridge)', desc: 'Warm fermented millet or sorghum porridge', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '10m', ingredients: 'Fermented millet flour, lemon juice, sugar or honey, milk', emoji: '🥣' },
    { name: 'Bread & Avocado', desc: 'Simple bread with fresh Hass avocado', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '5m', ingredients: 'White or brown bread, ripe avocado, salt, black pepper, tomato slices', emoji: '🥑' },
    { name: 'Viazi vya Karai', desc: 'Battered and deep fried spicy potatoes', tags: ['vegetarian', 'street', 'coastal'], difficulty: 'Medium', cost: 'Budget', prepTime: '30m', ingredients: 'Potatoes, gram flour, turmeric, chili, tamarind sauce', emoji: '🍟' },
    { name: 'Kenyan Pancakes', desc: 'Thin crepes flavored with a hint of lemon and vanilla', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '15m', ingredients: 'Wheat flour, eggs, milk, vanilla extract, lemon zest, sugar', emoji: '🥞' },
    { name: 'Sweet Potatoes & Tea', desc: 'Boiled indigenous sweet potatoes with milky tea', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '20m', ingredients: 'Sweet potatoes, water, tea, milk, ginger', emoji: '🍠' },
  ],
  lunch: [
    { name: 'Ugali & Sukuma Wiki', desc: 'Maize meal with braised collard greens', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '20m', ingredients: 'White maize flour, kale (sukuma wiki), onions, tomatoes, oil', emoji: '🌾' },
    { name: 'Githeri', desc: 'Traditional Kikuyu corn and bean stew', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '40m', ingredients: 'Maize kernels, kidney beans, potatoes, onions, curry powder', emoji: '🍲' },
    { name: 'Nyama Choma', desc: 'Grilled goat or beef with kachumbari salad', tags: [], difficulty: 'Medium', cost: 'Moderate', prepTime: '50m', ingredients: 'Goat or beef rib, salt, tomatoes, onions, coriander, lemon', emoji: '🔥' },
    { name: 'Pilau Njeri', desc: 'One-pot spiced rice with meat and potatoes', tags: ['coastal'], difficulty: 'Medium', cost: 'Moderate', prepTime: '40m', ingredients: 'Basmati rice, beef, whole spices (cloves, cardamom, cinnamon), garlic', emoji: '🍚' },
    { name: 'Wali wa Nazi', desc: 'Fragrant coconut rice served with fish', tags: ['vegetarian', 'coastal'], difficulty: 'Easy', cost: 'Moderate', prepTime: '30m', ingredients: 'Rice, fresh coconut milk, salt, water', emoji: '🥥' },
    { name: 'Irio', desc: 'Mashed potatoes with corn, peas, and greens', tags: ['vegetarian'], difficulty: 'Medium', cost: 'Budget', prepTime: '35m', ingredients: 'Potatoes, maize, green peas, pumpkin leaves', emoji: '🥔' },
    { name: 'Mukimo', desc: 'Traditional mashed meal with maize, beans and pumpkin leaves', tags: ['vegetarian'], difficulty: 'Medium', cost: 'Budget', prepTime: '35m', ingredients: 'Maize, beans, potatoes, pumpkin leaves, salt', emoji: '🥣' },
    { name: 'Matoke', desc: 'Green highland banana stew with beef gravy', tags: [], difficulty: 'Medium', cost: 'Budget', prepTime: '45m', ingredients: 'Green bananas, beef cubes, onions, garlic, ginger, tomatoes', emoji: '🍌' },
    { name: 'Omena', desc: 'Fried Lake Victoria sardines with tomato gravy', tags: [], difficulty: 'Medium', cost: 'Budget', prepTime: '25m', ingredients: 'Dried omena, onions, tomatoes, chili, salt, little milk', emoji: '🐟' },
    { name: 'Fish Thuo', desc: 'Whole deep fried tilapia with kachumbari', tags: ['coastal'], difficulty: 'Medium', cost: 'Moderate', prepTime: '30m', ingredients: 'Whole Tilapia, vegetable oil, salt, lemon, onions, tomatoes', emoji: '🐟' },
  ],
  dinner: [
    { name: 'Ugali & Bean Stew', desc: 'Maize with spiced red bean and meat soup', tags: [], difficulty: 'Medium', cost: 'Budget', prepTime: '30m', ingredients: 'Maize flour, red kidney beans, beef, tomatoes, onions, dhania', emoji: '🍲' },
    { name: 'Nyama & Chapati', desc: 'Grilled beef stir-fry with soft layered flatbread', tags: [], difficulty: 'Medium', cost: 'Moderate', prepTime: '45m', ingredients: 'Beef strips, wheat flour, onions, capsicum, soy sauce', emoji: '🥩' },
    { name: 'Kuku Paka', desc: 'Coastal chicken char-grilled in coconut curry', tags: ['coastal'], difficulty: 'Hard', cost: 'Moderate', prepTime: '60m', ingredients: 'Chicken, coconut milk, ginger, garlic, turmeric, green chili', emoji: '🥘' },
    { name: 'Aliya', desc: 'Luo traditional smoked and dried beef', tags: [], difficulty: 'Hard', cost: 'Moderate', prepTime: '40m', ingredients: 'Smoked beef, onions, tomatoes, local greens', emoji: '💨' },
    { name: 'Biryani ya Kuku', desc: 'Swahili flavored rice with spicy chicken', tags: ['coastal'], difficulty: 'Hard', cost: 'Moderate', prepTime: '75m', ingredients: 'Rice, chicken, biryani masala, yogurt, fried onions, saffron', emoji: '✨' },
    { name: 'Beef Mchuzi', desc: 'A rich and thick Kenyan beef stew with vegetables', tags: [], difficulty: 'Medium', cost: 'Moderate', prepTime: '50m', ingredients: 'Beef chunks, potatoes, carrots, onions, tomatoes, royco, coriander', emoji: '🍲' },
    { name: 'Maharagwe ya Nazi', desc: 'Red beans slowed cooked in coconut milk', tags: ['vegetarian', 'coastal'], difficulty: 'Medium', cost: 'Budget', prepTime: '40m', ingredients: 'Kidney beans, coconut cream, onions, garlic, salt', emoji: '🥥' },
    { name: 'Kimnyet', desc: 'Maize meal served with traditional sour milk', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '20m', ingredients: 'Maize flour, water, fresh or sour milk', emoji: '🥣' },
  ],
  snack: [
    { name: 'Samosas', desc: 'Crispy pastries filled with spicy minced meat', tags: ['street'], difficulty: 'Hard', cost: 'Budget', prepTime: '60m', ingredients: 'Spring roll pastry, minced beef, onions, pilau masala, chili', emoji: '🥡' },
    { name: 'Bhajia', desc: 'Fried sliced potato fritters with gram flour', tags: ['vegetarian', 'street', 'coastal'], difficulty: 'Medium', cost: 'Budget', prepTime: '20m', ingredients: 'Potatoes, gram flour, coriander, turmeric, water', emoji: '🍟' },
    { name: 'Roasted Maize', desc: 'Street-style charred corn with lemon and chili', tags: ['vegetarian', 'street'], difficulty: 'Easy', cost: 'Budget', prepTime: '15m', ingredients: 'Fresh corn, lemon, salt, chili powder', emoji: '🌽' },
    { name: 'Mshikaki', desc: 'Skewered marinated meat grilled over hot coals', tags: ['street', 'coastal'], difficulty: 'Medium', cost: 'Moderate', prepTime: '40m', ingredients: 'Beef or goat chunks, garlic, ginger, pepper, barbecue sauce', emoji: '🔥' },
    { name: 'Chips Mwitu', desc: 'Authentic roadside deep fried potato fries', tags: ['vegetarian', 'street'], difficulty: 'Easy', cost: 'Budget', prepTime: '15m', ingredients: 'Potatoes, deep-frying oil, salt, ketchup', emoji: '🍟' },
    { name: 'Smokie Pasua', desc: 'Smoked street sausage split open and filled with kachumbari', tags: ['street'], difficulty: 'Easy', cost: 'Budget', prepTime: '5m', ingredients: 'Smokies, onions, tomatoes, coriander, chili, salt', emoji: '🌭' },
    { name: 'Mayai Pasua', desc: 'Boiled egg split open and stuffed with fresh kachumbari', tags: ['vegetarian', 'street'], difficulty: 'Easy', cost: 'Budget', prepTime: '10m', ingredients: 'Eggs, onions, tomatoes, coriander, chili, salt', emoji: '🥚' },
    { name: 'Mutura', desc: 'Kenyan traditional spiced sausage (the real deal)', tags: ['street'], difficulty: 'Hard', cost: 'Budget', prepTime: '90m', ingredients: 'Intestines, minced meat, blood, scallions, chili', emoji: '🍢' },
    { name: 'Kaimati', desc: 'Crunchy sweet fried dumplings in sticky syrup', tags: ['vegetarian', 'street', 'coastal'], difficulty: 'Medium', cost: 'Budget', prepTime: '30m', ingredients: 'Yeast, flour, sugar syrup, cardamom', emoji: '🍯' },
    { name: 'Mabuyu', desc: 'Flavor-coated Baobab seeds (sweets)', tags: ['vegetarian', 'street', 'coastal'], difficulty: 'Easy', cost: 'Budget', prepTime: '5m', ingredients: 'Baobab seeds, sugar, food color, chili', emoji: '🔴' },
  ],
  dessert: [
    { name: 'Kashata', desc: 'Sweet coconut and peanut brittle from the coast', tags: ['coastal', 'vegetarian', 'street'], difficulty: 'Medium', cost: 'Budget', prepTime: '20m', ingredients: 'Coconut, peanuts, sugar, cardamom, water', emoji: '🥜' },
    { name: 'Vitumbua', desc: 'Sweet fried rice cakes with a coconut aroma', tags: ['coastal', 'vegetarian', 'street'], difficulty: 'Hard', cost: 'Budget', prepTime: '40m', ingredients: 'Rice, coconut milk, sugar, yeast, cardamom', emoji: '🍚' },
    { name: 'Date Cake', desc: 'Rich and moist cake made with local dates', tags: ['coastal', 'vegetarian'], difficulty: 'Medium', cost: 'Moderate', prepTime: '60m', ingredients: 'Dates, flour, butter, sugar, eggs, walnuts', emoji: '🥮' },
    { name: 'Honeyed Fruits', desc: 'Local seasonal fruits drizzled with wild blossom honey', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '10m', ingredients: 'Mango, pineapple, watermelon, honey', emoji: '🍓' },
  ],
  drink: [
    { name: 'Tamarind Juice', desc: 'Refreshing chilled tamarind water with spice', tags: ['coastal', 'vegetarian', 'street'], difficulty: 'Easy', cost: 'Budget', prepTime: '15m', ingredients: 'Tamarind, sugar, water, cloves, ginger', emoji: '🍹' },
    { name: 'Kenyan Coffee', desc: 'Freshly brewed world-class Arabica coffee', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Moderate', prepTime: '10m', ingredients: 'Ground Kenyan coffee beans, hot water, milk, sugar', emoji: '☕' },
    { name: 'Dawa', desc: 'Honey, lemon and ginger tonic (The Medicine)', tags: ['vegetarian'], difficulty: 'Easy', cost: 'Moderate', prepTime: '10m', ingredients: 'Honey, lime, sugar, ginger stick', emoji: '🍯' },
    { name: 'Sugarcane Juice', desc: 'Freshly pressed sugarcane with ginger and lime', tags: ['street', 'vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '5m', ingredients: 'Raw sugarcane, lime, ginger', emoji: '🎋' },
    { name: 'Stoney Ginger Soda', desc: 'A potent and fizzy local ginger ale experience', tags: ['street', 'vegetarian'], difficulty: 'Easy', cost: 'Budget', prepTime: '2m', ingredients: 'Carbonated water, ginger extract, sugar', emoji: '🥤' },
  ]
};

export default function App() {
  const [currentMeal, setCurrentMeal] = useState<Meal | null>(null);
  const [mealTime, setMealTime] = useState('lunch');
  const [filters, setFilters] = useState({ vegetarian: false, coastal: false, street: false, budget: false });
  const [favorites, setFavorites] = useState<Meal[]>([]);
  const [history, setHistory] = useState<Meal[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wheelMeals, setWheelMeals] = useState<Meal[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [view, setView] = useState('randomizer');

  // Load favorites from localStorage if available
  useEffect(() => {
    const saved = localStorage.getItem('karibu-favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('karibu-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const getMealsByFilters = (mealArray: Meal[]) => {
    return mealArray.filter(meal => {
      if (filters.vegetarian && !meal.tags.includes('vegetarian')) return false;
      if (filters.coastal && !meal.tags.includes('coastal')) return false;
      if (filters.street && !meal.tags.includes('street')) return false;
      if (filters.budget && meal.cost !== 'Budget') return false;
      return true;
    });
  };

  const randomizeMeal = () => {
    const mealOptions = getMealsByFilters(MEALS_DATA[mealTime]);
    if (mealOptions.length === 0) return;

    setIsSpinning(true);
    
    // Select a subset or all for the wheel (max 8 for visual clarity)
    const segments = mealOptions.length > 8 
      ? [...mealOptions].sort(() => 0.5 - Math.random()).slice(0, 8)
      : mealOptions;
    
    setWheelMeals(segments);

    const winningIndex = Math.floor(Math.random() * segments.length);
    const winningMeal = segments[winningIndex];
    
    const degreesPerSegment = 360 / segments.length;
    const extraSpins = 5 * 360;
    // Align the winning segment to the top (270deg offset typically or relative to start)
    const finalRotation = rotation + extraSpins + (360 - (winningIndex * degreesPerSegment));
    
    setRotation(finalRotation);

    // Timing matches the wheel animation duration
    setTimeout(() => {
      setCurrentMeal(winningMeal);
      setHistory(prev => [{ ...winningMeal, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...prev.slice(0, 4)]);
      setIsSpinning(false);
    }, 2500);
  };

  const toggleFavorite = (meal: Meal) => {
    setFavorites(prev => 
      prev.find(f => f.name === meal.name) 
        ? prev.filter(f => f.name !== meal.name) 
        : [...prev, meal]
    );
  };

  const isFavorited = (mealName: string) => favorites.some(f => f.name === mealName);

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-lg">
        {/* Header */}
        <header className="mb-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-display font-bold text-emerald-800 tracking-tight"
          >
            Karibu Kitchen
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 mt-2"
          >
            Discover your next favorite Kenyan meal
          </motion.p>
        </header>

        {/* Navigation */}
        <nav className="flex gap-2 bg-white p-1 rounded-2xl shadow-sm border border-zinc-200 mb-8 overflow-hidden">
          {[
            { id: 'randomizer', icon: Dice5, label: 'Random' },
            { id: 'favorites', icon: Star, label: 'Favs' },
            { id: 'history', icon: History, label: 'Recent' }
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all font-medium ${
                view === id 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-zinc-500 hover:bg-zinc-100'
              }`}
            >
              <Icon size={18} />
              <span className="text-sm">{label}</span>
            </button>
          ))}
        </nav>

        <AnimatePresence mode="wait">
          {view === 'randomizer' && (
            <motion.div 
              key="randomizer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              {/* Meal Time Selector */}
              <div className="grid grid-cols-3 gap-2">
                {['breakfast', 'lunch', 'dinner', 'snack', 'dessert', 'drink'].map(time => (
                  <button
                    key={time}
                    onClick={() => {
                      setMealTime(time);
                      setCurrentMeal(null);
                    }}
                    className={`py-2 px-1 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                      mealTime === time 
                        ? 'bg-amber-100 text-amber-700 border-amber-300 shadow-sm' 
                        : 'bg-white text-zinc-400 border-zinc-200 hover:border-zinc-300'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>

              {/* Filters Toggle */}
              <div className="relative">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                    showFilters ? 'text-emerald-700' : 'text-zinc-500 hover:text-emerald-600'
                  }`}
                >
                  <Settings2 size={16} />
                  {showFilters ? 'Hide' : 'Show'} Filters
                  <ChevronRight size={14} className={`transition-transform ${showFilters ? 'rotate-90' : ''}`} />
                </button>

                <AnimatePresence>
                  {showFilters && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-white mt-3 rounded-2xl border border-zinc-200 shadow-sm"
                    >
                      <div className="p-4 grid grid-cols-2 gap-3">
                        {[
                          { id: 'vegetarian', icon: Leaf, label: 'Vegetarian', color: 'text-green-600', bgColor: 'bg-green-50/50', activeBg: 'bg-green-50', activeBorder: 'border-green-200' },
                          { id: 'coastal', icon: Waves, label: 'Coastal Swahili', color: 'text-blue-600', bgColor: 'bg-blue-50/50', activeBg: 'bg-blue-50', activeBorder: 'border-blue-200' },
                          { id: 'street', icon: Store, label: 'Street Food', color: 'text-orange-600', bgColor: 'bg-orange-50/50', activeBg: 'bg-orange-50', activeBorder: 'border-orange-200' },
                          { id: 'budget', icon: Banknote, label: 'Budget Friendly', color: 'text-emerald-600', bgColor: 'bg-emerald-50/50', activeBg: 'bg-emerald-50', activeBorder: 'border-emerald-200' }
                        ].map(({ id, icon: Icon, label, color, activeBg, activeBorder }) => {
                          const isActive = filters[id as keyof typeof filters];
                          return (
                            <label 
                              key={id} 
                              className={`flex flex-col items-center justify-center p-3 rounded-2xl border cursor-pointer transition-all gap-2 group ${
                                isActive 
                                  ? `${activeBg} ${activeBorder} shadow-sm ring-1 ring-emerald-500/20` 
                                  : 'bg-white border-zinc-100 hover:border-zinc-200'
                              }`}
                            >
                              <div className="relative">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform group-active:scale-95 ${isActive ? 'bg-white shadow-sm' : 'bg-zinc-50'}`}>
                                  <Icon size={20} className={color} />
                                </div>
                                <div className="absolute -top-1 -right-1">
                                  <input 
                                    type="checkbox" 
                                    className="peer h-4 w-4 appearance-none rounded-full border border-zinc-200 checked:bg-emerald-600 checked:border-emerald-600 transition-all cursor-pointer"
                                    checked={isActive}
                                    onChange={() => setFilters(f => ({ ...f, [id]: !f[id as keyof typeof filters] }))}
                                  />
                                  <div className="absolute opacity-0 peer-checked:opacity-100 text-white left-0.5 top-0.5 pointer-events-none scale-75">
                                    <UtensilsCrossed size={10} strokeWidth={4} />
                                  </div>
                                </div>
                              </div>
                              <span className={`text-[10px] font-bold uppercase tracking-wider text-center ${isActive ? 'text-zinc-900' : 'text-zinc-500'}`}>
                                {label}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Main Display Area */}
              <div className="min-h-[400px] flex flex-col items-center justify-center relative">
                <AnimatePresence mode="wait">
                  {currentMeal ? (
                    <motion.div 
                      key={currentMeal.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="w-full bg-white rounded-3xl shadow-2xl shadow-emerald-900/10 border border-zinc-100 overflow-hidden flex flex-col items-center text-center group"
                    >
                      {/* Image Header */}
                      <div className="w-full h-48 relative overflow-hidden group-hover:h-56 transition-all duration-700">
                        <img 
                          src={CATEGORY_IMAGES[mealTime]} 
                          className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                          <div className="text-6xl drop-shadow-lg group-hover:scale-110 transition-transform duration-500">{currentMeal.emoji}</div>
                        </div>
                        <motion.button
                          whileTap={{ scale: 0.8 }}
                          onClick={() => toggleFavorite(currentMeal)}
                          className={`absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center shadow-lg backdrop-blur-md transition-all ${
                            isFavorited(currentMeal.name) 
                              ? 'bg-rose-500 text-white' 
                              : 'bg-white/80 text-zinc-400 hover:text-rose-500'
                          }`}
                        >
                          <Heart size={24} fill={isFavorited(currentMeal.name) ? "currentColor" : "none"} />
                        </motion.button>
                      </div>

                      <div className="p-8 pt-4 w-full">
                        <h2 className="text-3xl font-display font-bold text-zinc-900 mb-2 leading-tight">
                          {currentMeal.name}
                        </h2>
                        <p className="text-zinc-500 mb-6 max-w-xs mx-auto text-sm">{currentMeal.desc}</p>

                        <div className="flex flex-wrap justify-center gap-2 mb-8">
                          {currentMeal.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 w-full gap-4 pt-6 border-t border-zinc-50">
                          <div className="flex flex-col items-center">
                            <UtensilsCrossed size={18} className="text-zinc-400 mb-1" />
                            <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-tighter">Level</span>
                            <span className="text-sm font-bold text-zinc-700">{currentMeal.difficulty}</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <Banknote size={18} className="text-zinc-400 mb-1" />
                            <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-tighter">Cost</span>
                            <span className="text-sm font-bold text-zinc-700">{currentMeal.cost}</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <Clock size={18} className="text-zinc-400 mb-1" />
                            <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-tighter">Time</span>
                            <span className="text-sm font-bold text-zinc-700">{currentMeal.prepTime}</span>
                          </div>
                        </div>

                        <div className="mt-8 bg-zinc-50 w-full p-4 rounded-2xl text-left border border-zinc-100">
                          <h3 className="text-xs font-bold text-zinc-400 uppercase mb-3 tracking-widest">Ingredients</h3>
                          <div className="flex flex-wrap gap-2">
                            {currentMeal.ingredients.split(', ').map((ing, i) => (
                              <span key={i} className="px-2.5 py-1 bg-white border border-zinc-200 rounded-lg text-xs font-medium text-zinc-600">
                                {ing}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button 
                          onClick={randomizeMeal}
                          disabled={isSpinning}
                          className="mt-8 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-600/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                        >
                          <Dice5 className={isSpinning ? "animate-spin" : ""} />
                          {isSpinning ? 'SPINNING...' : 'TRY ANOTHER'}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center w-full"
                    >
                      <div className="relative w-full h-64 rounded-3xl overflow-hidden mb-8 shadow-xl group">
                        <img 
                          src="https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=800" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20">
                             <UtensilsCrossed size={48} className="text-white animate-pulse" />
                          </div>
                        </div>
                      </div>

                      <h2 className="text-3xl font-display font-bold text-zinc-900 mb-3">Sikia Njaa?</h2>
                      <p className="text-zinc-500 mb-10 max-w-[280px] mx-auto text-sm leading-relaxed">
                        Discover the rich flavors of Kenya. Choose your meal type and start the wheel!
                      </p>
                      
                      <button 
                        onClick={randomizeMeal}
                        disabled={isSpinning}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-5 px-16 rounded-2xl shadow-xl shadow-emerald-600/30 active:scale-[0.98] transition-all flex items-center justify-center gap-4 mx-auto group"
                      >
                        <Dice5 className={isSpinning ? "animate-spin" : "group-hover:rotate-180 transition-transform duration-500"} />
                        ANZA KUSPIN
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {view === 'favorites' && (
            <motion.div 
              key="favorites"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-display font-bold text-zinc-800">Your Favorites</h2>
                <div className="h-px flex-1 bg-zinc-200 ml-4"></div>
              </div>

              {favorites.length > 0 ? (
                <div className="grid grid-cols-1 gap-3">
                  {favorites.map((meal, idx) => (
                    <motion.div 
                      key={meal.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm flex items-center gap-4 group"
                    >
                      <div className="text-3xl">{meal.emoji}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-zinc-900">{meal.name}</h3>
                        <p className="text-xs text-zinc-500 line-clamp-1">{meal.desc}</p>
                      </div>
                      <button 
                        onClick={() => toggleFavorite(meal)}
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                      >
                        <X size={18} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-zinc-200">
                  <Star size={40} className="mx-auto text-zinc-200 mb-4" />
                  <p className="text-zinc-500">No favorites saved yet.</p>
                  <button onClick={() => setView('randomizer')} className="text-emerald-600 font-bold text-sm mt-2 hover:underline">
                    Go discover some meals!
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {view === 'history' && (
            <motion.div 
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-display font-bold text-zinc-800">Recent Discoveries</h2>
                <div className="h-px flex-1 bg-zinc-200 ml-4"></div>
              </div>

              {history.length > 0 ? (
                <div className="space-y-3">
                  {history.map((meal, idx) => (
                    <motion.div 
                      key={`${meal.name}-${idx}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white p-4 rounded-full border border-zinc-200 shadow-sm flex items-center justify-between px-6"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{meal.emoji}</span>
                        <div>
                          <h3 className="font-bold text-zinc-800 text-sm leading-none">{meal.name}</h3>
                          <span className="text-[10px] text-zinc-400 font-medium">{meal.time}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleFavorite(meal)}
                        className={`transition-colors ${isFavorited(meal.name) ? 'text-rose-500' : 'text-zinc-300 hover:text-rose-500'}`}
                      >
                        <Heart size={18} fill={isFavorited(meal.name) ? "currentColor" : "none"} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-zinc-200">
                  <History size={40} className="mx-auto text-zinc-200 mb-4" />
                  <p className="text-zinc-500">Your history is empty.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="mt-auto pt-12 pb-4 text-center">
        <div className="flex items-center justify-center gap-2 text-zinc-400 grayscale opacity-50 mb-2">
          <div className="h-4 w-4 rounded-full bg-black"></div>
          <div className="h-4 w-4 rounded-full bg-red-600"></div>
          <div className="h-4 w-4 rounded-full bg-green-600"></div>
        </div>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center justify-center gap-1">
          Made with <Heart size={10} className="text-rose-400" fill="currentColor" /> for Kenyan Cuisine
        </p>
      </footer>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isSpinning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-900/95 backdrop-blur-md px-6"
          >
            {/* Wheel Container */}
            <div className="relative mb-12 flex items-center justify-center">
              {/* Pointer */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
                <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[24px] border-l-transparent border-r-transparent border-t-white drop-shadow-lg" />
              </div>

              {/* The Wheel */}
              <motion.div
                animate={{ rotate: rotation }}
                transition={{ duration: 2.5, ease: [0.12, 0, 0.39, 0] }} // Custom ease for natural spin decel
                className="w-72 h-72 rounded-full border-8 border-white bg-white relative overflow-hidden shadow-2xl flex items-center justify-center"
              >
                {/* Individual Segments */}
                {wheelMeals.length > 0 && wheelMeals.map((meal, i) => {
                  const angle = 360 / wheelMeals.length;
                  const colors = [
                    'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 
                    'bg-blue-500', 'bg-orange-500', 'bg-indigo-500',
                    'bg-teal-500', 'bg-yellow-500'
                  ];
                  
                  return (
                    <div
                      key={i}
                      className={`absolute w-full h-full origin-center flex flex-col items-center pt-8 ${colors[i % colors.length]}`}
                      style={{
                        clipPath: wheelMeals.length > 1 
                          ? `polygon(50% 50%, ${50 + 50 * Math.cos((Math.PI * (i * angle - angle/2 - 90)) / 180)}% ${50 + 50 * Math.sin((Math.PI * (i * angle - angle/2 - 90)) / 180)}%, ${50 + 50 * Math.cos((Math.PI * ((i + 1) * angle - angle/2 - 90)) / 180)}% ${50 + 50 * Math.sin((Math.PI * ((i + 1) * angle - angle/2 - 90)) / 180)}%)`
                          : 'none',
                        transform: `rotate(${i * angle}deg)`
                      }}
                    >
                      <div 
                        className="text-2xl mt-2 select-none"
                        style={{ transform: `rotate(${-i * angle}deg)` }} // Keep emoji upright if possible, but rotating looks more natural
                      >
                        {meal.emoji}
                      </div>
                    </div>
                  );
                })}
                
                {/* Center Cap */}
                <div className="absolute inset-0 m-auto w-12 h-12 bg-white rounded-full shadow-inner flex items-center justify-center z-10 border border-zinc-200">
                  <div className="w-2 h-2 bg-zinc-300 rounded-full" />
                </div>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <h2 className="text-white font-display font-bold text-4xl tracking-tight mb-2">
                Safarini...
              </h2>
              <p className="text-emerald-400 text-sm italic font-medium opacity-90 max-w-[200px] mx-auto">
                Picking the best of {mealTime} for you!
              </p>
            </motion.div>
            
            {/* Action text */}
            <div className="mt-12 text-zinc-500 text-[10px] font-bold uppercase tracking-widest animate-pulse">
              Spinning the kitchen wheel
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
