#!/usr/bin/env node
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vyixnxhjhwrcsbidehvj.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5aXhueGhqaHdyY3NiaWRlaHZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwNDQzNDIsImV4cCI6MjA5MTYyMDM0Mn0.sBlXbX-rVE4NbZIZDxhS1o3wJC3AE88iVzFMwGJjeVs'

const supabase = createClient(supabaseUrl, supabaseKey)

const products = [
  // PHONES
  {
    slug: 'iphone-15-pro',
    title: 'iPhone 15 Pro',
    brand: 'Apple',
    category: 'Phones',
    description: 'Premium smartphone with A17 Pro chip and advanced camera system',
    images: ['https://www.apple.com/newsroom/images/product/iphone/standard/Apple-iPhone-15-Pro-lineup-hero-220923.jpg.large.jpg'],
    current_price: 999.99,
    currency: 'USD',
    specs: { processor: 'A17 Pro', memory: '6GB', storage: '128GB/256GB/512GB/1TB', display: '6.1 inch Super Retina XDR', camera: '48MP Pro', battery: '3200mAh' },
    rating: 4.8,
    review_count: 2541,
    availability: 'in_stock',
    merchant_name: 'Apple Store',
    product_url: 'https://www.apple.com/iphone-15-pro'
  },
  {
    slug: 'samsung-galaxy-s24',
    title: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'Phones',
    description: 'Flagship Android phone with Snapdragon 8 Gen 3 and advanced AI features',
    images: ['https://images.samsung.com/us/smartphones/galaxy-s24/images/galaxy-s24-hero.jpg'],
    current_price: 1299.99,
    currency: 'USD',
    specs: { processor: 'Snapdragon 8 Gen 3', memory: '12GB', storage: '256GB/512GB', display: '6.8 inch Dynamic AMOLED', camera: '200MP', battery: '5000mAh' },
    rating: 4.7,
    review_count: 1823,
    availability: 'in_stock',
    merchant_name: 'Samsung Official',
    product_url: 'https://www.samsung.com/us/mobile/phones/'
  },
  {
    slug: 'google-pixel-8',
    title: 'Google Pixel 8 Pro',
    brand: 'Google',
    category: 'Phones',
    description: 'AI-powered smartphone with exceptional computational photography',
    images: ['https://lh3.googleusercontent.com/T0N8RzjUs0n-fJLwXfNqFD01_84iFkVPAMBJBl8N3l0M0EQcXlVblbngQV1Ny1Uyj3sDNjPSKPz6CwJf1CEr=rw'],
    current_price: 899.99,
    currency: 'USD',
    specs: { processor: 'Google Tensor G3', memory: '12GB', storage: '128GB/256GB/512GB', display: '6.7 inch QHD OLED', camera: '50MP+48MP', battery: '5000mAh' },
    rating: 4.6,
    review_count: 1567,
    availability: 'in_stock',
    merchant_name: 'Google Store',
    product_url: 'https://store.google.com/us/product/pixel_8_pro'
  },
  {
    slug: 'xiaomi-13-ultra',
    title: 'Xiaomi 13 Ultra',
    brand: 'Xiaomi',
    category: 'Phones',
    description: 'Professional camera smartphone with Leica optics',
    images: ['https://i.gsm.ua/img/iphone11-1.jpg'],
    current_price: 699.99,
    currency: 'USD',
    specs: { processor: 'Snapdragon 8 Gen 2', memory: '12GB', storage: '256GB/512GB', display: '6.73 inch AMOLED', camera: '50MP Ultra', battery: '5000mAh' },
    rating: 4.5,
    review_count: 945,
    availability: 'in_stock',
    merchant_name: 'Xiaomi Global',
    product_url: 'https://www.mi.com/'
  },
  {
    slug: 'oneplus-12',
    title: 'OnePlus 12',
    brand: 'OnePlus',
    category: 'Phones',
    description: 'Fast and smooth Android flagship with 100W charging',
    images: ['https://oasis.opstatics.com/content/dam/oasis/page/2023/in/product/12/hero.png'],
    current_price: 799.99,
    currency: 'USD',
    specs: { processor: 'Snapdragon 8 Gen 3', memory: '12GB', storage: '256GB', display: '6.82 inch AMOLED', camera: '50MP+48MP', battery: '5400mAh' },
    rating: 4.5,
    review_count: 1234,
    availability: 'in_stock',
    merchant_name: 'OnePlus Store',
    product_url: 'https://www.oneplus.com/'
  },
  {
    slug: 'motorola-edge-50-pro',
    title: 'Motorola Edge 50 Pro',
    brand: 'Motorola',
    category: 'Phones',
    description: 'Clean Android experience with excellent build quality',
    images: ['https://motorola.com/us/smartphones/edge-50-pro.jpg'],
    current_price: 649.99,
    currency: 'USD',
    specs: { processor: 'Snapdragon 8 Gen 3', memory: '12GB', storage: '256GB', display: '6.7 inch AMOLED', camera: '50MP+50MP', battery: '4500mAh' },
    rating: 4.4,
    review_count: 856,
    availability: 'in_stock',
    merchant_name: 'Motorola',
    product_url: 'https://www.motorola.com/'
  },
  // TABLETS
  {
    slug: 'ipad-pro-12-inch',
    title: 'iPad Pro 12.9-inch',
    brand: 'Apple',
    category: 'Tablets',
    description: 'Professional tablet with M2 chip and stunning display',
    images: ['https://www.apple.com/newsroom/images/2024/05/apple-unveils-the-redesigned-11-inch-and-all-new-13-inch-ipad-air-with-m2/article/Apple-iPad-Air-hero-240507_big.jpg.large.jpg'],
    current_price: 1299.99,
    currency: 'USD',
    specs: { processor: 'M2', memory: '8GB/16GB', storage: '128GB/256GB/512GB/1TB/2TB', display: '12.9 inch XDR', camera: '12MP+10MP', battery: '10000mAh' },
    rating: 4.8,
    review_count: 2100,
    availability: 'in_stock',
    merchant_name: 'Apple Store',
    product_url: 'https://www.apple.com/ipad-pro'
  },
  {
    slug: 'samsung-galaxy-tab-s10',
    title: 'Samsung Galaxy Tab S10 Ultra',
    brand: 'Samsung',
    category: 'Tablets',
    description: 'Premium Android tablet with stylus and large display',
    images: ['https://images.samsung.com/us/tablets/galaxy-tab-s10-ultra.jpg'],
    current_price: 1199.99,
    currency: 'USD',
    specs: { processor: 'Snapdragon 8 Gen 3', memory: '12GB', storage: '256GB/512GB', display: '14.6 inch Dynamic AMOLED', camera: '13MP+8MP', battery: '11200mAh' },
    rating: 4.6,
    review_count: 1456,
    availability: 'in_stock',
    merchant_name: 'Samsung Official',
    product_url: 'https://www.samsung.com/us/tablets/'
  },
  {
    slug: 'ipad-air-11-inch',
    title: 'iPad Air 11-inch',
    brand: 'Apple',
    category: 'Tablets',
    description: 'Versatile tablet with M2 chip and beautiful design',
    images: ['https://www.apple.com/newsroom/images/2024/05/apple-unveils-the-redesigned-11-inch-and-all-new-13-inch-ipad-air-with-m2/article/Apple-iPad-Air-hero-240507_big.jpg.large.jpg'],
    current_price: 799.99,
    currency: 'USD',
    specs: { processor: 'M2', memory: '8GB/16GB', storage: '128GB/256GB/512GB/1TB', display: '11 inch Liquid Retina', camera: '12MP+12MP', battery: '7000mAh' },
    rating: 4.7,
    review_count: 1834,
    availability: 'in_stock',
    merchant_name: 'Apple Store',
    product_url: 'https://www.apple.com/ipad-air'
  },
  {
    slug: 'lenovo-tab-p12-pro',
    title: 'Lenovo Tab P12 Pro',
    brand: 'Lenovo',
    category: 'Tablets',
    description: 'Productivity tablet with stylus and OLED display',
    images: ['https://lenovo.com/tablet-p12-pro.jpg'],
    current_price: 699.99,
    currency: 'USD',
    specs: { processor: 'Snapdragon 8+ Gen 1', memory: '12GB', storage: '256GB/512GB', display: '12.6 inch OLED', camera: '13MP+13MP', battery: '10100mAh' },
    rating: 4.5,
    review_count: 923,
    availability: 'in_stock',
    merchant_name: 'Lenovo',
    product_url: 'https://www.lenovo.com/'
  },
  {
    slug: 'xiaomi-pad-6s-pro',
    title: 'Xiaomi Pad 6S Pro',
    brand: 'Xiaomi',
    category: 'Tablets',
    description: 'Affordable high-performance tablet',
    images: ['https://i.gsm.ua/tablet.jpg'],
    current_price: 499.99,
    currency: 'USD',
    specs: { processor: 'Snapdragon 8+ Gen 1', memory: '12GB', storage: '256GB/512GB', display: '12.4 inch IPS LCD', camera: '13MP+20MP', battery: '10000mAh' },
    rating: 4.4,
    review_count: 745,
    availability: 'in_stock',
    merchant_name: 'Xiaomi Global',
    product_url: 'https://www.mi.com/'
  },
  // WATCHES
  {
    slug: 'apple-watch-ultra-2',
    title: 'Apple Watch Ultra 2',
    brand: 'Apple',
    category: 'Watches',
    description: 'Premium smartwatch with advanced health and fitness features',
    images: ['https://www.apple.com/newsroom/images/product/watch/standard/Apple-Watch-Ultra-2-hero-220920.jpg.large.jpg'],
    current_price: 799.99,
    currency: 'USD',
    specs: { processor: 'S9', display: '2.0 inch Retina', battery: '36 hours', water_resistance: '100m', colors: 'Titanium' },
    rating: 4.8,
    review_count: 1923,
    availability: 'in_stock',
    merchant_name: 'Apple Store',
    product_url: 'https://www.apple.com/apple-watch-ultra'
  },
  {
    slug: 'samsung-galaxy-watch-6',
    title: 'Samsung Galaxy Watch 6 Classic',
    brand: 'Samsung',
    category: 'Watches',
    description: 'Elegant smartwatch with rotating bezel and AMOLED display',
    images: ['https://images.samsung.com/us/wearables/galaxy-watch-6.jpg'],
    current_price: 399.99,
    currency: 'USD',
    specs: { processor: 'Exynos', display: '1.4 inch AMOLED', battery: '40 hours', water_resistance: '50m', colors: 'Black/Silver' },
    rating: 4.6,
    review_count: 1567,
    availability: 'in_stock',
    merchant_name: 'Samsung Official',
    product_url: 'https://www.samsung.com/us/wearables/'
  },
  {
    slug: 'garmin-epix-gen-2',
    title: 'Garmin Epix Gen 2',
    brand: 'Garmin',
    category: 'Watches',
    description: 'Advanced sports watch with AMOLED display and GPS',
    images: ['https://garmin.com/watch-epix.jpg'],
    current_price: 599.99,
    currency: 'USD',
    specs: { display: '1.3 inch AMOLED', battery: '11 days', gps: 'Multi-band', water_resistance: '100m', sports_modes: '170+' },
    rating: 4.7,
    review_count: 1234,
    availability: 'in_stock',
    merchant_name: 'Garmin',
    product_url: 'https://www.garmin.com/'
  },
  {
    slug: 'fitbit-sense-2',
    title: 'Fitbit Sense 2',
    brand: 'Google',
    category: 'Watches',
    description: 'Health-focused smartwatch with ECG and stress tracking',
    images: ['https://fitbit.com/sense-2.jpg'],
    current_price: 299.99,
    currency: 'USD',
    specs: { display: 'AMOLED', battery: '6+ days', health_features: 'ECG/SpO2/Stress', water_resistance: '50m', colors: 'Black/White/Gold' },
    rating: 4.5,
    review_count: 945,
    availability: 'in_stock',
    merchant_name: 'Google Store',
    product_url: 'https://www.fitbit.com/'
  },
  {
    slug: 'xiaomi-watch-s1-pro',
    title: 'Xiaomi Watch S1 Pro',
    brand: 'Xiaomi',
    category: 'Watches',
    description: 'Affordable smartwatch with excellent display',
    images: ['https://xiaomi.com/watch-s1-pro.jpg'],
    current_price: 199.99,
    currency: 'USD',
    specs: { display: '1.43 inch AMOLED', battery: '12 days', gps: 'Dual-band', water_resistance: '50m', colors: 'Black/Silver' },
    rating: 4.4,
    review_count: 723,
    availability: 'in_stock',
    merchant_name: 'Xiaomi Global',
    product_url: 'https://www.mi.com/'
  },
  // LAPTOPS
  {
    slug: 'macbook-pro-16',
    title: 'MacBook Pro 16-inch M3 Max',
    brand: 'Apple',
    category: 'Laptops',
    description: 'Powerful laptop for professionals and creators',
    images: ['https://www.apple.com/newsroom/images/product/macbook-pro/standard/Apple-MacBook-Pro-M3-Max-16-inch-2023_hero.jpg.large.jpg'],
    current_price: 3499.99,
    currency: 'USD',
    specs: { processor: 'M3 Max', memory: '36GB/48GB', storage: '512GB/1TB/2TB/4TB', display: '16 inch Liquid Retina XDR', gpu: '30-core GPU', battery: '17 hours' },
    rating: 4.9,
    review_count: 2456,
    availability: 'in_stock',
    merchant_name: 'Apple Store',
    product_url: 'https://www.apple.com/macbook-pro'
  },
  {
    slug: 'dell-xps-17',
    title: 'Dell XPS 17 (9730)',
    brand: 'Dell',
    category: 'Laptops',
    description: 'Premium laptop with stunning InfinityEdge display',
    images: ['https://dell.com/xps-17.jpg'],
    current_price: 2599.99,
    currency: 'USD',
    specs: { processor: 'Intel Core i9 13th Gen', memory: '32GB', storage: '1TB SSD', display: '17 inch InfinityEdge FHD+', gpu: 'RTX 4080', battery: 'Dual battery' },
    rating: 4.7,
    review_count: 1834,
    availability: 'in_stock',
    merchant_name: 'Dell',
    product_url: 'https://www.dell.com/'
  },
  {
    slug: 'lenovo-thinkpad-x1-carbon',
    title: 'Lenovo ThinkPad X1 Carbon Gen 11',
    brand: 'Lenovo',
    category: 'Laptops',
    description: 'Business laptop with exceptional keyboard and portability',
    images: ['https://lenovo.com/thinkpad-x1-carbon.jpg'],
    current_price: 1799.99,
    currency: 'USD',
    specs: { processor: 'Intel Core i7 13th Gen', memory: '16GB/32GB', storage: '512GB/1TB SSD', display: '14 inch FHD+', gpu: 'Iris Xe', battery: '24 hours' },
    rating: 4.6,
    review_count: 1567,
    availability: 'in_stock',
    merchant_name: 'Lenovo',
    product_url: 'https://www.lenovo.com/'
  },
  {
    slug: 'asus-vivobook-pro-16',
    title: 'ASUS VivoBook Pro 16 OLED',
    brand: 'ASUS',
    category: 'Laptops',
    description: 'Creative laptop with stunning OLED display',
    images: ['https://asus.com/vivobook-pro.jpg'],
    current_price: 1499.99,
    currency: 'USD',
    specs: { processor: 'Intel Core i9 13th Gen', memory: '32GB DDR5', storage: '1TB SSD', display: '16 inch OLED', gpu: 'RTX 4060', battery: '12 hours' },
    rating: 4.5,
    review_count: 1245,
    availability: 'in_stock',
    merchant_name: 'ASUS',
    product_url: 'https://www.asus.com/'
  },
  {
    slug: 'hp-spectre-x360',
    title: 'HP Spectre x360 14-ea0000',
    brand: 'HP',
    category: 'Laptops',
    description: 'Elegant 2-in-1 laptop with premium design',
    images: ['https://hp.com/spectre-x360.jpg'],
    current_price: 1799.99,
    currency: 'USD',
    specs: { processor: 'Intel Core i7 13th Gen', memory: '32GB', storage: '1TB SSD', display: '14 inch 3K OLED Touch', gpu: 'RTX 4060', battery: '15+ hours' },
    rating: 4.6,
    review_count: 1123,
    availability: 'in_stock',
    merchant_name: 'HP',
    product_url: 'https://www.hp.com/'
  },
  {
    slug: 'msi-stealth-17-studio',
    title: 'MSI Stealth 17 Studio',
    brand: 'MSI',
    category: 'Laptops',
    description: 'Powerful creative laptop with RTX GPU',
    images: ['https://msi.com/stealth-17.jpg'],
    current_price: 2799.99,
    currency: 'USD',
    specs: { processor: 'Intel Core i9 13th Gen', memory: '48GB DDR5', storage: '2TB SSD', display: '17 inch 4K OLED', gpu: 'RTX 4090', battery: '8 hours' },
    rating: 4.7,
    review_count: 934,
    availability: 'in_stock',
    merchant_name: 'MSI',
    product_url: 'https://www.msi.com/'
  },
  // HEADPHONES & AUDIO
  {
    slug: 'sony-wh-1000xm5',
    title: 'Sony WH-1000XM5 Headphones',
    brand: 'Sony',
    category: 'Audio',
    description: 'Premium noise-cancelling wireless headphones',
    images: ['https://i5.walmartimages.com/seo/Sony-WH-1000XM5-The-Best-Wireless-Noise-Canceling-Headphones-Silver_0de627ff-c101-463c-8958-fa565fb0e50a.8b05d95380294e43026de4071a873971.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF'],
    current_price: 399.99,
    currency: 'USD',
    specs: { driver: '40mm', frequency_response: '4-40000Hz', noise_canceling: 'ANC', battery: '8 hours', charging: 'USB-C' },
    rating: 4.8,
    review_count: 3421,
    availability: 'in_stock',
    merchant_name: 'Sony',
    product_url: 'https://electronics.sony.com/'
  },
  {
    slug: 'bose-quietcomfort-ultra',
    title: 'Bose QuietComfort Ultra Headphones',
    brand: 'Bose',
    category: 'Audio',
    description: 'Luxurious noise-cancelling headphones with premium comfort',
    images: ['https://bose.com/quietcomfort-ultra.jpg'],
    current_price: 429.95,
    currency: 'USD',
    specs: { driver: 'Custom drivers', frequency_response: '20-20000Hz', noise_canceling: 'Premium ANC', battery: '6 hours', charging: 'USB-C' },
    rating: 4.7,
    review_count: 2345,
    availability: 'in_stock',
    merchant_name: 'Bose',
    product_url: 'https://www.bose.com/'
  },
  {
    slug: 'apple-airpods-pro-max',
    title: 'Apple AirPods Pro Max',
    brand: 'Apple',
    category: 'Audio',
    description: 'Spatial audio headphones with premium design',
    images: ['https://www.apple.com/newsroom/images/product/airpods/standard/Apple-AirPods-Max-hero-230912.jpg.large.jpg'],
    current_price: 549.00,
    currency: 'USD',
    specs: { driver: '40mm Drivers', audio: 'Spatial Audio', anc: 'Active Noise Canceling', battery: '20 hours', charging: 'USB-C' },
    rating: 4.6,
    review_count: 1834,
    availability: 'in_stock',
    merchant_name: 'Apple Store',
    product_url: 'https://www.apple.com/airpods-pro-max'
  },
  {
    slug: 'sennheiser-momentum-4',
    title: 'Sennheiser MOMENTUM 4',
    brand: 'Sennheiser',
    category: 'Audio',
    description: 'Premium sound quality with exceptional battery life',
    images: ['https://sennheiser.com/momentum-4.jpg'],
    current_price: 499.95,
    currency: 'USD',
    specs: { driver: '42mm', frequency_response: '4-40000Hz', battery: '60 hours', charging: 'USB-C', colors: 'Black/White/Sand' },
    rating: 4.5,
    review_count: 1567,
    availability: 'in_stock',
    merchant_name: 'Sennheiser',
    product_url: 'https://www.sennheiser.com/'
  },
  // MONITORS & DISPLAYS
  {
    slug: 'lg-ultragear-gaming',
    title: 'LG UltraGear 27GP950-B Gaming Monitor',
    brand: 'LG',
    category: 'Monitors',
    description: '240Hz gaming monitor with stunning display',
    images: ['https://gscs.lg.com/gscs/content/dam/lge/en/images/tvs/27gp950-b_front.jpg'],
    current_price: 699.99,
    currency: 'USD',
    specs: { size: '27 inch', resolution: '4K UHD', panel: 'IPS', refresh_rate: '144Hz', response_time: '1ms', hdr: 'HDMI 2.1' },
    rating: 4.7,
    review_count: 1456,
    availability: 'in_stock',
    merchant_name: 'LG',
    product_url: 'https://www.lg.com/'
  },
  {
    slug: 'dell-ultrasharp-32',
    title: 'Dell U3224DE UltraSharp Monitor',
    brand: 'Dell',
    category: 'Monitors',
    description: 'Professional 32-inch monitor for creative work',
    images: ['https://dell.com/ultrasharp-u3224de.jpg'],
    current_price: 3199.99,
    currency: 'USD',
    specs: { size: '32 inch', resolution: '4K UHD', panel: 'IPS', colors: '99.5% DCI-P3', ports: 'Thunderbolt 3', stand: 'Premium ergonomic' },
    rating: 4.8,
    review_count: 923,
    availability: 'in_stock',
    merchant_name: 'Dell',
    product_url: 'https://www.dell.com/'
  },
  {
    slug: 'asus-proart-24',
    title: 'ASUS PA248QV ProArt Monitor',
    brand: 'ASUS',
    category: 'Monitors',
    description: '24-inch professional monitor with accurate colors',
    images: ['https://asus.com/proart-pa248qv.jpg'],
    current_price: 499.99,
    currency: 'USD',
    specs: { size: '24 inch', resolution: 'WUXGA 1920x1200', panel: 'IPS', colors: '99% sRGB', ports: 'HDMI/DP/USB-C', warranty: '3 years' },
    rating: 4.6,
    review_count: 745,
    availability: 'in_stock',
    merchant_name: 'ASUS',
    product_url: 'https://www.asus.com/'
  }
]

async function insertProducts() {
  try {
    console.log(`Inserting ${products.length} products into Supabase...`)
    
    const { data, error } = await supabase
      .from('products')
      .insert(products)
      .select()

    if (error) {
      console.error('Error inserting products:', error)
      process.exit(1)
    }

    console.log(`✅ Successfully inserted ${data?.length || 0} products!`)
    console.log('\nProducts added:')
    data?.forEach(p => console.log(`  - ${p.title}`))
    
    process.exit(0)
  } catch (err) {
    console.error('Fatal error:', err)
    process.exit(1)
  }
}

insertProducts()
