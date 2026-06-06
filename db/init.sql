CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(50),
    image TEXT,
    stock INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS customers (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(30),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES customers(id),
    total DECIMAL(10,2) NOT NULL,
    status VARCHAR(30) DEFAULT 'Confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(id),
    product_id INT REFERENCES products(id),
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL
);

INSERT INTO products (name, description, price, category, image, stock) VALUES
('Samsung Galaxy A25', 'Modern Android smartphone with large display and strong battery.', 280.00, 'Phones', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500', 20),
('iPhone 13', 'Apple smartphone with powerful camera, fast performance, and elegant design.', 720.00, 'Phones', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500', 10),
('Tecno Camon 20', 'Affordable smartphone with strong battery and good camera quality.', 190.00, 'Phones', 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500', 25),
('Infinix Hot 40', 'Budget-friendly smartphone for students, browsing, and social media.', 160.00, 'Phones', 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500', 30),
('HP EliteBook Laptop', 'Powerful laptop for students, office work, and online business.', 650.00, 'Computers', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500', 12),
('Dell Latitude 5420', 'Business laptop with reliable performance for office and school work.', 590.00, 'Computers', 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500', 14),
('Lenovo ThinkPad X1', 'Professional laptop with strong security and excellent keyboard.', 850.00, 'Computers', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500', 8),
('Apple MacBook Air M1', 'Lightweight Apple laptop with fast performance and long battery life.', 950.00, 'Computers', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500', 6),
('LG Smart TV 43 Inch', 'Full HD smart television for movies, YouTube, and streaming.', 420.00, 'TVs', 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500', 10),
('Samsung 55 Inch 4K TV', 'Large 4K smart TV with clear picture quality and modern design.', 680.00, 'TVs', 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=500', 7),
('Sony Bravia 50 Inch', 'Premium smart TV with vivid colors and powerful sound system.', 760.00, 'TVs', 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500', 5),
('TCL Android TV 32 Inch', 'Affordable Android TV suitable for bedrooms and small living rooms.', 250.00, 'TVs', 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=500', 15),
('Wireless Headphones', 'Bluetooth headphones with clear sound and long battery life.', 55.00, 'Accessories', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 30),
('JBL Bluetooth Speaker', 'Portable speaker with strong bass for indoor and outdoor use.', 75.00, 'Accessories', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', 18),
('Gaming Keyboard', 'RGB mechanical keyboard for gaming and productivity.', 45.00, 'Accessories', 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500', 25),
('Wireless Mouse', 'Comfortable wireless mouse for office, school, and gaming use.', 18.00, 'Accessories', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500', 40),
('USB-C Charger', 'Fast charger suitable for modern smartphones and tablets.', 22.00, 'Accessories', 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500', 35),
('Apple Watch Series', 'Smart watch for fitness tracking, calls, and notifications.', 220.00, 'Wearables', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 15),
('Samsung Galaxy Watch', 'Smart watch with health tracking, notifications, and long battery life.', 180.00, 'Wearables', 'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500', 13),
('Fitbit Fitness Tracker', 'Lightweight fitness tracker for steps, heart rate, and sleep monitoring.', 95.00, 'Wearables', 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500', 20),
('Canon Printer', 'Color printer for school, home, and office documents.', 180.00, 'Printers', 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500', 8),
('Epson EcoTank Printer', 'Ink-saving printer suitable for businesses and students.', 260.00, 'Printers', 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500', 6),
('External Hard Drive 1TB', 'Portable storage device for files, photos, videos, and backups.', 65.00, 'Storage', 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500', 22),
('Kingston USB Flash 64GB', 'Small and reliable USB flash drive for quick file transfer.', 12.00, 'Storage', 'https://images.unsplash.com/photo-1618410320928-25228d811631?w=500', 50);