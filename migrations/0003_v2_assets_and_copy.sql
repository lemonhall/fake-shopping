UPDATE products
SET
  title = CASE id
    WHEN 'prod-books-012' THEN 'Mock Catalog Almanac'
    ELSE title
  END,
  image_url = CASE id
    WHEN 'prod-electronics-001' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-002' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-003' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-004' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-005' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-006' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-007' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-008' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-009' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-010' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-011' THEN '/assets/products/electronics.svg'
    WHEN 'prod-electronics-012' THEN '/assets/products/electronics.svg'
    WHEN 'prod-home-kitchen-001' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-002' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-003' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-004' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-005' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-006' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-007' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-008' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-009' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-010' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-011' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-home-kitchen-012' THEN '/assets/products/home-kitchen.svg'
    WHEN 'prod-clothing-001' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-002' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-003' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-004' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-005' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-006' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-007' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-008' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-009' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-010' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-011' THEN '/assets/products/clothing.svg'
    WHEN 'prod-clothing-012' THEN '/assets/products/clothing.svg'
    WHEN 'prod-beauty-001' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-002' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-003' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-004' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-005' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-006' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-007' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-008' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-009' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-010' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-011' THEN '/assets/products/beauty.svg'
    WHEN 'prod-beauty-012' THEN '/assets/products/beauty.svg'
    WHEN 'prod-books-001' THEN '/assets/products/books.svg'
    WHEN 'prod-books-002' THEN '/assets/products/books.svg'
    WHEN 'prod-books-003' THEN '/assets/products/books.svg'
    WHEN 'prod-books-004' THEN '/assets/products/books.svg'
    WHEN 'prod-books-005' THEN '/assets/products/books.svg'
    WHEN 'prod-books-006' THEN '/assets/products/books.svg'
    WHEN 'prod-books-007' THEN '/assets/products/books.svg'
    WHEN 'prod-books-008' THEN '/assets/products/books.svg'
    WHEN 'prod-books-009' THEN '/assets/products/books.svg'
    WHEN 'prod-books-010' THEN '/assets/products/books.svg'
    WHEN 'prod-books-011' THEN '/assets/products/books.svg'
    WHEN 'prod-books-012' THEN '/assets/products/books.svg'
    WHEN 'prod-toys-001' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-002' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-003' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-004' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-005' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-006' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-007' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-008' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-009' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-010' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-011' THEN '/assets/products/toys.svg'
    WHEN 'prod-toys-012' THEN '/assets/products/toys.svg'
    WHEN 'prod-sports-001' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-002' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-003' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-004' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-005' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-006' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-007' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-008' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-009' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-010' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-011' THEN '/assets/products/sports.svg'
    WHEN 'prod-sports-012' THEN '/assets/products/sports.svg'
    WHEN 'prod-food-001' THEN '/assets/products/food.svg'
    WHEN 'prod-food-002' THEN '/assets/products/food.svg'
    WHEN 'prod-food-003' THEN '/assets/products/food.svg'
    WHEN 'prod-food-004' THEN '/assets/products/food.svg'
    WHEN 'prod-food-005' THEN '/assets/products/food.svg'
    WHEN 'prod-food-006' THEN '/assets/products/food.svg'
    WHEN 'prod-food-007' THEN '/assets/products/food.svg'
    WHEN 'prod-food-008' THEN '/assets/products/food.svg'
    WHEN 'prod-food-009' THEN '/assets/products/food.svg'
    WHEN 'prod-food-010' THEN '/assets/products/food.svg'
    WHEN 'prod-food-011' THEN '/assets/products/food.svg'
    WHEN 'prod-food-012' THEN '/assets/products/food.svg'
    WHEN 'prod-office-001' THEN '/assets/products/office.svg'
    WHEN 'prod-office-002' THEN '/assets/products/office.svg'
    WHEN 'prod-office-003' THEN '/assets/products/office.svg'
    WHEN 'prod-office-004' THEN '/assets/products/office.svg'
    WHEN 'prod-office-005' THEN '/assets/products/office.svg'
    WHEN 'prod-office-006' THEN '/assets/products/office.svg'
    WHEN 'prod-office-007' THEN '/assets/products/office.svg'
    WHEN 'prod-office-008' THEN '/assets/products/office.svg'
    WHEN 'prod-office-009' THEN '/assets/products/office.svg'
    WHEN 'prod-office-010' THEN '/assets/products/office.svg'
    WHEN 'prod-office-011' THEN '/assets/products/office.svg'
    WHEN 'prod-office-012' THEN '/assets/products/office.svg'
    WHEN 'prod-pet-supplies-001' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-002' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-003' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-004' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-005' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-006' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-007' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-008' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-009' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-010' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-011' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-pet-supplies-012' THEN '/assets/products/pet-supplies.svg'
    WHEN 'prod-outdoor-001' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-002' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-003' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-004' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-005' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-006' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-007' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-008' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-009' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-010' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-011' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-outdoor-012' THEN '/assets/products/outdoor.svg'
    WHEN 'prod-automotive-001' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-002' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-003' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-004' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-005' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-006' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-007' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-008' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-009' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-010' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-011' THEN '/assets/products/automotive.svg'
    WHEN 'prod-automotive-012' THEN '/assets/products/automotive.svg'
    ELSE image_url
  END,
  description = CASE id
    WHEN 'prod-electronics-001' THEN 'Noise Canceling Headphones for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-002' THEN 'Pocket Power Bank for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-003' THEN 'Smart Desk Lamp for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-004' THEN 'Bluetooth Speaker Cube for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-005' THEN 'USB-C Cable Trio for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-006' THEN 'Mini Mechanical Keyboard for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-007' THEN 'Ergonomic Wireless Mouse for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-008' THEN 'Tablet Stand Pro for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-009' THEN 'Webcam Privacy Slider Pack for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-010' THEN 'Home Router Antenna Booster for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-011' THEN 'Action Camera Starter Kit for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-electronics-012' THEN 'Portable SSD 2TB for desk setups, travel bags, and late-night charging routines; with clear controls, compact packaging, and spec-forward details.'
    WHEN 'prod-home-kitchen-001' THEN 'Cast Iron Skillet for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-002' THEN 'Glass Storage Jar Set for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-003' THEN 'Cordless Hand Vacuum for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-004' THEN 'Bamboo Cutting Board for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-005' THEN 'Air Fryer Basket Liners for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-006' THEN 'Cotton Bath Towel Pair for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-007' THEN 'Ceramic Dinner Plate Set for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-008' THEN 'Memory Foam Pillow for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-009' THEN 'Magnetic Spice Rack for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-010' THEN 'Laundry Basket Slim for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-011' THEN 'Electric Kettle Matte for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-home-kitchen-012' THEN 'Nonstick Saucepan for weekday kitchens, rental apartments, and small storage corners; with sturdy materials, easy cleaning notes, and practical sizing.'
    WHEN 'prod-clothing-001' THEN 'Classic Cotton T-Shirt for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-002' THEN 'Lightweight Hoodie for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-003' THEN 'Stretch Denim Jeans for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-004' THEN 'Merino Blend Socks for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-005' THEN 'Packable Rain Jacket for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-006' THEN 'Canvas Belt for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-007' THEN 'Running Shorts for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-008' THEN 'Knit Beanie for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-009' THEN 'Oxford Shirt for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-010' THEN 'Fleece Joggers for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-011' THEN 'Travel Cap for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-clothing-012' THEN 'Puffer Vest for daily outfits, errands, and soft home-office rotations; with easy-care fabric notes, simple styling, and dependable sizing.'
    WHEN 'prod-beauty-001' THEN 'Daily Face Cleanser for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-002' THEN 'Hydrating Serum for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-003' THEN 'Sunscreen SPF50 for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-004' THEN 'Lip Balm Trio for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-005' THEN 'Travel Grooming Kit for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-006' THEN 'Hand Cream Set for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-007' THEN 'Bamboo Cotton Pads for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-008' THEN 'Matte Hair Clay for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-009' THEN 'Body Wash Citrus for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-010' THEN 'Facial Roller for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-011' THEN 'Shampoo Bar for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-beauty-012' THEN 'Sleep Mask Silk-ish for low-fuss grooming shelves and quick morning routines; with gentle-use notes, travel-ready packaging, and clear application cues.'
    WHEN 'prod-books-001' THEN 'Systems That Pretend to Scale for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-002' THEN 'Cooking for Weeknights for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-003' THEN 'Pocket Guide to Fake Logistics for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-004' THEN 'Quiet Interfaces for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-005' THEN 'Mystery at Checkout for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-006' THEN 'Gardening in Small Spaces for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-007' THEN 'The Order State Machine for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-008' THEN 'Travel Without Leaving Home for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-009' THEN 'Budgeting for Fake Deals for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-010' THEN 'Modern CSS Field Notes for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-011' THEN 'Bedtime Debugging Stories for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-books-012' THEN 'Mock Catalog Almanac for commutes, quiet evenings, and suspiciously productive weekends; with a focused premise, readable pacing, and shelf-friendly format.'
    WHEN 'prod-toys-001' THEN 'Magnetic Building Tiles for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-002' THEN 'Wooden Puzzle Box for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-003' THEN 'Remote Control Mini Car for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-004' THEN 'Plush Cloud Pillow for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-005' THEN 'Science Experiment Cards for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-006' THEN 'Stacking Ring Set for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-007' THEN 'Mini Art Easel for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-008' THEN 'Dinosaur Figure Pack for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-009' THEN 'Foam Dart Refill for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-010' THEN 'Robot Coding Toy for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-011' THEN 'Card Game Party Box for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-toys-012' THEN 'Bubble Wand Bundle for rainy afternoons, gift drawers, and shared living-room play; with bright pieces, simple setup, and easy storage after playtime.'
    WHEN 'prod-sports-001' THEN 'Yoga Mat Grip Plus for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-002' THEN 'Adjustable Dumbbell Pair for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-003' THEN 'Resistance Band Set for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-004' THEN 'Stainless Water Bottle for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-005' THEN 'Running Waist Pack for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-006' THEN 'Foam Roller for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-007' THEN 'Cycling Gloves for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-008' THEN 'Jump Rope Speed for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-009' THEN 'Training Cones Set for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-010' THEN 'Tennis Grip Tape for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-011' THEN 'Hiking Socks Twin Pack for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-sports-012' THEN 'Basketball Indoor Outdoor for home workouts, park sessions, and low-commitment training plans; with durable touch points, compact storage, and clear use guidance.'
    WHEN 'prod-food-001' THEN 'Roasted Coffee Beans for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-002' THEN 'Oat Crunch Granola for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-003' THEN 'Chili Crisp Jar for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-004' THEN 'Green Tea Sampler for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-005' THEN 'Protein Bar Variety for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-006' THEN 'Dried Mango Slices for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-007' THEN 'Instant Noodle Deluxe for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-008' THEN 'Honey Almond Mix for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-009' THEN 'Sparkling Water Pack for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-010' THEN 'Peanut Butter Smooth for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-011' THEN 'Dark Chocolate Squares for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-food-012' THEN 'Trail Mix Classic for pantry shelves, desk snacks, and lazy weekend restocks; with familiar flavors, tidy packaging, and clear serving ideas.'
    WHEN 'prod-office-001' THEN 'Gel Pen Black 12 Pack for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-002' THEN 'A5 Notebook Grid for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-003' THEN 'Laptop Stand Aluminum for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-004' THEN 'Desk Cable Clips for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-005' THEN 'Monitor Memo Board for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-006' THEN 'Paper Tray Stack for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-007' THEN 'Desk Mat Large for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-008' THEN 'Sticky Notes Cube for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-009' THEN 'USB Desk Fan for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-010' THEN 'Document Folder Set for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-011' THEN 'Whiteboard Markers for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-office-012' THEN 'Ergonomic Foot Rest for focused desks, cable-heavy workstations, and paper-control habits; with tidy dimensions, durable surfaces, and repeat-use practicality.'
    WHEN 'prod-pet-supplies-001' THEN 'Pet Bowl Stainless Pair for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-002' THEN 'Cat Scratcher Board for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-003' THEN 'Dog Leash Reflective for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-004' THEN 'Pet Grooming Brush for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-005' THEN 'Treat Pouch Clip for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-006' THEN 'Window Perch for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-007' THEN 'Waste Bag Refill for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-008' THEN 'Pet Travel Mat for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-009' THEN 'Feather Wand Toy for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-010' THEN 'Slow Feeder Bowl for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-011' THEN 'Pet ID Tag Blank for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-pet-supplies-012' THEN 'Cozy Pet Blanket for small homes, daily walks, and calm feeding corners; with washable surfaces, simple handling, and easy storage.'
    WHEN 'prod-outdoor-001' THEN 'Compact Camping Chair for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-002' THEN 'LED Headlamp for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-003' THEN 'Picnic Blanket for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-004' THEN 'Insulated Cooler Bag for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-005' THEN 'Trekking Pole Pair for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-006' THEN 'Dry Bag 10L for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-007' THEN 'Mosquito Repellent Clips for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-008' THEN 'Travel Hammock for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-009' THEN 'Fire Starter Kit for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-010' THEN 'Foldable Shovel for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-011' THEN 'Camping Mug Steel for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-outdoor-012' THEN 'Portable Lantern for park days, balcony breaks, and light weekend packing; with portable shapes, weather-aware materials, and quick setup.'
    WHEN 'prod-automotive-001' THEN 'Car Phone Mount for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-002' THEN 'Microfiber Towel Pack for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-003' THEN 'Tire Pressure Gauge for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-004' THEN 'Trunk Organizer for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-005' THEN 'Dashboard Dust Brush for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-006' THEN 'Seat Gap Filler Pair for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-007' THEN 'Car Charger USB-C for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-008' THEN 'Windshield Sun Shade for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-009' THEN 'Emergency Safety Hammer for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-010' THEN 'Air Freshener Forest for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-011' THEN 'Scratch Remover Cloth for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    WHEN 'prod-automotive-012' THEN 'Portable Tire Inflator for daily commutes, trunk organization, and practical cabin upgrades; with compact storage, simple mounting, and road-trip friendly use.'
    ELSE description
  END
WHERE id IN (
  'prod-electronics-001',
  'prod-electronics-002',
  'prod-electronics-003',
  'prod-electronics-004',
  'prod-electronics-005',
  'prod-electronics-006',
  'prod-electronics-007',
  'prod-electronics-008',
  'prod-electronics-009',
  'prod-electronics-010',
  'prod-electronics-011',
  'prod-electronics-012',
  'prod-home-kitchen-001',
  'prod-home-kitchen-002',
  'prod-home-kitchen-003',
  'prod-home-kitchen-004',
  'prod-home-kitchen-005',
  'prod-home-kitchen-006',
  'prod-home-kitchen-007',
  'prod-home-kitchen-008',
  'prod-home-kitchen-009',
  'prod-home-kitchen-010',
  'prod-home-kitchen-011',
  'prod-home-kitchen-012',
  'prod-clothing-001',
  'prod-clothing-002',
  'prod-clothing-003',
  'prod-clothing-004',
  'prod-clothing-005',
  'prod-clothing-006',
  'prod-clothing-007',
  'prod-clothing-008',
  'prod-clothing-009',
  'prod-clothing-010',
  'prod-clothing-011',
  'prod-clothing-012',
  'prod-beauty-001',
  'prod-beauty-002',
  'prod-beauty-003',
  'prod-beauty-004',
  'prod-beauty-005',
  'prod-beauty-006',
  'prod-beauty-007',
  'prod-beauty-008',
  'prod-beauty-009',
  'prod-beauty-010',
  'prod-beauty-011',
  'prod-beauty-012',
  'prod-books-001',
  'prod-books-002',
  'prod-books-003',
  'prod-books-004',
  'prod-books-005',
  'prod-books-006',
  'prod-books-007',
  'prod-books-008',
  'prod-books-009',
  'prod-books-010',
  'prod-books-011',
  'prod-books-012',
  'prod-toys-001',
  'prod-toys-002',
  'prod-toys-003',
  'prod-toys-004',
  'prod-toys-005',
  'prod-toys-006',
  'prod-toys-007',
  'prod-toys-008',
  'prod-toys-009',
  'prod-toys-010',
  'prod-toys-011',
  'prod-toys-012',
  'prod-sports-001',
  'prod-sports-002',
  'prod-sports-003',
  'prod-sports-004',
  'prod-sports-005',
  'prod-sports-006',
  'prod-sports-007',
  'prod-sports-008',
  'prod-sports-009',
  'prod-sports-010',
  'prod-sports-011',
  'prod-sports-012',
  'prod-food-001',
  'prod-food-002',
  'prod-food-003',
  'prod-food-004',
  'prod-food-005',
  'prod-food-006',
  'prod-food-007',
  'prod-food-008',
  'prod-food-009',
  'prod-food-010',
  'prod-food-011',
  'prod-food-012',
  'prod-office-001',
  'prod-office-002',
  'prod-office-003',
  'prod-office-004',
  'prod-office-005',
  'prod-office-006',
  'prod-office-007',
  'prod-office-008',
  'prod-office-009',
  'prod-office-010',
  'prod-office-011',
  'prod-office-012',
  'prod-pet-supplies-001',
  'prod-pet-supplies-002',
  'prod-pet-supplies-003',
  'prod-pet-supplies-004',
  'prod-pet-supplies-005',
  'prod-pet-supplies-006',
  'prod-pet-supplies-007',
  'prod-pet-supplies-008',
  'prod-pet-supplies-009',
  'prod-pet-supplies-010',
  'prod-pet-supplies-011',
  'prod-pet-supplies-012',
  'prod-outdoor-001',
  'prod-outdoor-002',
  'prod-outdoor-003',
  'prod-outdoor-004',
  'prod-outdoor-005',
  'prod-outdoor-006',
  'prod-outdoor-007',
  'prod-outdoor-008',
  'prod-outdoor-009',
  'prod-outdoor-010',
  'prod-outdoor-011',
  'prod-outdoor-012',
  'prod-automotive-001',
  'prod-automotive-002',
  'prod-automotive-003',
  'prod-automotive-004',
  'prod-automotive-005',
  'prod-automotive-006',
  'prod-automotive-007',
  'prod-automotive-008',
  'prod-automotive-009',
  'prod-automotive-010',
  'prod-automotive-011',
  'prod-automotive-012'
);
