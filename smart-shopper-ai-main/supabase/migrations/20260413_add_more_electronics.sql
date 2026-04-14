-- Insert comprehensive electronic devices catalog

INSERT INTO public.products (slug, title, brand, category, description, images, current_price, currency, specs, rating, review_count, availability, merchant_name, product_url) VALUES

-- PHONES
('iphone-15-pro', 'iPhone 15 Pro', 'Apple', 'Phones', 'Premium smartphone with A17 Pro chip and advanced camera system', '["https://www.apple.com/newsroom/images/product/iphone/standard/Apple-iPhone-15-Pro-lineup-hero-220923.jpg.large.jpg"]'::jsonb, 999.99, 'USD', '{"processor":"A17 Pro","memory":"6GB","storage":"128GB/256GB/512GB/1TB","display":"6.1 inch Super Retina XDR","camera":"48MP Pro","battery":"3200mAh"}'::jsonb, 4.8, 2541, 'in_stock', 'Apple Store', 'https://www.apple.com/iphone-15-pro'),

('samsung-galaxy-s24', 'Samsung Galaxy S24 Ultra', 'Samsung', 'Phones', 'Flagship Android phone with Snapdragon 8 Gen 3 and advanced AI features', '["https://images.samsung.com/us/smartphones/galaxy-s24/images/galaxy-s24-hero.jpg"]'::jsonb, 1299.99, 'USD', '{"processor":"Snapdragon 8 Gen 3","memory":"12GB","storage":"256GB/512GB","display":"6.8 inch Dynamic AMOLED","camera":"200MP","battery":"5000mAh"}'::jsonb, 4.7, 1823, 'in_stock', 'Samsung Official', 'https://www.samsung.com/us/mobile/phones/'),

('google-pixel-8', 'Google Pixel 8 Pro', 'Google', 'Phones', 'AI-powered smartphone with exceptional computational photography', '["https://lh3.googleusercontent.com/T0N8RzjUs0n-fJLwXfNqFD01_84iFkVPAMBJBl8N3l0M0EQcXlVblbngQV1Ny1Uyj3sDNjPSKPz6CwJf1CEr=rw"]'::jsonb, 899.99, 'USD', '{"processor":"Google Tensor G3","memory":"12GB","storage":"128GB/256GB/512GB","display":"6.7 inch QHD OLED","camera":"50MP+48MP","battery":"5000mAh"}'::jsonb, 4.6, 1567, 'in_stock', 'Google Store', 'https://store.google.com/us/product/pixel_8_pro'),

('xiaomi-13-ultra', 'Xiaomi 13 Ultra', 'Xiaomi', 'Phones', 'Professional camera smartphone with Leica optics', '["https://i.gsm.ua/img/iphone11-1.jpg"]'::jsonb, 699.99, 'USD', '{"processor":"Snapdragon 8 Gen 2","memory":"12GB","storage":"256GB/512GB","display":"6.73 inch AMOLED","camera":"50MP Ultra","battery":"5000mAh"}'::jsonb, 4.5, 945, 'in_stock', 'Xiaomi Global', 'https://www.mi.com/'),

('oneplus-12', 'OnePlus 12', 'OnePlus', 'Phones', 'Fast and smooth Android flagship with 100W charging', '["https://oasis.opstatics.com/content/dam/oasis/page/2023/in/product/12/hero.png"]'::jsonb, 799.99, 'USD', '{"processor":"Snapdragon 8 Gen 3","memory":"12GB","storage":"256GB","display":"6.82 inch AMOLED","camera":"50MP+48MP","battery":"5400mAh"}'::jsonb, 4.5, 1234, 'in_stock', 'OnePlus Store', 'https://www.oneplus.com/'),

('motorola-edge-50-pro', 'Motorola Edge 50 Pro', 'Motorola', 'Phones', 'Clean Android experience with excellent build quality', '["https://motorola.com/us/smartphones/edge-50-pro.jpg"]'::jsonb, 649.99, 'USD', '{"processor":"Snapdragon 8 Gen 3","memory":"12GB","storage":"256GB","display":"6.7 inch AMOLED","camera":"50MP+50MP","battery":"4500mAh"}'::jsonb, 4.4, 856, 'in_stock', 'Motorola', 'https://www.motorola.com/'),

-- TABLETS
('ipad-pro-12-inch', 'iPad Pro 12.9-inch', 'Apple', 'Tablets', 'Professional tablet with M2 chip and stunning display', '["https://www.apple.com/newsroom/images/2024/05/apple-unveils-the-redesigned-11-inch-and-all-new-13-inch-ipad-air-with-m2/article/Apple-iPad-Air-hero-240507_big.jpg.large.jpg"]'::jsonb, 1299.99, 'USD', '{"processor":"M2","memory":"8GB/16GB","storage":"128GB/256GB/512GB/1TB/2TB","display":"12.9 inch XDR","camera":"12MP+10MP","battery":"10000mAh"}'::jsonb, 4.8, 2100, 'in_stock', 'Apple Store', 'https://www.apple.com/ipad-pro'),

('samsung-galaxy-tab-s10', 'Samsung Galaxy Tab S10 Ultra', 'Samsung', 'Tablets', 'Premium Android tablet with stylus and large display', '["https://images.samsung.com/us/tablets/galaxy-tab-s10-ultra.jpg"]'::jsonb, 1199.99, 'USD', '{"processor":"Snapdragon 8 Gen 3","memory":"12GB","storage":"256GB/512GB","display":"14.6 inch Dynamic AMOLED","camera":"13MP+8MP","battery":"11200mAh"}'::jsonb, 4.6, 1456, 'in_stock', 'Samsung Official', 'https://www.samsung.com/us/tablets/'),

('ipad-air-11-inch', 'iPad Air 11-inch', 'Apple', 'Tablets', 'Versatile tablet with M2 chip and beautiful design', '["https://www.apple.com/newsroom/images/2024/05/apple-unveils-the-redesigned-11-inch-and-all-new-13-inch-ipad-air-with-m2/article/Apple-iPad-Air-hero-240507_big.jpg.large.jpg"]'::jsonb, 799.99, 'USD', '{"processor":"M2","memory":"8GB/16GB","storage":"128GB/256GB/512GB/1TB","display":"11 inch Liquid Retina","camera":"12MP+12MP","battery":"7000mAh"}'::jsonb, 4.7, 1834, 'in_stock', 'Apple Store', 'https://www.apple.com/ipad-air'),

('lenovo-tab-p12-pro', 'Lenovo Tab P12 Pro', 'Lenovo', 'Tablets', 'Productivity tablet with stylus and OLED display', '["https://lenovo.com/tablet-p12-pro.jpg"]'::jsonb, 699.99, 'USD', '{"processor":"Snapdragon 8+ Gen 1","memory":"12GB","storage":"256GB/512GB","display":"12.6 inch OLED","camera":"13MP+13MP","battery":"10100mAh"}'::jsonb, 4.5, 923, 'in_stock', 'Lenovo', 'https://www.lenovo.com/'),

('xiaomi-pad-6s-pro', 'Xiaomi Pad 6S Pro', 'Xiaomi', 'Tablets', 'Affordable high-performance tablet', '["https://i.gsm.ua/tablet.jpg"]'::jsonb, 499.99, 'USD', '{"processor":"Snapdragon 8+ Gen 1","memory":"12GB","storage":"256GB/512GB","display":"12.4 inch IPS LCD","camera":"13MP+20MP","battery":"10000mAh"}'::jsonb, 4.4, 745, 'in_stock', 'Xiaomi Global', 'https://www.mi.com/'),

-- WATCHES
('apple-watch-ultra-2', 'Apple Watch Ultra 2', 'Apple', 'Watches', 'Premium smartwatch with advanced health and fitness features', '["https://www.apple.com/newsroom/images/product/watch/standard/Apple-Watch-Ultra-2-hero-220920.jpg.large.jpg"]'::jsonb, 799.99, 'USD', '{"processor":"S9","display":"2.0 inch Retina","battery":"36 hours","water_resistance":"100m","colors":"Titanium"}'::jsonb, 4.8, 1923, 'in_stock', 'Apple Store', 'https://www.apple.com/apple-watch-ultra'),

('samsung-galaxy-watch-6', 'Samsung Galaxy Watch 6 Classic', 'Samsung', 'Watches', 'Elegant smartwatch with rotating bezel and AMOLED display', '["https://images.samsung.com/us/wearables/galaxy-watch-6.jpg"]'::jsonb, 399.99, 'USD', '{"processor":"Exynos","display":"1.4 inch AMOLED","battery":"40 hours","water_resistance":"50m","colors":"Black/Silver"}'::jsonb, 4.6, 1567, 'in_stock', 'Samsung Official', 'https://www.samsung.com/us/wearables/'),

('garmin-fenix-7x', 'Garmin Epix Gen 2', 'Garmin', 'Watches', 'Advanced sports watch with AMOLED display and GPS', '["https://garmin.com/watch-epix.jpg"]'::jsonb, 599.99, 'USD', '{"display":"1.3 inch AMOLED","battery":"11 days","gps":"Multi-band","water_resistance":"100m","sports_modes":"170+"}'::jsonb, 4.7, 1234, 'in_stock', 'Garmin', 'https://www.garmin.com/'),

('fitbit-sense-2', 'Fitbit Sense 2', 'Google', 'Watches', 'Health-focused smartwatch with ECG and stress tracking', '["https://fitbit.com/sense-2.jpg"]'::jsonb, 299.99, 'USD', '{"display":"AMOLED","battery":"6+ days","health_features":"ECG/SpO2/Stress","water_resistance":"50m","colors":"Black/White/Gold"}'::jsonb, 4.5, 945, 'in_stock', 'Google Store', 'https://www.fitbit.com/'),

('xiaomi-watch-s1-pro', 'Xiaomi Watch S1 Pro', 'Xiaomi', 'Watches', 'Affordable smartwatch with excellent display', '["https://xiaomi.com/watch-s1-pro.jpg"]'::jsonb, 199.99, 'USD', '{"display":"1.43 inch AMOLED","battery":"12 days","gps":"Dual-band","water_resistance":"50m","colors":"Black/Silver"}'::jsonb, 4.4, 723, 'in_stock', 'Xiaomi Global', 'https://www.mi.com/'),

-- LAPTOPS
('macbook-pro-16', 'MacBook Pro 16-inch M3 Max', 'Apple', 'Laptops', 'Powerful laptop for professionals and creators', '["https://www.apple.com/newsroom/images/product/macbook-pro/standard/Apple-MacBook-Pro-M3-Max-16-inch-2023_hero.jpg.large.jpg"]'::jsonb, 3499.99, 'USD', '{"processor":"M3 Max","memory":"36GB/48GB","storage":"512GB/1TB/2TB/4TB","display":"16 inch Liquid Retina XDR","gpu":"30-core GPU","battery":"17 hours"}'::jsonb, 4.9, 2456, 'in_stock', 'Apple Store', 'https://www.apple.com/macbook-pro'),

('dell-xps-17', 'Dell XPS 17 (9730)', 'Dell', 'Laptops', 'Premium laptop with stunning InfinityEdge display', '["https://dell.com/xps-17.jpg"]'::jsonb, 2599.99, 'USD', '{"processor":"Intel Core i9 13th Gen","memory":"32GB","storage":"1TB SSD","display":"17 inch InfinityEdge FHD+","gpu":"RTX 4080","battery":"Dual battery"}'::jsonb, 4.7, 1834, 'in_stock', 'Dell', 'https://www.dell.com/'),

('lenovo-thinkpad-x1-carbon', 'Lenovo ThinkPad X1 Carbon Gen 11', 'Lenovo', 'Laptops', 'Business laptop with exceptional keyboard and portability', '["https://lenovo.com/thinkpad-x1-carbon.jpg"]'::jsonb, 1799.99, 'USD', '{"processor":"Intel Core i7 13th Gen","memory":"16GB/32GB","storage":"512GB/1TB SSD","display":"14 inch FHD+","gpu":"Iris Xe","battery":"24 hours"}'::jsonb, 4.6, 1567, 'in_stock', 'Lenovo', 'https://www.lenovo.com/'),

('asus-vivobook-pro-16', 'ASUS VivoBook Pro 16 OLED', 'ASUS', 'Laptops', 'Creative laptop with stunning OLED display', '["https://asus.com/vivobook-pro.jpg"]'::jsonb, 1499.99, 'USD', '{"processor":"Intel Core i9 13th Gen","memory":"32GB DDR5","storage":"1TB SSD","display":"16 inch OLED","gpu":"RTX 4060","battery":"12 hours"}'::jsonb, 4.5, 1245, 'in_stock', 'ASUS', 'https://www.asus.com/'),

('hp-spectre-x360', 'HP Spectre x360 14-ea0000', 'HP', 'Laptops', 'Elegant 2-in-1 laptop with premium design', '["https://hp.com/spectre-x360.jpg"]'::jsonb, 1799.99, 'USD', '{"processor":"Intel Core i7 13th Gen","memory":"32GB","storage":"1TB SSD","display":"14 inch 3K OLED Touch","gpu":"RTX 4060","battery":"15+ hours"}'::jsonb, 4.6, 1123, 'in_stock', 'HP', 'https://www.hp.com/'),

('msi-stealth-17-studio', 'MSI Stealth 17 Studio', 'MSI', 'Laptops', 'Powerful creative laptop with RTX GPU', '["https://msi.com/stealth-17.jpg"]'::jsonb, 2799.99, 'USD', '{"processor":"Intel Core i9 13th Gen","memory":"48GB DDR5","storage":"2TB SSD","display":"17 inch 4K OLED","gpu":"RTX 4090","battery":"8 hours"}'::jsonb, 4.7, 934, 'in_stock', 'MSI', 'https://www.msi.com/'),

-- HEADPHONES & AUDIO
('sony-wh-1000xm5', 'Sony WH-1000XM5 Headphones', 'Sony', 'Audio', 'Premium noise-cancelling wireless headphones', '["https://i5.walmartimages.com/seo/Sony-WH-1000XM5-The-Best-Wireless-Noise-Canceling-Headphones-Silver_0de627ff-c101-463c-8958-fa565fb0e50a.8b05d95380294e43026de4071a873971.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF"]'::jsonb, 399.99, 'USD', '{"driver":"40mm","frequency_response":"4-40000Hz","noise_canceling":"ANC","battery":"8 hours","charging":"USB-C"}'::jsonb, 4.8, 3421, 'in_stock', 'Sony', 'https://electronics.sony.com/'),

('bose-quietcomfort-ultra', 'Bose QuietComfort Ultra Headphones', 'Bose', 'Audio', 'Luxurious noise-cancelling headphones with premium comfort', '["https://bose.com/quietcomfort-ultra.jpg"]'::jsonb, 429.95, 'USD', '{"driver":"Custom drivers","frequency_response":"20-20000Hz","noise_canceling":"Premium ANC","battery":"6 hours","charging":"USB-C"}'::jsonb, 4.7, 2345, 'in_stock', 'Bose', 'https://www.bose.com/'),

('apple-airpods-pro-max', 'Apple AirPods Pro Max', 'Apple', 'Audio', 'Spatial audio headphones with premium design', '["https://www.apple.com/newsroom/images/product/airpods/standard/Apple-AirPods-Max-hero-230912.jpg.large.jpg"]'::jsonb, 549.00, 'USD', '{"driver":"40mm Drivers","audio":"Spatial Audio","anc":"Active Noise Canceling","battery":"20 hours","charging":"USB-C"}'::jsonb, 4.6, 1834, 'in_stock', 'Apple Store', 'https://www.apple.com/airpods-pro-max'),

('sennheiser-momentum-4', 'Sennheiser MOMENTUM 4', 'Sennheiser', 'Audio', 'Premium sound quality with exceptional battery life', '["https://sennheiser.com/momentum-4.jpg"]'::jsonb, 499.95, 'USD', '{"driver":"42mm","frequency_response":"4-40000Hz","battery":"60 hours","charging":"USB-C","colors":"Black/White/Sand"}'::jsonb, 4.5, 1567, 'in_stock', 'Sennheiser', 'https://www.sennheiser.com/'),

-- MONITORS & DISPLAYS
('lg-ultragear-27gp950', 'LG UltraGear 27GP950-B Gaming Monitor', 'LG', 'Monitors', '240Hz gaming monitor with stunning display', '["https://gscs.lg.com/gscs/content/dam/lge/en/images/tvs/27gp950-b_front.jpg"]'::jsonb, 699.99, 'USD', '{"size":"27 inch","resolution":"4K UHD","panel":"IPS","refresh_rate":"144Hz","response_time":"1ms","hdr":"HDMI 2.1"}'::jsonb, 4.7, 1456, 'in_stock', 'LG', 'https://www.lg.com/'),

('dell-ultrasharp-u3224de', 'Dell U3224DE UltraSharp Monitor', 'Dell', 'Monitors', 'Professional 32-inch monitor for creative work', '["https://dell.com/ultrasharp-u3224de.jpg"]'::jsonb, 3199.99, 'USD', '{"size":"32 inch","resolution":"4K UHD","panel":"IPS","colors":"99.5% DCI-P3","ports":"Thunderbolt 3","stand":"Premium ergonomic"}'::jsonb, 4.8, 923, 'in_stock', 'Dell', 'https://www.dell.com/'),

('asus-proart-pa248qv', 'ASUS PA248QV ProArt Monitor', 'ASUS', 'Monitors', '24-inch professional monitor with accurate colors', '["https://asus.com/proart-pa248qv.jpg"]'::jsonb, 499.99, 'USD', '{"size":"24 inch","resolution":"WUXGA 1920x1200","panel":"IPS","colors":"99% sRGB","ports":"HDMI/DP/USB-C","warranty":"3 years"}'::jsonb, 4.6, 745, 'in_stock', 'ASUS', 'https://www.asus.com/');

-- Verify insertion
SELECT COUNT(*) FROM public.products;
