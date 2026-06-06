const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=800&q=80&auto=format&fit=crop`

export interface ColorVariant {
  name: string
  hex: string
  images: string[]
}

export interface SizeOption {
  label: string
  available: boolean
}

export interface ProductDetailExtra {
  id: number
  description: string
  reviewCount: number
  originalPrice?: string
  freeShipping: boolean
  variants: ColorVariant[]
  sizes?: SizeOption[]
  specs: Array<{ feature: string; value: string }>
}

export const productDetailExtras: ProductDetailExtra[] = [

  /* ── ELECTRONICS ───────────────────────────────────────── */

  {
    id: 1,
    description: 'Aura Buds Pro redefine wireless audio with adaptive noise cancellation and a 30-hour total battery life. Sculpted for all-day comfort with IPX5 water resistance.',
    reviewCount: 284,
    freeShipping: true,
    variants: [
      { name: 'Pearl White',    hex: '#F4F0EA', images: [img('1590658268037-6bf12165a8df'), img('1545127398-14699f92334b'), img('1484704849700-f032a568e944'), img('1524678606370-a47ad25cb82a')] },
      { name: 'Midnight Black', hex: '#1A1A1A', images: [img('1484704849700-f032a568e944'), img('1545127398-14699f92334b'), img('1524678606370-a47ad25cb82a'), img('1583394838336-acd977736f90')] },
      { name: 'Rose Gold',      hex: '#C5858A', images: [img('1505740420928-5e560c06d30e'), img('1546435770-a3e426bf472b'), img('1525547719571-a2d4ac8945e2'), img('1491927570842-0a4779ee3c6c')] },
    ],
    specs: [
      { feature: 'Connectivity', value: 'Bluetooth 5.3' },
      { feature: 'Battery Life', value: '10h buds / 30h with case' },
      { feature: 'Driver Size',  value: '11mm dynamic' },
      { feature: 'Water Resistance', value: 'IPX5' },
      { feature: 'Noise Cancellation', value: 'Active (ANC)' },
    ],
  },

  {
    id: 2,
    description: 'The Chronos Timepiece fuses Swiss-inspired precision with modern minimalism. A sapphire crystal display and heritage dial design make it as timeless as it is technical.',
    reviewCount: 142,
    freeShipping: true,
    variants: [
      { name: 'Platinum Silver', hex: '#B8B8B8', images: [img('1523275335684-37898b6baf30'), img('1526045612212-70caf35c14df'), img('1548169874-53e85f753f1e'), img('1542496658-e33a6d0d50f6')] },
      { name: 'Champagne Gold',  hex: '#C9A84C', images: [img('1526045612212-70caf35c14df'), img('1523275335684-37898b6baf30'), img('1617043983345-a7c18b6060c2'), img('1542496658-e33a6d0d50f6')] },
      { name: 'Gunmetal',        hex: '#3D3D3D', images: [img('1548169874-53e85f753f1e'), img('1617043983345-a7c18b6060c2'), img('1523275335684-37898b6baf30'), img('1526045612212-70caf35c14df')] },
    ],
    specs: [
      { feature: 'Movement',   value: 'Automatic, 42-hour reserve' },
      { feature: 'Case Size',  value: '40mm' },
      { feature: 'Crystal',    value: 'Sapphire anti-reflective' },
      { feature: 'Water Resistance', value: '5 ATM (50m)' },
      { feature: 'Case Material', value: '316L Stainless Steel' },
    ],
  },

  {
    id: 3,
    description: 'Resonance Over-Ear delivers studio-grade audio in an everyday form. Its 40mm neodymium drivers and 50-hour battery make it the choice for the serious listener.',
    reviewCount: 98,
    freeShipping: true,
    variants: [
      { name: 'Midnight Black',  hex: '#1A1A1A', images: [img('1505740420928-5e560c06d30e'), img('1484704849700-f032a568e944'), img('1545127398-14699f92334b'), img('1524678606370-a47ad25cb82a')] },
      { name: 'Platinum Silver', hex: '#B8B8B8', images: [img('1583394838336-acd977736f90'), img('1546435770-a3e426bf472b'), img('1525547719571-a2d4ac8945e2'), img('1491927570842-0a4779ee3c6c')] },
      { name: 'Ivory Cream',     hex: '#F5EFE6', images: [img('1491927570842-0a4779ee3c6c'), img('1505740420928-5e560c06d30e'), img('1546435770-a3e426bf472b'), img('1583394838336-acd977736f90')] },
    ],
    specs: [
      { feature: 'Driver',       value: '40mm Neodymium' },
      { feature: 'Frequency',    value: '20Hz – 20kHz' },
      { feature: 'Impedance',    value: '32Ω' },
      { feature: 'Battery',      value: '50 hours ANC on' },
      { feature: 'Weight',       value: '250g' },
    ],
  },

  {
    id: 4,
    description: 'Éclat transforms any room into a concert hall. Its 360° sound projection and precision-tuned passive radiators fill space with warm, detailed audio.',
    reviewCount: 67,
    originalPrice: '149 000 FCFA',
    freeShipping: true,
    variants: [
      { name: 'Matte Black', hex: '#1A1A1A', images: [img('1545454675-3531b543be5d'), img('1608043152269-423dbba4e7e1'), img('1545454675-3531b543be5d'), img('1608043152269-423dbba4e7e1')] },
      { name: 'Pearl White', hex: '#F8F6F2', images: [img('1608043152269-423dbba4e7e1'), img('1545454675-3531b543be5d'), img('1608043152269-423dbba4e7e1'), img('1545454675-3531b543be5d')] },
    ],
    specs: [
      { feature: 'Output Power',  value: '20W RMS' },
      { feature: 'Frequency',     value: '60Hz – 20kHz' },
      { feature: 'Battery',       value: '18 hours' },
      { feature: 'Connectivity',  value: 'Bluetooth 5.2 / AUX' },
      { feature: 'Water Rating',  value: 'IPX7' },
    ],
  },

  {
    id: 5,
    description: 'Nova Smartphone pairs a 6.7" ProMotion display with a triple-lens camera system and all-day battery. Engineered for visionaries who demand precision in every frame.',
    reviewCount: 312,
    freeShipping: true,
    variants: [
      { name: 'Midnight',     hex: '#0D1117', images: [img('1592750475338-74b7b21085ab'), img('1511707171634-5f897ff02aa9'), img('1592899677977-9c10002761ba'), img('1565849904461-04a58ad377e0')] },
      { name: 'Lunar Silver', hex: '#D1D0CE', images: [img('1511707171634-5f897ff02aa9'), img('1592750475338-74b7b21085ab'), img('1565849904461-04a58ad377e0'), img('1592899677977-9c10002761ba')] },
      { name: 'Sky Blue',     hex: '#7BBDE8', images: [img('1565849904461-04a58ad377e0'), img('1592899677977-9c10002761ba'), img('1511707171634-5f897ff02aa9'), img('1592750475338-74b7b21085ab')] },
    ],
    specs: [
      { feature: 'Display',    value: '6.7" OLED, 120Hz ProMotion' },
      { feature: 'Processor',  value: 'Hexa-core 3.2GHz' },
      { feature: 'Camera',     value: '200MP + 12MP + 10MP' },
      { feature: 'Battery',    value: '5000mAh, 65W fast charge' },
      { feature: 'Storage',    value: '256GB / 512GB' },
    ],
  },

  {
    id: 6,
    description: 'LumiTab Pro is your portable creative canvas. A 12.9" Liquid Retina display with nano-texture glass and all-day battery for the creator on the move.',
    reviewCount: 89,
    freeShipping: true,
    variants: [
      { name: 'Silver',     hex: '#B8B8B8', images: [img('1544244015-0df4b3ffc6b0'), img('1496181133206-80ce9b88a853'), img('1484788984921-03950022c9ef')] },
      { name: 'Space Gray', hex: '#4A4A4A', images: [img('1496181133206-80ce9b88a853'), img('1544244015-0df4b3ffc6b0'), img('1517694712202-14dd9538aa97')] },
    ],
    specs: [
      { feature: 'Display',   value: '12.9" Liquid Retina XDR' },
      { feature: 'Processor', value: 'Octa-core Neural Engine' },
      { feature: 'RAM',       value: '16GB' },
      { feature: 'Storage',   value: '256GB / 512GB / 1TB' },
      { feature: 'Battery',   value: '10 hours (all-day use)' },
    ],
  },

  {
    id: 7,
    description: 'Apex Laptop redefines ultraportability at 1.2kg without compromising performance. A 14" OLED panel and 20-hour battery make it indispensable from dawn to dusk.',
    reviewCount: 201,
    freeShipping: true,
    variants: [
      { name: 'Silver',      hex: '#C0C0C0', images: [img('1496181133206-80ce9b88a853'), img('1484788984921-03950022c9ef'), img('1517694712202-14dd9538aa97')] },
      { name: 'Space Black', hex: '#1C1C1E', images: [img('1484788984921-03950022c9ef'), img('1517694712202-14dd9538aa97'), img('1496181133206-80ce9b88a853')] },
    ],
    specs: [
      { feature: 'Display',    value: '14" OLED, 2.8K 90Hz' },
      { feature: 'Processor',  value: 'Intel Core Ultra 9' },
      { feature: 'RAM',        value: '32GB LPDDR5' },
      { feature: 'Storage',    value: '1TB NVMe SSD' },
      { feature: 'Battery',    value: '20 hours typical use' },
    ],
  },

  {
    id: 8,
    description: 'Pulse Smart Band tracks health with clinical accuracy while staying invisible on the wrist. Advanced biometric sensors with a barely-there, 18-gram form factor.',
    reviewCount: 156,
    freeShipping: true,
    variants: [
      { name: 'Midnight Black', hex: '#1A1A1A', images: [img('1575311373937-040b8e1fd5b6'), img('1434494878577-86c23bcb06b9'), img('1523485718437-1b0826d7f5bf')] },
      { name: 'Blush Pink',     hex: '#E8A8A8', images: [img('1434494878577-86c23bcb06b9'), img('1575311373937-040b8e1fd5b6'), img('1523485718437-1b0826d7f5bf')] },
      { name: 'Ocean Blue',     hex: '#5B9BD5', images: [img('1523485718437-1b0826d7f5bf'), img('1575311373937-040b8e1fd5b6'), img('1434494878577-86c23bcb06b9')] },
    ],
    specs: [
      { feature: 'Display',     value: '1.2" AMOLED Always-On' },
      { feature: 'Battery',     value: '21 days typical / 5 days heavy' },
      { feature: 'Sensors',     value: 'HR, SpO2, EDA, Temp' },
      { feature: 'Water Rating', value: '50m swim-proof' },
      { feature: 'Weight',      value: '18g (band only)' },
    ],
  },

  /* ── BEAUTY ─────────────────────────────────────────────── */

  {
    id: 9,
    description: 'Lumière Serum concentrates bakuchiol and African rosehip to deliver visible radiance within two weeks. Fragrance-free, reef-safe, suitable for all skin types.',
    reviewCount: 220,
    freeShipping: false,
    variants: [
      { name: 'Classic',        hex: '#D4A96A', images: [img('1608248543803-ba4f8c70ae0b'), img('1596462502278-27bfdc403348'), img('1570194065650-d99fb4b38a15')] },
      { name: 'Rich (Dark Skin)', hex: '#8B5A2B', images: [img('1596462502278-27bfdc403348'), img('1608248543803-ba4f8c70ae0b'), img('1570194065650-d99fb4b38a15')] },
    ],
    specs: [
      { feature: 'Key Ingredients', value: 'Bakuchiol, Rosehip, Niacinamide' },
      { feature: 'Volume',           value: '30ml' },
      { feature: 'Skin Type',        value: 'All (fragrance-free)' },
      { feature: 'Texture',          value: 'Lightweight oil-serum' },
      { feature: 'Certifications',   value: 'Vegan, Cruelty-Free' },
    ],
  },

  {
    id: 10,
    description: 'Oud Noir Parfum is a sensory journey through West African dusk — smoky oud, warm amber, and a whisper of frangipani. Long-lasting, 12+ hour projection.',
    reviewCount: 178,
    freeShipping: false,
    variants: [
      { name: 'Oud Noir',   hex: '#2C1810', images: [img('1541185933-ef5d8ed016c2'), img('1557170334-a9632e77c6e4'), img('1552581234-26160f608093')] },
      { name: 'Amber Oud',  hex: '#8B4513', images: [img('1557170334-a9632e77c6e4'), img('1541185933-ef5d8ed016c2'), img('1552581234-26160f608093')] },
    ],
    specs: [
      { feature: 'Top Notes',    value: 'Bergamot, Black pepper' },
      { feature: 'Heart Notes',  value: 'Oud, Rose absolute' },
      { feature: 'Base Notes',   value: 'Amber, Musk, Sandalwood' },
      { feature: 'Concentration', value: 'Eau de Parfum (20%)' },
      { feature: 'Volume',       value: '75ml' },
    ],
  },

  {
    id: 11,
    description: 'Velvet Moisturiser creates an invisible barrier that retains 72 hours of deep hydration. Shea butter and ceramide complex leave skin visibly plumped.',
    reviewCount: 134,
    freeShipping: false,
    variants: [
      { name: 'Original', hex: '#F5EFE6', images: [img('1598440947619-2c35fc9aa908'), img('1596462502278-27bfdc403348'), img('1570194065650-d99fb4b38a15')] },
      { name: 'Rich Formula', hex: '#D4A96A', images: [img('1596462502278-27bfdc403348'), img('1598440947619-2c35fc9aa908'), img('1556228578-8c89e6adf883')] },
    ],
    specs: [
      { feature: 'Key Ingredients', value: 'Shea butter, Ceramides, Hyaluronic acid' },
      { feature: 'Volume',           value: '50ml' },
      { feature: 'Skin Type',        value: 'Dry to Normal' },
      { feature: 'SPF',              value: 'SPF 15' },
      { feature: 'Certifications',   value: 'Dermatologist Tested' },
    ],
  },

  {
    id: 12,
    description: 'Rose Lip Butter delivers a sheer wash of pigment with lasting moisturisation from organic shea and jojoba. Available in three luminous shades.',
    reviewCount: 89,
    originalPrice: '35 000 FCFA',
    freeShipping: false,
    variants: [
      { name: 'Rose Nude',    hex: '#C8937A', images: [img('1586495777744-4e6232bf2263'), img('1596462502278-27bfdc403348'), img('1570194065650-d99fb4b38a15')] },
      { name: 'Berry Bloom',  hex: '#8B3A52', images: [img('1570194065650-d99fb4b38a15'), img('1586495777744-4e6232bf2263'), img('1596462502278-27bfdc403348')] },
      { name: 'Cocoa Glaze',  hex: '#6B3A2A', images: [img('1596462502278-27bfdc403348'), img('1570194065650-d99fb4b38a15'), img('1586495777744-4e6232bf2263')] },
    ],
    specs: [
      { feature: 'Finish',       value: 'Satin-gloss' },
      { feature: 'Key Ingredients', value: 'Shea, Jojoba, Vitamin E' },
      { feature: 'Weight',       value: '3.5g' },
      { feature: 'Skin Type',    value: 'All' },
      { feature: 'Certifications', value: 'Organic, Vegan' },
    ],
  },

  {
    id: 13,
    description: 'Glow Face Mask delivers a deep kaolin clay purification in 15 minutes. Volcanic ash and African black soap extract refine pores and restore luminosity.',
    reviewCount: 72,
    freeShipping: false,
    variants: [
      { name: 'Clay Purifying', hex: '#A08060', images: [img('1596755389378-c31d21fd1273'), img('1596462502278-27bfdc403348'), img('1570194065650-d99fb4b38a15')] },
      { name: 'Charcoal Deep',  hex: '#3A3A3A', images: [img('1570194065650-d99fb4b38a15'), img('1596755389378-c31d21fd1273'), img('1596462502278-27bfdc403348')] },
    ],
    specs: [
      { feature: 'Key Ingredients', value: 'Kaolin clay, Volcanic ash, Black soap' },
      { feature: 'Volume',           value: '100ml' },
      { feature: 'Usage',            value: '15 min, 2-3x per week' },
      { feature: 'Skin Type',        value: 'Oily to Combination' },
      { feature: 'Certifications',   value: 'Vegan, Cruelty-Free' },
    ],
  },

  {
    id: 14,
    description: 'Argan Hair Oil is cold-pressed from 100% Moroccan argan kernels with no additives. A single drop tames frizz, adds luminous shine, and fortifies from root to tip.',
    reviewCount: 191,
    freeShipping: false,
    variants: [
      { name: 'Pure Argan',   hex: '#C8A870', images: [img('1526045612212-70caf35c14df'), img('1556228578-8c89e6adf883'), img('1596462502278-27bfdc403348')] },
      { name: 'Argan & Rose', hex: '#C8857A', images: [img('1556228578-8c89e6adf883'), img('1526045612212-70caf35c14df'), img('1596462502278-27bfdc403348')] },
    ],
    specs: [
      { feature: 'Origin',     value: '100% Moroccan argan' },
      { feature: 'Cold Pressed', value: 'Yes (unrefined)' },
      { feature: 'Volume',     value: '100ml' },
      { feature: 'Hair Type',  value: 'All types' },
      { feature: 'Certifications', value: 'COSMOS Certified Organic' },
    ],
  },

  {
    id: 15,
    description: 'Shea Body Butter is whipped to a cloud-soft consistency from raw West African shea. Absorbs quickly without grease for 24 hours of velvety hydration.',
    reviewCount: 103,
    freeShipping: false,
    variants: [
      { name: 'Raw Shea',    hex: '#E8D5A3', images: [img('1556228578-8c89e6adf883'), img('1596462502278-27bfdc403348'), img('1570194065650-d99fb4b38a15')] },
      { name: 'Cocoa Blend', hex: '#8B5E3C', images: [img('1596462502278-27bfdc403348'), img('1556228578-8c89e6adf883'), img('1570194065650-d99fb4b38a15')] },
    ],
    specs: [
      { feature: 'Origin',       value: 'West African shea (unrefined)' },
      { feature: 'Volume',       value: '200ml' },
      { feature: 'Fragrance',    value: 'Fragrance-free option available' },
      { feature: 'Certifications', value: 'Fair Trade, Vegan' },
      { feature: 'Texture',      value: 'Whipped, fast-absorbing' },
    ],
  },

  {
    id: 16,
    description: 'Santal Eau de Parfum is a meditative composition — Sri Lankan sandalwood, orange blossom, and white musks layered for quiet, lasting presence.',
    reviewCount: 167,
    freeShipping: false,
    variants: [
      { name: 'Santal Blanc', hex: '#F0EDE6', images: [img('1557170334-a9632e77c6e4'), img('1541185933-ef5d8ed016c2'), img('1552581234-26160f608093')] },
      { name: 'Santal Noir',  hex: '#3C2A1E', images: [img('1541185933-ef5d8ed016c2'), img('1557170334-a9632e77c6e4'), img('1552581234-26160f608093')] },
    ],
    specs: [
      { feature: 'Top Notes',     value: 'Bergamot, Neroli' },
      { feature: 'Heart Notes',   value: 'Sandalwood, Orange blossom' },
      { feature: 'Base Notes',    value: 'White musk, Vetiver' },
      { feature: 'Concentration', value: 'Eau de Parfum (18%)' },
      { feature: 'Volume',        value: '50ml / 100ml' },
    ],
  },

  /* ── HOUSEHOLD ──────────────────────────────────────────── */

  {
    id: 17,
    description: 'Aura Coffee Maker produces café-grade espresso and long blacks at the touch of a button. Pre-infusion technology and 19-bar pressure unlock the full flavour spectrum.',
    reviewCount: 145,
    freeShipping: true,
    variants: [
      { name: 'Matte Black', hex: '#1A1A1A', images: [img('1495474472287-4d71bcdd2085'), img('1556909114-f6e7ad7d3136'), img('1495474472287-4d71bcdd2085')] },
      { name: 'Cream White', hex: '#F5F0E8', images: [img('1556909114-f6e7ad7d3136'), img('1495474472287-4d71bcdd2085'), img('1556909114-f6e7ad7d3136')] },
    ],
    specs: [
      { feature: 'Pressure',  value: '19-bar pump' },
      { feature: 'Capacity',  value: '1.8L water tank' },
      { feature: 'Preheat',   value: '25 seconds' },
      { feature: 'Milk',      value: 'Integrated steam wand' },
      { feature: 'Wattage',   value: '1450W' },
    ],
  },

  {
    id: 18,
    description: 'Cyclone Air Purifier removes 99.97% of particles down to 0.1 microns in rooms up to 80m². Auto-sensing mode adjusts speed silently to maintain perfect air quality.',
    reviewCount: 118,
    freeShipping: true,
    variants: [
      { name: 'Polar White', hex: '#F8F8F8', images: [img('1585771724684-38269d6639fd'), img('1556909114-f6e7ad7d3136'), img('1585771724684-38269d6639fd')] },
      { name: 'Slate Gray',  hex: '#6B7280', images: [img('1556909114-f6e7ad7d3136'), img('1585771724684-38269d6639fd'), img('1556909114-f6e7ad7d3136')] },
    ],
    specs: [
      { feature: 'Filtration',   value: 'HEPA H13 + Activated Carbon' },
      { feature: 'Coverage',     value: 'Up to 80m²' },
      { feature: 'Noise Level',  value: '22dB (sleep mode)' },
      { feature: 'CADR',         value: '450 m³/h' },
      { feature: 'Filter Life',  value: '12 months' },
    ],
  },

  {
    id: 19,
    description: 'ProBlend Juicer cold-presses at low RPM to preserve enzymes and nutrients for up to 72 hours. Whisper-quiet motor and dishwasher-safe parts make it a daily staple.',
    reviewCount: 76,
    freeShipping: true,
    variants: [
      { name: 'Stainless', hex: '#B8B8B8', images: [img('1570222094114-d054a817e56b'), img('1495474472287-4d71bcdd2085'), img('1570222094114-d054a817e56b')] },
      { name: 'Matte Black', hex: '#1A1A1A', images: [img('1495474472287-4d71bcdd2085'), img('1570222094114-d054a817e56b'), img('1495474472287-4d71bcdd2085')] },
    ],
    specs: [
      { feature: 'RPM',       value: '60 RPM (cold-press)' },
      { feature: 'Motor',     value: '200W DC motor' },
      { feature: 'Noise',     value: '< 60dB' },
      { feature: 'Chute',     value: '75mm wide-mouth' },
      { feature: 'Cleaning',  value: 'Dishwasher-safe parts' },
    ],
  },

  {
    id: 20,
    description: 'SmartHome Hub unifies all your smart devices into a single touchscreen panel. Voice, touch, and app control with local processing for zero latency and full privacy.',
    reviewCount: 88,
    freeShipping: true,
    variants: [
      { name: 'Matte White', hex: '#F0EFED', images: [img('1558618666-fcd25c85cd64'), img('1556909114-f6e7ad7d3136'), img('1558618666-fcd25c85cd64')] },
      { name: 'Graphite',    hex: '#2D2D2D', images: [img('1556909114-f6e7ad7d3136'), img('1558618666-fcd25c85cd64'), img('1556909114-f6e7ad7d3136')] },
    ],
    specs: [
      { feature: 'Display',    value: '7" IPS Touchscreen' },
      { feature: 'Processor',  value: 'Quad-core 1.8GHz (local)' },
      { feature: 'Compatible', value: 'Zigbee, Z-Wave, Matter, Wi-Fi' },
      { feature: 'Voice',      value: 'Built-in multi-microphone array' },
      { feature: 'Privacy',    value: 'No cloud dependency' },
    ],
  },

  {
    id: 21,
    description: 'Silk Steam Iron produces continuous steam at 50g/min and up to 180g/min burst, removing the most stubborn creases from delicate silks to heavy linens in seconds.',
    reviewCount: 54,
    originalPrice: '99 000 FCFA',
    freeShipping: false,
    variants: [
      { name: 'Glacier White', hex: '#F0F0F0', images: [img('1610557892470-55d9e80c0bce'), img('1495474472287-4d71bcdd2085'), img('1610557892470-55d9e80c0bce')] },
      { name: 'Cobalt Blue',   hex: '#2563EB', images: [img('1495474472287-4d71bcdd2085'), img('1610557892470-55d9e80c0bce'), img('1495474472287-4d71bcdd2085')] },
    ],
    specs: [
      { feature: 'Steam Output', value: '50g/min continuous / 180g/min boost' },
      { feature: 'Wattage',      value: '2800W' },
      { feature: 'Water Tank',   value: '350ml' },
      { feature: 'Soleplate',    value: 'SteamGlide Plus ceramic' },
      { feature: 'Cord Length',  value: '3m' },
    ],
  },

  {
    id: 22,
    description: 'Zenith Vacuum combines 120AW suction with acoustic engineering to produce a barely audible 62dB. Whole-home cordless cleaning on a single 60-minute charge.',
    reviewCount: 162,
    freeShipping: true,
    variants: [
      { name: 'Nickel/Copper', hex: '#B87333', images: [img('1558618047-3c8c76ca7d13'), img('1585771724684-38269d6639fd'), img('1558618047-3c8c76ca7d13')] },
      { name: 'Iron/Fuchsia',  hex: '#C026D3', images: [img('1585771724684-38269d6639fd'), img('1558618047-3c8c76ca7d13'), img('1585771724684-38269d6639fd')] },
    ],
    specs: [
      { feature: 'Suction',       value: '120AW peak' },
      { feature: 'Battery',       value: '60 min run time' },
      { feature: 'Noise',         value: '62dB' },
      { feature: 'Filtration',    value: 'HEPA whole-machine sealed' },
      { feature: 'Weight',        value: '3.05kg (handheld)' },
    ],
  },

  {
    id: 23,
    description: 'Aura Smart Bulbs sync with sunrise and sunset to support your natural circadian rhythm. Sixteen million colours, Matter-compatible, no hub required.',
    reviewCount: 93,
    freeShipping: false,
    variants: [
      { name: 'Warm Glow (E27)', hex: '#FFB347', images: [img('1556909114-f6e7ad7d3136'), img('1558618666-fcd25c85cd64'), img('1556909114-f6e7ad7d3136')] },
      { name: 'Cool Daylight (E27)', hex: '#C8E6F5', images: [img('1558618666-fcd25c85cd64'), img('1556909114-f6e7ad7d3136'), img('1558618666-fcd25c85cd64')] },
    ],
    specs: [
      { feature: 'Wattage',    value: '9W (equiv. 60W)' },
      { feature: 'Colour',     value: '16 million RGB+W' },
      { feature: 'Kelvin',     value: '2200K – 6500K' },
      { feature: 'Compatible', value: 'Matter, Thread, HomeKit, Google' },
      { feature: 'Lifespan',   value: '25,000 hours' },
    ],
  },

  {
    id: 24,
    description: 'Granite Kettle pairs a heritage aesthetic with rapid 100°C boiling in under 60 seconds. A precision temperature selector and boil-dry protection make it foolproof.',
    reviewCount: 108,
    freeShipping: false,
    variants: [
      { name: 'Matte Black',   hex: '#1A1A1A', images: [img('1556909172-54557c7e4fb7'), img('1495474472287-4d71bcdd2085'), img('1556909172-54557c7e4fb7')] },
      { name: 'Brushed Steel', hex: '#A8A8A8', images: [img('1495474472287-4d71bcdd2085'), img('1556909172-54557c7e4fb7'), img('1495474472287-4d71bcdd2085')] },
      { name: 'Sage Green',    hex: '#8DAE7D', images: [img('1556909172-54557c7e4fb7'), img('1556909114-f6e7ad7d3136'), img('1495474472287-4d71bcdd2085')] },
    ],
    specs: [
      { feature: 'Capacity',   value: '1.5L' },
      { feature: 'Wattage',    value: '3000W' },
      { feature: 'Boil Time',  value: '< 60 seconds (full)' },
      { feature: 'Temperature', value: '40°C – 100°C (6 presets)' },
      { feature: 'Material',   value: 'Stainless interior, BPA-free' },
    ],
  },

  /* ── FASHION & ACCESSORIES ──────────────────────────────── */

  {
    id: 25,
    description: 'Japan Green Outer is cut in a structured silhouette from a premium wool-tweed blend. Concealed magnets replace buttons for a clean, architectural front face.',
    reviewCount: 94,
    freeShipping: true,
    variants: [
      { name: 'Forest Green', hex: '#2D5016', images: [img('1551028719-00167b16eac5'), img('1490481651871-ab68de25d43d'), img('1503341504253-dff4815485f1')] },
      { name: 'Navy',         hex: '#0A1223', images: [img('1503341504253-dff4815485f1'), img('1551028719-00167b16eac5'), img('1441986300917-64674bd600d8')] },
      { name: 'Camel',        hex: '#C19A6B', images: [img('1490481651871-ab68de25d43d'), img('1441986300917-64674bd600d8'), img('1551028719-00167b16eac5')] },
    ],
    sizes: [
      { label: 'XS', available: true  },
      { label: 'S',  available: true  },
      { label: 'M',  available: true  },
      { label: 'L',  available: true  },
      { label: 'XL', available: false },
      { label: 'XXL', available: true },
    ],
    specs: [
      { feature: 'Material',  value: '70% Wool, 30% Polyester' },
      { feature: 'Fit',       value: 'Structured, tailored' },
      { feature: 'Closure',   value: 'Concealed magnetic' },
      { feature: 'Origin',    value: 'Handcrafted in Yaoundé' },
      { feature: 'Care',      value: 'Dry clean recommended' },
    ],
  },

  {
    id: 26,
    description: 'Noir Essential Tee is cut from a 240gsm Pima cotton blend — substantial enough to hold its shape, light enough to wear every day. A wardrobe essential, perfected.',
    reviewCount: 147,
    freeShipping: false,
    variants: [
      { name: 'Noir Black',    hex: '#0D0D0D', images: [img('1576566588028-4147f3842f27'), img('1503342217505-b0a15ec3261c'), img('1441986300917-64674bd600d8')] },
      { name: 'Ivory White',   hex: '#F5F0E8', images: [img('1503342217505-b0a15ec3261c'), img('1576566588028-4147f3842f27'), img('1490481651871-ab68de25d43d')] },
      { name: 'Slate Gray',    hex: '#6B7280', images: [img('1441986300917-64674bd600d8'), img('1490481651871-ab68de25d43d'), img('1576566588028-4147f3842f27')] },
    ],
    sizes: [
      { label: 'XS', available: true  },
      { label: 'S',  available: true  },
      { label: 'M',  available: true  },
      { label: 'L',  available: true  },
      { label: 'XL', available: true  },
      { label: 'XXL', available: false },
    ],
    specs: [
      { feature: 'Material', value: '100% Pima Cotton (240gsm)' },
      { feature: 'Fit',      value: 'Regular / slight box fit' },
      { feature: 'Neck',     value: 'Ribbed crewneck' },
      { feature: 'Origin',   value: 'Made in Portugal' },
      { feature: 'Care',     value: 'Machine wash 30°C, air dry' },
    ],
  },

  {
    id: 27,
    description: 'Atlas Sneakers honour the Saharan trade routes in a silhouette built on a hand-lasted heritage sole. Supple nappa leather upper with cloud-cushion insole.',
    reviewCount: 208,
    freeShipping: true,
    variants: [
      { name: 'Triple White', hex: '#F5F5F5', images: [img('1542291026-7eec264c27ff'), img('1460353581641-37baddab0fa2'), img('1595950653106-bdbce154a1ae')] },
      { name: 'Midnight',     hex: '#1A1A1A', images: [img('1460353581641-37baddab0fa2'), img('1542291026-7eec264c27ff'), img('1595950653106-bdbce154a1ae')] },
      { name: 'Sand Dune',    hex: '#C19A6B', images: [img('1595950653106-bdbce154a1ae'), img('1542291026-7eec264c27ff'), img('1460353581641-37baddab0fa2')] },
    ],
    sizes: [
      { label: 'EU 38', available: true  },
      { label: 'EU 39', available: true  },
      { label: 'EU 40', available: true  },
      { label: 'EU 41', available: true  },
      { label: 'EU 42', available: true  },
      { label: 'EU 43', available: false },
      { label: 'EU 44', available: true  },
      { label: 'EU 45', available: true  },
    ],
    specs: [
      { feature: 'Upper',    value: 'Full-grain Nappa leather' },
      { feature: 'Sole',     value: 'Heritage vulcanised rubber' },
      { feature: 'Insole',   value: 'Cloud-cushion memory foam' },
      { feature: 'Origin',   value: 'Handcrafted in Morocco' },
      { feature: 'Care',     value: 'Leather conditioner recommended' },
    ],
  },

  {
    id: 28,
    description: 'Cuir Tote is cut from a single piece of full-grain vegetable-tanned leather that develops a unique patina over years of use. Structural base and solid brass hardware.',
    reviewCount: 73,
    freeShipping: true,
    variants: [
      { name: 'Saddle Tan', hex: '#B5824A', images: [img('1548036328-c9fa89d128fa'), img('1553062407-98eeb64c6a62'), img('1555689502-c4b22d76b4a5')] },
      { name: 'Midnight',   hex: '#1A1A1A', images: [img('1553062407-98eeb64c6a62'), img('1548036328-c9fa89d128fa'), img('1555689502-c4b22d76b4a5')] },
      { name: 'Olive',      hex: '#6B7A4A', images: [img('1555689502-c4b22d76b4a5'), img('1548036328-c9fa89d128fa'), img('1553062407-98eeb64c6a62')] },
    ],
    specs: [
      { feature: 'Material',   value: 'Full-grain vegetable-tanned leather' },
      { feature: 'Hardware',   value: 'Solid brass, antique finish' },
      { feature: 'Dimensions', value: '38cm × 28cm × 14cm' },
      { feature: 'Strap Drop', value: '25cm (hand carry) / 55cm (shoulder)' },
      { feature: 'Origin',     value: 'Handcrafted in Cameroon' },
    ],
  },

  {
    id: 29,
    description: 'Eclipse Sunglasses are precision-engineered in Italy from hand-polished acetate. Polarised lenses with 100% UV400 protection. A sculptural statement for the face.',
    reviewCount: 85,
    freeShipping: false,
    variants: [
      { name: 'Tortoise / Gold', hex: '#8B6914', images: [img('1572635196237-14b3f281503f'), img('1503342217505-b0a15ec3261c'), img('1572635196237-14b3f281503f')] },
      { name: 'Noir / Silver',   hex: '#1A1A1A', images: [img('1503342217505-b0a15ec3261c'), img('1572635196237-14b3f281503f'), img('1503342217505-b0a15ec3261c')] },
    ],
    specs: [
      { feature: 'Frame',     value: 'Hand-polished Italian acetate' },
      { feature: 'Lenses',    value: 'Polarised, UV400' },
      { feature: 'Fit',       value: 'Medium-large (54□18-145)' },
      { feature: 'Origin',    value: 'Made in Italy' },
      { feature: 'Packaging', value: 'Leather hardcase included' },
    ],
  },

  {
    id: 30,
    description: 'Kente Wrap Coat reinterprets the ancestral Kente weave in a modern wrap silhouette. Hand-loomed panels sewn by artisans in the Volta region — no two are identical.',
    reviewCount: 61,
    originalPrice: '425 000 FCFA',
    freeShipping: true,
    variants: [
      { name: 'Kente Gold',   hex: '#D4A017', images: [img('1539109136881-3be0616acf4b'), img('1551028719-00167b16eac5'), img('1503341504253-dff4815485f1')] },
      { name: 'Kente Indigo', hex: '#3B4CC0', images: [img('1503341504253-dff4815485f1'), img('1539109136881-3be0616acf4b'), img('1441986300917-64674bd600d8')] },
    ],
    sizes: [
      { label: 'XS', available: true  },
      { label: 'S',  available: true  },
      { label: 'M',  available: false },
      { label: 'L',  available: true  },
      { label: 'XL', available: true  },
    ],
    specs: [
      { feature: 'Material',  value: 'Hand-loomed Kente silk-cotton' },
      { feature: 'Closure',   value: 'Wrap tie / optional belt' },
      { feature: 'Artisans',  value: 'Volta Region, Ghana' },
      { feature: 'Edition',   value: 'Small batch (unique pattern)' },
      { feature: 'Care',      value: 'Hand wash cold, line dry' },
    ],
  },

  {
    id: 31,
    description: 'Prestige Timepiece is assembled by hand in a small Cameroonian atelier by third-generation watchmakers. Every dial is unique — hand-guilloché engraved before assembly.',
    reviewCount: 56,
    freeShipping: true,
    variants: [
      { name: 'Silver / White', hex: '#B8B8B8', images: [img('1523275335684-37898b6baf30'), img('1526045612212-70caf35c14df'), img('1548169874-53e85f753f1e'), img('1617043983345-a7c18b6060c2')] },
      { name: 'Gold / Black',   hex: '#C9A84C', images: [img('1617043983345-a7c18b6060c2'), img('1523275335684-37898b6baf30'), img('1542496658-e33a6d0d50f6'), img('1526045612212-70caf35c14df')] },
      { name: 'Gunmetal',       hex: '#3D3D3D', images: [img('1548169874-53e85f753f1e'), img('1617043983345-a7c18b6060c2'), img('1526045612212-70caf35c14df'), img('1523275335684-37898b6baf30')] },
    ],
    specs: [
      { feature: 'Movement',       value: 'ETA 2824-2 (Swiss Automatic)' },
      { feature: 'Case Size',      value: '38mm' },
      { feature: 'Crystal',        value: 'Sapphire anti-reflective double AR' },
      { feature: 'Water Resistance', value: '100m' },
      { feature: 'Strap',          value: 'Hand-stitched alligator-grain leather' },
    ],
  },

  {
    id: 32,
    description: 'Ivory Linen Shirt is cut from a 100% Belgian linen that softens with every wash. A relaxed fit and concealed button placket make it effortless — dressed up or down.',
    reviewCount: 119,
    freeShipping: false,
    variants: [
      { name: 'Ivory',       hex: '#F5F0E8', images: [img('1503342217505-b0a15ec3261c'), img('1576566588028-4147f3842f27'), img('1490481651871-ab68de25d43d')] },
      { name: 'Sage',        hex: '#8DAE7D', images: [img('1441986300917-64674bd600d8'), img('1503342217505-b0a15ec3261c'), img('1576566588028-4147f3842f27')] },
      { name: 'Midnight',    hex: '#0D1117', images: [img('1490481651871-ab68de25d43d'), img('1441986300917-64674bd600d8'), img('1503342217505-b0a15ec3261c')] },
    ],
    sizes: [
      { label: 'XS', available: true  },
      { label: 'S',  available: true  },
      { label: 'M',  available: true  },
      { label: 'L',  available: false },
      { label: 'XL', available: true  },
      { label: 'XXL', available: true },
    ],
    specs: [
      { feature: 'Material', value: '100% Belgian Linen' },
      { feature: 'Fit',      value: 'Relaxed / oversized' },
      { feature: 'Placket',  value: 'Concealed button' },
      { feature: 'Origin',   value: 'Made in Portugal' },
      { feature: 'Care',     value: 'Machine wash 40°C, improves with age' },
    ],
  },
]
