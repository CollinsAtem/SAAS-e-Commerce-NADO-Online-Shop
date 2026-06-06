export type CategoryProduct = {
  id: number
  name: string
  tagline: string
  price: string
  priceVal: number
  badge: string | null
  image: string
  alt: string
  subcategory: string
  brand: string
  rating: number
}

export type CategoryMeta = {
  id: string
  label: string
  heroImage: string
  heroTitle: string
  heroTagline: string
  subcategories: Array<{ label: string; count: number }>
  brands: string[]
}

export const categoryMeta: CategoryMeta[] = [
  {
    id: 'electronics',
    label: 'Electronics',
    heroImage: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600&q=80&auto=format&fit=crop',
    heroTitle: 'Premium Electronics',
    heroTagline: 'Precision-engineered devices for the discerning tech enthusiast.',
    subcategories: [
      { label: 'All', count: 8 },
      { label: 'Smartphones', count: 2 },
      { label: 'Headphones', count: 2 },
      { label: 'Speakers', count: 1 },
      { label: 'Wearables', count: 2 },
      { label: 'Computing', count: 1 },
    ],
    brands: ['NADO', 'Apple', 'Samsung', 'Sony'],
  },
  {
    id: 'beauty',
    label: 'Beauty',
    heroImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600&q=80&auto=format&fit=crop',
    heroTitle: 'Beauty & Wellness',
    heroTagline: 'Natural ingredients, refined rituals for the modern individual.',
    subcategories: [
      { label: 'All', count: 8 },
      { label: 'Skincare', count: 3 },
      { label: 'Fragrance', count: 2 },
      { label: 'Hair Care', count: 1 },
      { label: 'Makeup', count: 1 },
      { label: 'Body Care', count: 1 },
    ],
    brands: ['NADO', 'Tatcha', 'Fenty', "L'Oréal"],
  },
  {
    id: 'household',
    label: 'Household Devices',
    heroImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80&auto=format&fit=crop',
    heroTitle: 'Household Devices',
    heroTagline: 'Elevate everyday living with thoughtful home technology.',
    subcategories: [
      { label: 'All', count: 8 },
      { label: 'Kitchen', count: 3 },
      { label: 'Living Room', count: 2 },
      { label: 'Smart Home', count: 2 },
      { label: 'Bedroom', count: 1 },
    ],
    brands: ['Philips', 'Dyson', 'Breville', 'Nespresso'],
  },
  {
    id: 'fashion',
    label: 'Fashion & Accessories',
    heroImage: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80&auto=format&fit=crop',
    heroTitle: 'Fashion & Accessories',
    heroTagline: 'Where African heritage meets contemporary precision.',
    subcategories: [
      { label: 'All', count: 8 },
      { label: 'Outerwear', count: 2 },
      { label: 'Tops', count: 2 },
      { label: 'Watches', count: 1 },
      { label: 'Bags', count: 2 },
      { label: 'Accessories', count: 1 },
    ],
    brands: ['NADO', 'Hermès', 'Gucci', 'Local Craft'],
  },
]

export const categoryProducts: Record<string, CategoryProduct[]> = {
  electronics: [
    { id: 1,  name: 'Aura Buds Pro',      tagline: 'Acoustic purity, reimagined.',           price: '179 000 FCFA', priceVal: 179000, badge: 'New',  image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop', alt: 'White wireless earbuds',    subcategory: 'Headphones',  brand: 'NADO',    rating: 5 },
    { id: 2,  name: 'Chronos Timepiece',  tagline: 'Heritage meets digital precision.',      price: '499 000 FCFA', priceVal: 499000, badge: null,   image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop', alt: 'Luxury watch',             subcategory: 'Wearables',   brand: 'NADO',    rating: 5 },
    { id: 3,  name: 'Resonance Over-Ear', tagline: 'Studio-grade immersion.',                price: '329 000 FCFA', priceVal: 329000, badge: null,   image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop', alt: 'Premium headphones',       subcategory: 'Headphones',  brand: 'NADO',    rating: 4 },
    { id: 4,  name: 'Éclat Speaker',      tagline: 'Sound as art, art as sound.',            price: '119 000 FCFA', priceVal: 119000, badge: 'Sale', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80&auto=format&fit=crop', alt: 'Premium wireless speaker', subcategory: 'Speakers',    brand: 'NADO',    rating: 4 },
    { id: 5,  name: 'Nova Smartphone',    tagline: 'Precision for the modern visionary.',    price: '649 000 FCFA', priceVal: 649000, badge: 'Hot',  image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80&auto=format&fit=crop', alt: 'Sleek premium smartphone', subcategory: 'Smartphones', brand: 'NADO',    rating: 5 },
    { id: 6,  name: 'LumiTab Pro',        tagline: 'Your portable creative canvas.',         price: '459 000 FCFA', priceVal: 459000, badge: 'New',  image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80&auto=format&fit=crop', alt: 'Slim tablet on table',     subcategory: 'Computing',   brand: 'Apple',   rating: 4 },
    { id: 7,  name: 'Apex Laptop',        tagline: 'Performance without compromise.',        price: '1 290 000 FCFA', priceVal: 1290000, badge: null, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80&auto=format&fit=crop', alt: 'Ultra-thin laptop',      subcategory: 'Computing',   brand: 'Apple',   rating: 5 },
    { id: 8,  name: 'Pulse Smart Band',   tagline: 'Wellness worn with discretion.',         price: '89 000 FCFA',  priceVal: 89000,  badge: null,   image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80&auto=format&fit=crop', alt: 'Minimalist smart band',   subcategory: 'Wearables',   brand: 'Samsung', rating: 4 },
  ],
  beauty: [
    { id: 9,  name: 'Lumière Serum',      tagline: 'Radiance distilled in a dropper.',       price: '89 000 FCFA',  priceVal: 89000,  badge: 'New',  image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80&auto=format&fit=crop', alt: 'Luxury face serum',        subcategory: 'Skincare',   brand: 'NADO',    rating: 5 },
    { id: 10, name: 'Oud Noir Parfum',    tagline: 'An ode to West African dusk.',           price: '145 000 FCFA', priceVal: 145000, badge: null,   image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=800&q=80&auto=format&fit=crop', alt: 'Luxury perfume bottle',    subcategory: 'Fragrance',  brand: 'NADO',    rating: 5 },
    { id: 11, name: 'Velvet Moisturiser', tagline: 'Silk-touch hydration barrier.',          price: '62 000 FCFA',  priceVal: 62000,  badge: null,   image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80&auto=format&fit=crop', alt: 'Moisturiser glass jar',    subcategory: 'Skincare',   brand: 'Tatcha',  rating: 4 },
    { id: 12, name: 'Rose Lip Butter',    tagline: 'Natural colour, lasting care.',          price: '28 000 FCFA',  priceVal: 28000,  badge: 'Sale', image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2263?w=800&q=80&auto=format&fit=crop', alt: 'Lip butter tubes',         subcategory: 'Makeup',     brand: 'Fenty',   rating: 4 },
    { id: 13, name: 'Glow Face Mask',     tagline: 'Deep purifying in 15 minutes.',          price: '34 000 FCFA',  priceVal: 34000,  badge: null,   image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80&auto=format&fit=crop', alt: 'Clay face mask jar',       subcategory: 'Skincare',   brand: "L'Oréal", rating: 4 },
    { id: 14, name: 'Argan Hair Oil',     tagline: 'Moroccan gold for your strands.',        price: '47 000 FCFA',  priceVal: 47000,  badge: 'New',  image: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800&q=80&auto=format&fit=crop', alt: 'Hair oil amber bottle',    subcategory: 'Hair Care',  brand: 'NADO',    rating: 5 },
    { id: 15, name: 'Shea Body Butter',   tagline: 'Raw shea, cloud-soft texture.',          price: '39 000 FCFA',  priceVal: 39000,  badge: null,   image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80&auto=format&fit=crop', alt: 'Body butter container',    subcategory: 'Body Care',  brand: 'NADO',    rating: 4 },
    { id: 16, name: 'Santal Eau de Parfum', tagline: 'Sandalwood & neroli. Pure presence.', price: '135 000 FCFA', priceVal: 135000, badge: null,   image: 'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=800&q=80&auto=format&fit=crop', alt: 'Minimalist parfum flacon',  subcategory: 'Fragrance',  brand: 'NADO',    rating: 5 },
  ],
  household: [
    { id: 17, name: 'Aura Coffee Maker',  tagline: 'Café-grade precision at home.',         price: '189 000 FCFA', priceVal: 189000, badge: 'New',  image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80&auto=format&fit=crop', alt: 'Premium coffee machine',  subcategory: 'Kitchen',      brand: 'Nespresso', rating: 5 },
    { id: 18, name: 'Cyclone Air Purifier', tagline: 'Silent clean air, always.',           price: '249 000 FCFA', priceVal: 249000, badge: null,   image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80&auto=format&fit=crop', alt: 'White air purifier',      subcategory: 'Living Room',  brand: 'Dyson',     rating: 5 },
    { id: 19, name: 'ProBlend Juicer',    tagline: 'Extract every drop of vitality.',        price: '129 000 FCFA', priceVal: 129000, badge: null,   image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&q=80&auto=format&fit=crop', alt: 'High-power blender',      subcategory: 'Kitchen',      brand: 'Breville',  rating: 4 },
    { id: 20, name: 'SmartHome Hub',      tagline: 'Control your world from one place.',     price: '179 000 FCFA', priceVal: 179000, badge: 'Hot',  image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop', alt: 'Smart home controller',   subcategory: 'Smart Home',   brand: 'Philips',   rating: 4 },
    { id: 21, name: 'Silk Steam Iron',    tagline: 'Perfect press, every time.',             price: '79 000 FCFA',  priceVal: 79000,  badge: 'Sale', image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800&q=80&auto=format&fit=crop', alt: 'Cordless steam iron',     subcategory: 'Bedroom',      brand: 'Philips',   rating: 3 },
    { id: 22, name: 'Zenith Vacuum',      tagline: 'Deep-clean without the noise.',          price: '219 000 FCFA', priceVal: 219000, badge: null,   image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80&auto=format&fit=crop', alt: 'Cordless vacuum cleaner', subcategory: 'Living Room',  brand: 'Dyson',     rating: 5 },
    { id: 23, name: 'Aura Smart Bulbs',   tagline: 'Ambient lighting, infinite moods.',      price: '45 000 FCFA',  priceVal: 45000,  badge: 'New',  image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format&fit=crop', alt: 'Smart LED light set',     subcategory: 'Smart Home',   brand: 'Philips',   rating: 4 },
    { id: 24, name: 'Granite Kettle',     tagline: 'Heritage design, rapid boil.',           price: '59 000 FCFA',  priceVal: 59000,  badge: null,   image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80&auto=format&fit=crop', alt: 'Matte granite kettle',    subcategory: 'Kitchen',      brand: 'Breville',  rating: 4 },
  ],
  fashion: [
    { id: 25, name: 'Japan Green Outer',  tagline: 'Structured silhouette, timeless edge.',  price: '245 000 FCFA', priceVal: 245000, badge: 'New',  image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&auto=format&fit=crop', alt: 'Green structured jacket',  subcategory: 'Outerwear',    brand: 'NADO',        rating: 5 },
    { id: 26, name: 'Noir Essential Tee', tagline: 'Minimalist cut, premium cotton.',         price: '55 000 FCFA',  priceVal: 55000,  badge: null,   image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&auto=format&fit=crop', alt: 'Black fitted tee',        subcategory: 'Tops',         brand: 'NADO',        rating: 4 },
    { id: 27, name: 'Atlas Sneakers',     tagline: 'Heritage sole, modern stride.',           price: '189 000 FCFA', priceVal: 189000, badge: null,   image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop', alt: 'White premium sneakers',  subcategory: 'Accessories',  brand: 'NADO',        rating: 5 },
    { id: 28, name: 'Cuir Tote Bag',      tagline: 'Full-grain leather, lifetime craft.',     price: '379 000 FCFA', priceVal: 379000, badge: null,   image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80&auto=format&fit=crop', alt: 'Structured leather tote', subcategory: 'Bags',         brand: 'Hermès',      rating: 5 },
    { id: 29, name: 'Eclipse Sunglasses', tagline: 'UV 400. A sculptural statement.',         price: '129 000 FCFA', priceVal: 129000, badge: 'Hot',  image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80&auto=format&fit=crop', alt: 'Designer sunglasses',     subcategory: 'Accessories',  brand: 'NADO',        rating: 4 },
    { id: 30, name: 'Kente Wrap Coat',    tagline: 'Woven identity, contemporary cut.',       price: '325 000 FCFA', priceVal: 325000, badge: 'Sale', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&auto=format&fit=crop', alt: 'Kente-pattern wrap coat',  subcategory: 'Outerwear',    brand: 'Local Craft', rating: 5 },
    { id: 31, name: 'Prestige Timepiece', tagline: 'Handcrafted. Heirloom ready.',            price: '549 000 FCFA', priceVal: 549000, badge: null,   image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop', alt: 'Luxury dress watch',       subcategory: 'Watches',      brand: 'NADO',        rating: 5 },
    { id: 32, name: 'Ivory Linen Shirt',  tagline: 'Light as a whisper, built to last.',      price: '89 000 FCFA',  priceVal: 89000,  badge: null,   image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80&auto=format&fit=crop', alt: 'Ivory relaxed linen shirt', subcategory: 'Tops',         brand: 'NADO',        rating: 4 },
  ],
}
