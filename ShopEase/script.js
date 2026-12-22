const products = [
  {id:1,name:"Studio Wireless Headphones",category:"Electronics",price:3499,originalPrice:4299,tag:"BESTSELLER",description:"Immersive sound, considered comfort.",rating:4.8,reviews:128,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"Everyday Ceramic Vase",category:"Lifestyle",price:899,originalPrice:1199,tag:"NEW",description:"A quiet statement for your space.",rating:4.5,reviews:64,image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"Classic Analog Watch",category:"Accessories",price:2299,originalPrice:2799,tag:"POPULAR",description:"A timeless detail, made simple.",rating:4.7,reviews:92,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"Minimal Desk Lamp",category:"Lifestyle",price:1599,originalPrice:1899,tag:"",description:"Soft light for slower evenings.",rating:4.4,reviews:47,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"Everyday Backpack",category:"Accessories",price:1899,originalPrice:2299,tag:"STAFF PICK",description:"Room for everything that matters.",rating:4.6,reviews:83,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"Portable Bluetooth Speaker",category:"Electronics",price:2799,originalPrice:3499,tag:"",description:"Bring a little sound everywhere.",rating:4.7,reviews:115,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"Linen Cushion Cover",category:"Lifestyle",price:699,originalPrice:899,tag:"",description:"An easy refresh for your favourite corner.",rating:4.3,reviews:38,image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"Sculpted Sunglasses",category:"Accessories",price:1299,originalPrice:1699,tag:"NEW",description:"A little shape, a lot of character.",rating:4.5,reviews:71,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85"},
  {id:9,name:"Smart Fitness Watch",category:"Electronics",price:2999,originalPrice:3699,tag:"TRENDING",description:"Track your day with useful smart features.",rating:4.6,reviews:86,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"},
  {id:10,name:"Decorative Table Planter",category:"Lifestyle",price:749,originalPrice:999,tag:"NEW",description:"Bring a fresh touch to your favourite corner.",rating:4.4,reviews:52,image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=85"},
  {id:11,name:"Classic Leather Wallet",category:"Accessories",price:999,originalPrice:1299,tag:"POPULAR",description:"A compact everyday essential.",rating:4.5,reviews:67,image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=85"},
  {id:12,name:"Casual Cotton T-Shirt",category:"Fashion",price:599,originalPrice:799,tag:"BESTSELLER",description:"An easy-to-style everyday favourite.",rating:4.6,reviews:104,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"},
  {id:13,name:"Everyday Sneakers",category:"Fashion",price:1899,originalPrice:2399,tag:"NEW",description:"Comfortable style for everyday plans.",rating:4.7,reviews:91,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"},
  {id:14,name:"Insulated Water Bottle",category:"Home & Kitchen",price:699,originalPrice:899,tag:"STAFF PICK",description:"Keep your favourite drink close by.",rating:4.5,reviews:73,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85"},
  {id:15,name:"Ceramic Dinner Set",category:"Home & Kitchen",price:1499,originalPrice:1899,tag:"HOME EDIT",description:"Simple pieces for everyday meals.",rating:4.4,reviews:48,image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&q=85"},
  {id:16,name:"Daily Skincare Kit",category:"Beauty",price:899,originalPrice:1199,tag:"GLOW PICK",description:"A simple set for your daily routine.",rating:4.6,reviews:112,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"},
  {id:17,name:"Everyday Lip Care Set",category:"Beauty",price:399,originalPrice:549,tag:"NEW",description:"Keep lips feeling soft and comfortable.",rating:4.3,reviews:59,image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85"},
  {id:18,name:"Yoga Exercise Mat",category:"Sports & Fitness",price:1099,originalPrice:1399,tag:"FITNESS PICK",description:"A comfortable base for daily movement.",rating:4.7,reviews:78,image:"https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=700&q=85"},
  {id:19,name:"Wireless Gaming Mouse",category:"Electronics",price:1299,originalPrice:1799,tag:"GAMING PICK",description:"Precise control for work and play.",rating:4.6,reviews:74,image:"https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85"},
  {id:20,name:"Mechanical Keyboard",category:"Electronics",price:2499,originalPrice:3199,tag:"TOP RATED",description:"Comfortable typing with a tactile feel.",rating:4.7,reviews:89,image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85"},
  {id:21,name:"USB-C Fast Charger",category:"Electronics",price:799,originalPrice:1099,tag:"DAILY DEAL",description:"A compact charger for everyday devices.",rating:4.4,reviews:53,image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=700&q=85"},
  {id:22,name:"Noise Cancelling Earbuds",category:"Electronics",price:2199,originalPrice:2799,tag:"TRENDING",description:"Enjoy your playlists with less distraction.",rating:4.6,reviews:97,image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85"},
  {id:23,name:"HD Webcam",category:"Electronics",price:1899,originalPrice:2399,tag:"WORK ESSENTIAL",description:"Clear video for meetings and calls.",rating:4.5,reviews:61,image:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=700&q=85"},
  {id:24,name:"Power Bank 20000mAh",category:"Electronics",price:1599,originalPrice:1999,tag:"TRAVEL PICK",description:"Extra power when you are away from a socket.",rating:4.5,reviews:82,image:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=85"},
  {id:25,name:"Smart LED Desk Light",category:"Electronics",price:1199,originalPrice:1599,tag:"NEW",description:"Adjustable lighting for your workspace.",rating:4.3,reviews:46,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85"},
  {id:26,name:"Portable SSD 1TB",category:"Electronics",price:5999,originalPrice:6999,tag:"POPULAR",description:"Fast and compact storage for your files.",rating:4.8,reviews:103,image:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=700&q=85"},
  {id:27,name:"Tablet Stand",category:"Electronics",price:499,originalPrice:699,tag:"VALUE PICK",description:"A sturdy stand for hands-free viewing.",rating:4.4,reviews:39,image:"https://images.unsplash.com/photo-1589739900243-4b52cd9dd8df?auto=format&fit=crop&w=700&q=85"},
  {id:28,name:"Bluetooth Keyboard",category:"Electronics",price:1399,originalPrice:1799,tag:"SMART BUY",description:"A neat wireless setup for your desk.",rating:4.5,reviews:58,image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85"},
  {id:29,name:"Scented Soy Candle",category:"Lifestyle",price:499,originalPrice:699,tag:"COZY PICK",description:"A gentle fragrance for relaxed evenings.",rating:4.5,reviews:63,image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"},
  {id:30,name:"Decorative Wall Clock",category:"Lifestyle",price:999,originalPrice:1299,tag:"HOME FAVOURITE",description:"A functional accent for your wall.",rating:4.4,reviews:41,image:"https://images.unsplash.com/photo-1563861826100-9cb868FD1c75?auto=format&fit=crop&w=700&q=85"},
  {id:31,name:"Soft Throw Blanket",category:"Lifestyle",price:1199,originalPrice:1599,tag:"COMFORT PICK",description:"Add a soft layer to your favourite spot.",rating:4.7,reviews:88,image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85"},
  {id:32,name:"Minimal Photo Frame",category:"Lifestyle",price:349,originalPrice:499,tag:"NEW",description:"Display a favourite memory in style.",rating:4.3,reviews:34,image:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=85"},
  {id:33,name:"Ceramic Coffee Mug",category:"Lifestyle",price:299,originalPrice:449,tag:"BESTSELLER",description:"A simple mug for your daily coffee.",rating:4.6,reviews:91,image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=85"},
  {id:34,name:"Indoor Plant Pot",category:"Lifestyle",price:599,originalPrice:799,tag:"GREEN CORNER",description:"A clean home for your indoor plants.",rating:4.5,reviews:52,image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=85"},
  {id:35,name:"Wooden Serving Tray",category:"Lifestyle",price:799,originalPrice:1099,tag:"HOSTING PICK",description:"Serve snacks and drinks with ease.",rating:4.4,reviews:37,image:"https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=700&q=85"},
  {id:36,name:"Decorative Bookends",category:"Lifestyle",price:649,originalPrice:899,tag:"DESK STYLE",description:"Keep your favourite books organised.",rating:4.3,reviews:29,image:"https://images.unsplash.com/photo-1495440752748-2c2c6d5b8b6b?auto=format&fit=crop&w=700&q=85"},
  {id:37,name:"Reed Diffuser Set",category:"Lifestyle",price:699,originalPrice:999,tag:"CALM SPACE",description:"A subtle scent for your living space.",rating:4.5,reviews:48,image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85"},
  {id:38,name:"Cotton Bath Towel Set",category:"Lifestyle",price:899,originalPrice:1199,tag:"EVERYDAY COMFORT",description:"Soft and absorbent towels for daily use.",rating:4.6,reviews:76,image:"https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=700&q=85"},
  {id:39,name:"Classic Leather Belt",category:"Accessories",price:799,originalPrice:1099,tag:"STYLE PICK",description:"A versatile finishing touch for outfits.",rating:4.5,reviews:62,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85"},
  {id:40,name:"Polarised Sunglasses",category:"Accessories",price:1499,originalPrice:1899,tag:"TRENDING",description:"A clean everyday look with UV protection.",rating:4.6,reviews:81,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85"},
  {id:41,name:"Canvas Tote Bag",category:"Accessories",price:499,originalPrice:699,tag:"ECO PICK",description:"A lightweight bag for everyday errands.",rating:4.4,reviews:55,image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85"},
  {id:42,name:"Stainless Steel Bracelet",category:"Accessories",price:699,originalPrice:999,tag:"NEW",description:"A subtle accessory for daily styling.",rating:4.3,reviews:32,image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85"},
  {id:43,name:"Travel Passport Wallet",category:"Accessories",price:899,originalPrice:1199,tag:"TRAVEL PICK",description:"Keep travel essentials together.",rating:4.5,reviews:43,image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=85"},
  {id:44,name:"Analog Fashion Watch",category:"Accessories",price:1799,originalPrice:2299,tag:"POPULAR",description:"A classic dial for a polished look.",rating:4.6,reviews:68,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"},
  {id:45,name:"Everyday Crossbody Bag",category:"Accessories",price:1299,originalPrice:1699,tag:"STAFF PICK",description:"Carry the essentials hands-free.",rating:4.5,reviews:59,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85"},
  {id:46,name:"Minimal Pendant Necklace",category:"Accessories",price:599,originalPrice:849,tag:"GIFT PICK",description:"A simple piece for everyday wear.",rating:4.4,reviews:47,image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85"},
  {id:47,name:"Card Holder Wallet",category:"Accessories",price:549,originalPrice:749,tag:"COMPACT PICK",description:"Keep your cards organised and close.",rating:4.3,reviews:36,image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=85"},
  {id:48,name:"Sports Cap",category:"Accessories",price:399,originalPrice:599,tag:"CASUAL PICK",description:"A comfortable cap for sunny days.",rating:4.4,reviews:42,image:"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=85"},
  {id:49,name:"Relaxed Fit Hoodie",category:"Fashion",price:1299,originalPrice:1699,tag:"WINTER PICK",description:"A relaxed layer for cooler days.",rating:4.6,reviews:87,image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85"},
  {id:50,name:"Classic Denim Jeans",category:"Fashion",price:1599,originalPrice:2099,tag:"BESTSELLER",description:"An easy pair for everyday outfits.",rating:4.5,reviews:93,image:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85"},
  {id:51,name:"Floral Summer Dress",category:"Fashion",price:1399,originalPrice:1799,tag:"NEW SEASON",description:"A light and easy style for sunny days.",rating:4.4,reviews:57,image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85"},
  {id:52,name:"Formal Office Shirt",category:"Fashion",price:999,originalPrice:1299,tag:"WORKWEAR",description:"A smart staple for weekday dressing.",rating:4.5,reviews:72,image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=85"},
  {id:53,name:"Cotton Kurta",category:"Fashion",price:899,originalPrice:1199,tag:"ETHNIC EDIT",description:"An easy traditional look for daily wear.",rating:4.6,reviews:66,image:"https://images.unsplash.com/photo-1583391733958-d1cf4c3f0b8b?auto=format&fit=crop&w=700&q=85"},
  {id:54,name:"Running Track Pants",category:"Fashion",price:799,originalPrice:1099,tag:"ACTIVE STYLE",description:"Flexible comfort for busy days.",rating:4.4,reviews:49,image:"https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=85"},
  {id:55,name:"Casual Polo T-Shirt",category:"Fashion",price:699,originalPrice:949,tag:"SMART CASUAL",description:"A versatile option for relaxed outings.",rating:4.5,reviews:61,image:"https://images.unsplash.com/photo-1625910513413-5fc45e2f7c12?auto=format&fit=crop&w=700&q=85"},
  {id:56,name:"Women's Everyday Top",category:"Fashion",price:749,originalPrice:999,tag:"POPULAR",description:"An easy-to-pair top for everyday wear.",rating:4.3,reviews:44,image:"https://images.unsplash.com/photo-1564257577-7a5d4f1c5c4d?auto=format&fit=crop&w=700&q=85"},
  {id:57,name:"Lightweight Windcheater",category:"Fashion",price:1699,originalPrice:2199,tag:"OUTDOOR PICK",description:"A light layer for breezy weather.",rating:4.5,reviews:53,image:"https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=700&q=85"},
  {id:58,name:"Comfort Joggers",category:"Fashion",price:899,originalPrice:1199,tag:"COMFORT PICK",description:"Soft joggers for relaxed everyday wear.",rating:4.6,reviews:79,image:"https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=85"},
  {id:59,name:"Non-Stick Frying Pan",category:"Home & Kitchen",price:899,originalPrice:1199,tag:"KITCHEN PICK",description:"A practical pan for everyday cooking.",rating:4.5,reviews:84,image:"https://images.unsplash.com/photo-1584990347449-a8d7b6f6f0f5?auto=format&fit=crop&w=700&q=85"},
  {id:60,name:"Glass Storage Jar Set",category:"Home & Kitchen",price:649,originalPrice:899,tag:"ORGANISE",description:"Keep pantry essentials neatly stored.",rating:4.4,reviews:51,image:"https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=700&q=85"},
  {id:61,name:"Electric Kettle",category:"Home & Kitchen",price:1199,originalPrice:1599,tag:"DAILY ESSENTIAL",description:"Boil water quickly for your daily routine.",rating:4.6,reviews:97,image:"https://images.unsplash.com/photo-1594213114663-d94db9b1716a?auto=format&fit=crop&w=700&q=85"},
  {id:62,name:"Reusable Food Containers",category:"Home & Kitchen",price:499,originalPrice:699,tag:"SMART STORAGE",description:"Pack and store meals with ease.",rating:4.3,reviews:45,image:"https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=700&q=85"},
  {id:63,name:"Kitchen Knife Set",category:"Home & Kitchen",price:999,originalPrice:1399,tag:"CHEF'S PICK",description:"Useful everyday knives for meal prep.",rating:4.4,reviews:58,image:"https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=700&q=85"},
  {id:64,name:"Cotton Table Runner",category:"Home & Kitchen",price:549,originalPrice:749,tag:"TABLE STYLE",description:"A simple refresh for your dining table.",rating:4.5,reviews:39,image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85"},
  {id:65,name:"Stainless Steel Lunch Box",category:"Home & Kitchen",price:699,originalPrice:949,tag:"ON THE GO",description:"Carry home-cooked meals conveniently.",rating:4.5,reviews:73,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85"},
  {id:66,name:"Manual Coffee Maker",category:"Home & Kitchen",price:1499,originalPrice:1899,tag:"COFFEE TIME",description:"Brew a fresh cup at home.",rating:4.6,reviews:64,image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=85"},
  {id:67,name:"Kitchen Apron",category:"Home & Kitchen",price:399,originalPrice:549,tag:"NEW",description:"A comfortable layer for cooking and baking.",rating:4.3,reviews:31,image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85"},
  {id:68,name:"Serving Bowl Set",category:"Home & Kitchen",price:799,originalPrice:1099,tag:"DINING EDIT",description:"Serve everyday meals and snacks neatly.",rating:4.4,reviews:42,image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&q=85"},
  {id:69,name:"Hydrating Face Moisturiser",category:"Beauty",price:499,originalPrice:699,tag:"GLOW PICK",description:"A daily moisturiser for soft-feeling skin.",rating:4.6,reviews:102,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"},
  {id:70,name:"Gentle Face Cleanser",category:"Beauty",price:349,originalPrice:499,tag:"DAILY CARE",description:"A gentle cleanse for your daily routine.",rating:4.5,reviews:88,image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85"},
  {id:71,name:"Vitamin C Face Serum",category:"Beauty",price:699,originalPrice:899,tag:"BRIGHTENING PICK",description:"A lightweight serum for your skincare routine.",rating:4.5,reviews:91,image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85"},
  {id:72,name:"Aloe Vera Body Gel",category:"Beauty",price:299,originalPrice:449,tag:"FRESH FEEL",description:"A light gel for a refreshing feel.",rating:4.4,reviews:56,image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85"},
  {id:73,name:"Makeup Brush Set",category:"Beauty",price:599,originalPrice:799,tag:"BEAUTY TOOL",description:"A useful set for everyday makeup.",rating:4.5,reviews:63,image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85"},
  {id:74,name:"Matte Lipstick",category:"Beauty",price:399,originalPrice:549,tag:"POPULAR",description:"A comfortable colour for your look.",rating:4.3,reviews:74,image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85"},
  {id:75,name:"Body Lotion",category:"Beauty",price:449,originalPrice:599,tag:"SOFT SKIN",description:"Everyday hydration for smooth-feeling skin.",rating:4.5,reviews:69,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"},
  {id:76,name:"Hair Care Shampoo",category:"Beauty",price:399,originalPrice:549,tag:"HAIR CARE",description:"A gentle everyday hair-wash essential.",rating:4.4,reviews:58,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"},
  {id:77,name:"Compact Makeup Mirror",category:"Beauty",price:249,originalPrice:349,tag:"ON THE GO",description:"A handy mirror for quick touch-ups.",rating:4.2,reviews:33,image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85"},
  {id:78,name:"Sunscreen Lotion SPF 50",category:"Beauty",price:599,originalPrice:799,tag:"SUN CARE",description:"Daily sun protection for outdoor routines.",rating:4.6,reviews:95,image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=85"},
  {id:79,name:"Adjustable Dumbbell",category:"Sports & Fitness",price:2499,originalPrice:3199,tag:"STRENGTH PICK",description:"A versatile option for home workouts.",rating:4.6,reviews:78,image:"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85"},
  {id:80,name:"Resistance Band Set",category:"Sports & Fitness",price:499,originalPrice:699,tag:"TRAIN SMART",description:"Add resistance to your home exercises.",rating:4.5,reviews:86,image:"https://images.unsplash.com/photo-1599058917212-d750089bc07b?auto=format&fit=crop&w=700&q=85"},
  {id:81,name:"Stainless Steel Shaker",category:"Sports & Fitness",price:399,originalPrice:549,tag:"GYM ESSENTIAL",description:"Mix your workout drink on the go.",rating:4.4,reviews:49,image:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85"},
  {id:82,name:"Skipping Rope",category:"Sports & Fitness",price:299,originalPrice:449,tag:"CARDIO PICK",description:"A simple tool for quick cardio sessions.",rating:4.5,reviews:71,image:"https://images.unsplash.com/photo-1599058917212-d750089bc07b?auto=format&fit=crop&w=700&q=85"},
  {id:83,name:"Yoga Block Pair",category:"Sports & Fitness",price:449,originalPrice:599,tag:"YOGA ESSENTIAL",description:"Support balance and comfortable stretches.",rating:4.6,reviews:52,image:"https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=700&q=85"},
  {id:84,name:"Sports Training Gloves",category:"Sports & Fitness",price:599,originalPrice:799,tag:"GRIP PICK",description:"A comfortable grip for training sessions.",rating:4.3,reviews:38,image:"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85"},
  {id:85,name:"Gym Duffel Bag",category:"Sports & Fitness",price:999,originalPrice:1299,tag:"CARRY ALL",description:"Keep workout essentials organised.",rating:4.5,reviews:64,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85"},
  {id:86,name:"Foam Roller",category:"Sports & Fitness",price:799,originalPrice:1099,tag:"RECOVERY PICK",description:"A useful tool for post-workout recovery.",rating:4.4,reviews:47,image:"https://images.unsplash.com/photo-1599058917212-d750089bc07b?auto=format&fit=crop&w=700&q=85"},
  {id:87,name:"Sports Water Bottle",category:"Sports & Fitness",price:349,originalPrice:499,tag:"HYDRATION",description:"Stay hydrated during everyday activity.",rating:4.5,reviews:59,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85"},
  {id:88,name:"Fitness Jump Trainer",category:"Sports & Fitness",price:699,originalPrice:949,tag:"ACTIVE PICK",description:"Add variety to your home fitness routine.",rating:4.3,reviews:35,image:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85"}
];

const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
let cart = readStore("shopease-cart", []);
let wishlist = readStore("shopease-wishlist", []);
let orders = readStore("shopease-orders", []);
let activeCategory = "All";
let searchTerm = "";
let appliedCoupon = "";
let discountRate = 0;

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function formatPrice(amount) { return "₹" + Math.round(amount).toLocaleString("en-IN"); }
function persist(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function saveCart() { persist("shopease-cart", cart); }
function getCartQuantity() { return cart.reduce((sum, item) => sum + item.quantity, 0); }
function getSubtotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}
function isWishlisted(id) { return wishlist.includes(id); }
function discountPercent(product) { return Math.round((1 - product.price / product.originalPrice) * 100); }

function renderProducts() {
  document.querySelectorAll(".category-tab").forEach(tab => {
    const category = tab.dataset.category;
    const count = category === "All" ? products.length : products.filter(product => product.category === category).length;
    const countBadge = tab.querySelector("span");
    if (countBadge) countBadge.textContent = String(count).padStart(2, "0");
  });
  let visibleProducts = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
  const sortValue = document.getElementById("sortSelect").value;
  if (sortValue === "low") visibleProducts.sort((a,b) => a.price-b.price);
  if (sortValue === "high") visibleProducts.sort((a,b) => b.price-a.price);
  if (sortValue === "name") visibleProducts.sort((a,b) => a.name.localeCompare(b.name));
  document.getElementById("resultCount").textContent = `Showing ${visibleProducts.length} product${visibleProducts.length === 1 ? "" : "s"}`;
  document.getElementById("emptyState").classList.toggle("hidden", visibleProducts.length !== 0);
  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/product-fallback.svg'">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <span class="discount-badge">${discountPercent(product)}% OFF</span>
        <button class="wishlist-heart ${isWishlisted(product.id) ? "is-saved" : ""}" data-wishlist="${product.id}" aria-label="Toggle wishlist">${isWishlisted(product.id) ? "♥" : "♡"}</button>
        <button class="quick-add" data-add="${product.id}">Add to cart +</button>
      </div>
      <div class="product-info">
        <div class="product-meta">
          <div><h3 class="product-name">${product.name}</h3><span class="product-category">${product.category}</span></div>
          <span class="product-price">${formatPrice(product.price)}</span>
        </div>
        <div class="rating-line"><span class="stars">★★★★★</span><strong>${product.rating}</strong><span>(${product.reviews})</span></div>
        <p class="price-line"><del>${formatPrice(product.originalPrice)}</del><span>You save ${formatPrice(product.originalPrice-product.price)}</span></p>
        <p class="product-description">${product.description}</p>
        <button class="details-link" data-details="${product.id}">View product details →</button>
      </div>
    </article>`).join("");
}

function addToCart(productId) {
  const item = cart.find(entry => entry.productId === productId);
  if (item) item.quantity += 1; else cart.push({productId, quantity:1});
  saveCart(); renderCart(); showToast("Added to your cart");
}
function changeQuantity(productId, change) {
  const item = cart.find(entry => entry.productId === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.productId !== productId);
  saveCart(); renderCart();
}
function removeFromCart(productId) {
  cart = cart.filter(item => item.productId !== productId);
  saveCart(); renderCart(); showToast("Item removed");
}
function calculateDiscount(subtotal) { return Math.round(subtotal * discountRate); }

function renderCart() {
  const quantity = getCartQuantity();
  const subtotal = getSubtotal();
  const discount = calculateDiscount(subtotal);
  document.getElementById("cartCount").textContent = quantity;
  document.getElementById("drawerItemCount").textContent = `(${quantity})`;
  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("discountAmount").textContent = "−" + formatPrice(discount);
  document.getElementById("discountRow").classList.toggle("hidden", discount === 0);
  document.getElementById("cartTotal").textContent = formatPrice(subtotal - discount);
  document.getElementById("cartSummary").classList.toggle("hidden", cart.length === 0);
  document.getElementById("cartEmpty").classList.toggle("hidden", cart.length !== 0);
  document.getElementById("cartItems").innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return "";
    return `<div class="cart-row"><img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='assets/product-fallback.svg'">
      <div><h4>${product.name}</h4><small>${formatPrice(product.price)}</small><div class="quantity-control">
      <button data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span>
      <button data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button></div></div>
      <div><div class="line-price">${formatPrice(product.price*item.quantity)}</div><button class="remove-item" data-remove="${product.id}">Remove</button></div></div>`;
  }).join("");
  renderWishlistCount();
}

function toggleWishlist(id) {
  wishlist = isWishlisted(id) ? wishlist.filter(item => item !== id) : [...wishlist, id];
  persist("shopease-wishlist", wishlist);
  renderProducts(); renderWishlistCount();
  showToast(isWishlisted(id) ? "Added to wishlist" : "Removed from wishlist");
}
function renderWishlistCount() {
  document.getElementById("wishlistCount").textContent = wishlist.length;
}
function renderWishlist() {
  const saved = products.filter(product => wishlist.includes(product.id));
  document.getElementById("wishlistItems").innerHTML = saved.length ? saved.map(product => `
    <div class="saved-row"><img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='assets/product-fallback.svg'">
      <div><strong>${product.name}</strong><span>${formatPrice(product.price)}</span><button data-wishlist-add="${product.id}">Add to cart</button></div>
      <button class="saved-remove" data-wishlist-remove="${product.id}" aria-label="Remove from wishlist">×</button></div>`).join("") : `<p class="empty-message">Your wishlist is empty. Tap a heart on any product to save it.</p>`;
}

function renderOrders() {
  document.getElementById("ordersList").innerHTML = orders.length ? [...orders].reverse().map(order => `
    <div class="order-card"><div class="order-card-top"><strong>${order.id}</strong><span class="order-status">Demo order placed</span></div>
    <p>${new Date(order.date).toLocaleString("en-IN", {dateStyle:"medium",timeStyle:"short"})}</p>
    <div class="order-card-bottom"><span>${order.items.length} item(s)</span><strong>${formatPrice(order.total)}</strong></div>
    <ul>${order.items.map(item => `<li>${item.name} × ${item.quantity}</li>`).join("")}</ul>
    ${order.address ? `<div class="order-address"><strong>Delivery address</strong><br>${order.address.fullName}<br>${order.address.street}, ${order.address.area}<br>${order.address.city}, ${order.address.state} – ${order.address.pincode}<br>Phone: ${order.address.phone}</div>` : ""}</div>`).join("") : `<p class="empty-message">You haven't placed any demo orders yet.</p>`;
}

function openCart() { cartDrawer.classList.add("open"); overlay.classList.add("open"); cartDrawer.setAttribute("aria-hidden","false"); }
function closeCart() { cartDrawer.classList.remove("open"); overlay.classList.remove("open"); cartDrawer.setAttribute("aria-hidden","true"); }
let toastTimer;
function showToast(message) {
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
}
function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

function showProductDetails(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  document.getElementById("productModalContent").innerHTML = `
    <div class="product-detail-layout"><img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='assets/product-fallback.svg'">
    <div><p class="eyebrow">${product.category.toUpperCase()} · SHOP EASE PICK</p><h2 id="productModalName">${product.name}</h2>
    <div class="rating-line"><span class="stars">★★★★★</span><strong>${product.rating}</strong><span>(${product.reviews} reviews)</span></div>
    <p class="detail-description">${product.description} Designed to fit seamlessly into your everyday routine.</p>
    <div class="detail-price">${formatPrice(product.price)} <del>${formatPrice(product.originalPrice)}</del><span>${discountPercent(product)}% OFF</span></div>
    <p class="review-quote">“Great quality and thoughtful design.” <small>— Sample customer review</small></p>
    <button class="checkout-button" data-detail-add="${product.id}">Add to cart <span>→</span></button></div></div>`;
  openModal("productModalBackdrop");
}

function applyCoupon() {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  const message = document.getElementById("couponMessage");
  const coupons = {WELCOME10:0.10, SHOP15:0.15};
  if (coupons[code]) {
    appliedCoupon = code; discountRate = coupons[code];
    message.textContent = `${code} applied — ${(discountRate*100).toFixed(0)}% discount added.`;
    message.classList.add("coupon-success");
    renderCart();
  } else {
    appliedCoupon = ""; discountRate = 0;
    message.textContent = "Invalid code. Try WELCOME10 or SHOP15.";
    message.classList.remove("coupon-success"); renderCart();
  }
}

productGrid.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const heart = event.target.closest("[data-wishlist]");
  const details = event.target.closest("[data-details]");
  if (add) addToCart(Number(add.dataset.add));
  if (heart) toggleWishlist(Number(heart.dataset.wishlist));
  if (details) showProductDetails(Number(details.dataset.details));
});
document.getElementById("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category-tab").forEach(tab => tab.classList.toggle("selected", tab === button));
  renderProducts();
});
document.querySelectorAll("[data-nav-category]").forEach(link => link.addEventListener("click", () => {
  activeCategory = link.dataset.navCategory;
  document.querySelectorAll(".category-tab").forEach(tab => tab.classList.toggle("selected", tab.dataset.category === activeCategory));
  renderProducts();
}));
document.getElementById("searchInput").addEventListener("input", event => { searchTerm = event.target.value.trim().toLowerCase(); renderProducts(); });
document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("cartItems").addEventListener("click", event => {
  const qty = event.target.closest("[data-quantity]"), remove = event.target.closest("[data-remove]");
  if (qty) changeQuantity(Number(qty.dataset.quantity), Number(qty.dataset.change));
  if (remove) removeFromCart(Number(remove.dataset.remove));
});
document.getElementById("applyCoupon").addEventListener("click", applyCoupon);
document.getElementById("couponInput").addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); applyCoupon(); } });

document.getElementById("wishlistButton").addEventListener("click", () => { renderWishlist(); openModal("wishlistBackdrop"); });
document.getElementById("closeWishlist").addEventListener("click", () => closeModal("wishlistBackdrop"));
document.getElementById("wishlistItems").addEventListener("click", event => {
  const add = event.target.closest("[data-wishlist-add]"), remove = event.target.closest("[data-wishlist-remove]");
  if (add) { addToCart(Number(add.dataset.wishlistAdd)); }
  if (remove) { toggleWishlist(Number(remove.dataset.wishlistRemove)); renderWishlist(); }
});
document.getElementById("ordersButton").addEventListener("click", () => { renderOrders(); openModal("ordersBackdrop"); });
document.getElementById("closeOrders").addEventListener("click", () => closeModal("ordersBackdrop"));
document.getElementById("closeProductModal").addEventListener("click", () => closeModal("productModalBackdrop"));
document.getElementById("productModalBackdrop").addEventListener("click", event => { if (event.target.id === "productModalBackdrop") closeModal("productModalBackdrop"); });
document.getElementById("productModalContent").addEventListener("click", event => {
  const add = event.target.closest("[data-detail-add]");
  if (add) { addToCart(Number(add.dataset.detailAdd)); closeModal("productModalBackdrop"); }
});

const modalBackdrop = document.getElementById("modalBackdrop");
document.getElementById("checkoutButton").addEventListener("click", () => {
  closeCart(); openModal("modalBackdrop");
  document.getElementById("orderSuccess").classList.add("hidden");
  document.getElementById("checkoutForm").classList.remove("hidden");
});
document.getElementById("closeModal").addEventListener("click", () => closeModal("modalBackdrop"));
modalBackdrop.addEventListener("click", event => { if (event.target === modalBackdrop) closeModal("modalBackdrop"); });
document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const address = {
    fullName: name,
    email: document.getElementById("customerEmail").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    street: document.getElementById("customerAddress").value.trim(),
    area: document.getElementById("customerArea").value.trim(),
    pincode: document.getElementById("customerPincode").value.trim(),
    city: document.getElementById("customerCity").value.trim(),
    state: document.getElementById("customerState").value.trim()
  };
  const items = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {name:product.name, quantity:item.quantity};
  });
  const subtotal = getSubtotal();
  const total = subtotal - calculateDiscount(subtotal);
  const orderId = "SE" + Date.now().toString().slice(-6);
  orders.push({id:orderId, date:new Date().toISOString(), items, total, address});
  persist("shopease-orders", orders);
  document.getElementById("successMessage").textContent = `Thank you, ${name}. Your sample order ${orderId} has been saved with your delivery address in My Orders. No payment was processed.`;
  document.getElementById("checkoutForm").classList.add("hidden");
  document.getElementById("orderSuccess").classList.remove("hidden");
  cart = []; appliedCoupon = ""; discountRate = 0;
  document.getElementById("couponInput").value = "";
  document.getElementById("couponMessage").textContent = "Try WELCOME10 or SHOP15";
  document.getElementById("couponMessage").classList.remove("coupon-success");
  saveCart(); renderCart();
});
document.getElementById("finishOrder").addEventListener("click", () => {
  closeModal("modalBackdrop"); document.getElementById("checkoutForm").reset();
  showToast("Thanks for shopping with ShopEase");
});

renderProducts(); renderCart(); renderWishlistCount();
