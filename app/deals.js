// DealRadar's deal sheet for Black Friday / Cyber Monday 2026.
//
// Every row was found and checked by the maker's agent on Nov 28, 2026 (WIB),
// reading the price in a deals source that names the store (the `source` field
// on each row) and cross-checking the hero prices against a second source.
// `usual` is the store's own comparison price as reported by that source.
// Prices move fast during the sale; the check stamp is on every card.
//
// verdict: low = lowest price ever tracked, strong = a real cut worth taking,
// fair = a genuine but modest cut, weak = not really a deal.

export const CHECKED = 'Nov 28, 2026, 05:05 WIB';

const bb = (q) => 'https://www.bestbuy.com/site/searchpage.jsp?st=' + encodeURIComponent(q);
const am = (q) => 'https://www.amazon.com/s?k=' + encodeURIComponent(q);
const wm = (q) => 'https://www.walmart.com/search?q=' + encodeURIComponent(q);
const tg = (q) => 'https://www.target.com/s?searchTerm=' + encodeURIComponent(q);
const ne = (q) => 'https://www.newegg.com/p/pl?d=' + encodeURIComponent(q);
const bh = (q) => 'https://www.bhphotovideo.com/c/search?q=' + encodeURIComponent(q);

export const DEALS = [
  // ---- Audio ----
  { id: 'airpods-pro-3-bestbuy', name: 'Apple AirPods Pro 3', cat: 'Audio', store: 'Best Buy', url: bb('Apple AirPods Pro 3'), sale: 149.99, usual: 249, verdict: 'low', why: 'All-time low: $100 off, and Target and Amazon matched the same price the same day.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'airpods-pro-3-target', name: 'Apple AirPods Pro 3', cat: 'Audio', store: 'Target', url: tg('Apple AirPods Pro 3'), sale: 149.99, usual: 249.99, verdict: 'low', why: 'The same all-time low at Target — pick whichever store still has stock.', source: 'TradingView / Benzinga deal wire (Nov 27)' },
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Wireless Headphones', cat: 'Audio', store: 'Best Buy', url: bb('Sony WH-1000XM5'), sale: 169, usual: 399.99, verdict: 'strong', why: 'Doorbuster pricing, $230 off list — the lowest this flagship has been all season.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'sony-xm6', name: 'Sony WH-1000XM6 Wireless Headphones', cat: 'Audio', store: 'Amazon', url: am('Sony WH-1000XM6'), sale: 348, usual: 459.99, verdict: 'fair', why: '24% off the newest model is decent, but the XM5 at $169 is the smarter buy this week.', source: 'CW93WA Black Friday roundup (Nov 22)' },
  { id: 'bose-qc', name: 'Bose QuietComfort Headphones', cat: 'Audio', store: 'Amazon', url: am('Bose QuietComfort Headphones'), sale: 169, usual: 359, verdict: 'strong', why: '53% off list, and Target lists the same $169.99 — not a one-store fluke.', source: 'Neeshu Black Friday deals roundup (Nov 27)' },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro Headphones', cat: 'Audio', store: 'Walmart', url: wm('Beats Studio Pro'), sale: 99, usual: 299, verdict: 'strong', why: '67% off list — the cheapest these have been all year.', source: 'TradingView / Benzinga deal wire (Nov 27)' },
  { id: 'beats-solo-4', name: 'Beats Solo 4 Headphones', cat: 'Audio', store: 'Target', url: tg('Beats Solo 4'), sale: 79.99, usual: 199.99, verdict: 'strong', why: '60% off list price at Target.', source: 'TradingView / Benzinga deal wire (Nov 27)' },
  { id: 'airpods-4', name: 'Apple AirPods 4', cat: 'Audio', store: 'Amazon', url: am('Apple AirPods 4'), sale: 114.99, usual: 155, verdict: 'fair', why: 'A real 26% cut, though these dipped lower earlier in November.', source: 'Mashable, 163 best Black Friday deals (Nov 27)' },
  { id: 'airpods-max-2', name: 'Apple AirPods Max 2', cat: 'Audio', store: 'Best Buy', url: bb('Apple AirPods Max 2'), sale: 419, usual: 549, verdict: 'strong', why: '$130 off, and $10 cheaper than Amazon the same day ($429).', source: '9to5Toys, Best Buy main event list (Nov 26)' },

  // ---- TVs ----
  { id: 'tcl-65-fire', name: 'TCL 65" 4K Fire TV', cat: 'TVs', store: 'Best Buy', url: bb('TCL 65 inch 4K Fire TV'), sale: 229.99, usual: 469.99, verdict: 'strong', why: '51% off — the headline big-screen doorbuster, confirmed by three trackers.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'insignia-55-qled', name: 'Insignia 55" QF Series QLED 4K TV', cat: 'TVs', store: 'Best Buy', url: bb('Insignia 55 QF Series QLED'), sale: 169.99, usual: 399.99, verdict: 'strong', why: '$230 off a QLED panel — under $200 is unheard of outside this sale.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'tcl-55-qm8cg', name: 'TCL 55" QM8CG SQD-Mini LED 4K TV', cat: 'TVs', store: 'Best Buy', url: bb('TCL 55 QM8CG Mini LED'), sale: 599.99, usual: 1999.99, verdict: 'strong', why: 'Best Buy advertises 70% savings; TV list prices are launch MSRP, but a Mini-LED at $599.99 stands on its own.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'hisense-65-h5r1', name: 'Hisense 65" H5R1 4K Roku TV', cat: 'TVs', store: 'Walmart', url: wm('Hisense 65 H5R1 Roku TV'), sale: 228, usual: 398, verdict: 'strong', why: '43% off, and $2 under Best Buy\u2019s TCL doorbuster for the same size.', source: 'TradingView / Benzinga deal wire (Nov 27)' },
  { id: 'samsung-65-s85h', name: 'Samsung 65" S85H OLED 4K TV', cat: 'TVs', store: 'Amazon', url: am('Samsung 65 S85H OLED'), sale: 899.99, usual: 1597.99, verdict: 'strong', why: '44% off a current-year OLED — the cheapest way into a 65" OLED this season.', source: 'CW93WA Black Friday roundup (Nov 22)' },
  { id: 'hisense-65-u6pro', name: 'Hisense 65" U6 Pro Mini-LED 4K TV', cat: 'TVs', store: 'Amazon', url: am('Hisense 65 U6 Pro Mini LED'), sale: 529.99, usual: 1099.99, verdict: 'strong', why: '52% off a 144Hz Mini-LED — gaming specs at a budget price.', source: '9to5Mac, In My Cart (Nov 16, still live Nov 27)' },
  { id: 'lg-65-c6', name: 'LG 65" OLED C6 4K TV', cat: 'TVs', store: 'Amazon', url: am('LG 65 OLED C6'), sale: 1400, usual: 2700, verdict: 'fair', why: 'The $2,700 "was" is launch MSRP; judged as a $1,400 OLED it is still a good price, just not half price in spirit.', source: '9to5Mac, In My Cart (Nov 16, still live Nov 27)' },
  { id: 'hisense-75-u7', name: 'Hisense 75" U7 Mini-LED 4K TV', cat: 'TVs', store: 'Amazon', url: am('Hisense 75 U7 Mini LED'), sale: 997.99, usual: 1999.99, verdict: 'strong', why: '50% off — a 75-inch Mini-LED under $1,000.', source: 'CW93WA Black Friday roundup (Nov 22)' },

  // ---- Computers ----
  { id: 'hp-omnibook-5', name: 'HP OmniBook 5 14" 2K OLED Laptop', cat: 'Computers', store: 'Best Buy', url: bb('HP OmniBook 5 14 OLED'), sale: 449.99, usual: 799.99, verdict: 'strong', why: '$350 off an OLED laptop — the best laptop doorbuster of the sale.', source: 'Best Buy list via Providence Journal (Nov 18)' },
  { id: 'macbook-air-m5', name: 'Apple MacBook Air 13" (M5, 16GB / 512GB)', cat: 'Computers', store: 'Best Buy', url: bb('MacBook Air 13 M5'), sale: 1049, usual: 1299, verdict: 'strong', why: '$250 off Apple\u2019s current Air; Amazon was spotted at $989 on Nov 23, so check both before buying.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'macbook-pro-m6', name: 'Apple MacBook Pro 14" (M6)', cat: 'Computers', store: 'Best Buy', url: bb('MacBook Pro 14 M6'), sale: 1749, usual: 1999, verdict: 'fair', why: '12.5% off a just-released Pro is fine, not a steal — the Air above is the value pick.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'samsung-9100-pro', name: 'Samsung 9100 Pro 2TB NVMe SSD', cat: 'Computers', store: 'Amazon', url: am('Samsung 9100 Pro 2TB'), sale: 349.99, usual: 679.97, verdict: 'fair', why: 'The $679.97 "was" is a launch MSRP nobody pays; $349.99 is a decent street price, not a record low.', source: 'TradingView / Benzinga deal wire (Nov 27)' },
  { id: 'gigabyte-z890', name: 'Gigabyte Z890 Aorus Master Motherboard', cat: 'Computers', store: 'Newegg', url: ne('Gigabyte Z890 Aorus Master'), sale: 289.99, usual: 499.99, verdict: 'strong', why: '42% off a flagship board — builder pricing that rarely appears.', source: 'TradingView / Benzinga deal wire (Nov 27)' },
  { id: 'lenovo-legion-7i', name: 'Lenovo Legion Pro 7i Gaming Laptop', cat: 'Computers', store: 'B&H', url: bh('Lenovo Legion Pro 7i'), sale: 3999.99, usual: 5299.99, verdict: 'fair', why: '$1,300 off, but this tier usually drops further — buy only if you need it now.', source: 'TradingView / Benzinga deal wire (Nov 27)' },

  // ---- Phones ----
  { id: 'galaxy-s26-fe', name: 'Samsung Galaxy S26 FE', cat: 'Phones', store: 'Best Buy', url: bb('Samsung Galaxy S26 FE'), sale: 499.99, usual: 699.99, verdict: 'strong', why: '$200 off with no trade-in required.', source: 'Best Buy list via Providence Journal (Nov 18)' },
  { id: 'iphone-17-pro', name: 'Apple iPhone 17 Pro', cat: 'Phones', store: 'Best Buy', url: bb('iPhone 17 Pro'), sale: 1099.99, usual: 1199.99, verdict: 'fair', why: 'A flat $100 off with no carrier lock-in games — rare for a current iPhone.', source: 'Best Buy list via Providence Journal (Nov 18)' },
  { id: 'galaxy-s26-ultra', name: 'Samsung Galaxy S26 Ultra 256GB', cat: 'Phones', store: 'Amazon', url: am('Samsung Galaxy S26 Ultra 256GB'), sale: 950, usual: 1400, verdict: 'strong', why: '$450 off the flagship as a straight discount.', source: 'LavX News, Amazon sale live (Nov 19)' },
  { id: 'pixel-11', name: 'Google Pixel 11', cat: 'Phones', store: 'Amazon', url: am('Google Pixel 11'), sale: 699, usual: 899, verdict: 'strong', why: '$200 off Google\u2019s current flagship at launch-season pricing.', source: 'LavX News, Amazon sale live (Nov 19)' },

  // ---- Wearables ----
  { id: 'watch-s12-42', name: 'Apple Watch Series 12 GPS 42mm', cat: 'Wearables', store: 'Best Buy', url: bb('Apple Watch Series 12 42mm'), sale: 299, usual: 399, verdict: 'low', why: 'All-time low — and $30 under Amazon\u2019s price the same day.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'watch-se3-40', name: 'Apple Watch SE 3 GPS 40mm', cat: 'Wearables', store: 'Best Buy', url: bb('Apple Watch SE 3 40mm'), sale: 179, usual: 249, verdict: 'strong', why: '$70 off the budget watch — the cheapest way into the current lineup.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'watch-ultra-4', name: 'Apple Watch Ultra 4', cat: 'Wearables', store: 'Best Buy', url: bb('Apple Watch Ultra 4'), sale: 649, usual: 799, verdict: 'low', why: 'New all-time low, $150 off.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'pixel-watch-5', name: 'Google Pixel Watch 5 41mm', cat: 'Wearables', store: 'Best Buy', url: bb('Google Pixel Watch 5 41mm'), sale: 285, usual: 400, verdict: 'strong', why: 'Lowest tracked price; Amazon lists the same watch at $300.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'airtag-2', name: 'Apple AirTag 2 (single)', cat: 'Wearables', store: 'Best Buy', url: bb('Apple AirTag 2'), sale: 18, usual: 29, verdict: 'low', why: 'All-time low on the new tracker — stocking-stuffer pricing.', source: '9to5Toys, Best Buy main event list (Nov 26)' },

  // ---- Smart Home & Tablets ----
  { id: 'fire-tv-stick-4k', name: 'Amazon Fire TV Stick 4K (2026)', cat: 'Smart Home', store: 'Amazon', url: am('Fire TV Stick 4K'), sale: 19.99, usual: 59.99, verdict: 'strong', why: '67% off — the cheapest 4K streamer at any major store.', source: 'Pete Matheson, Black Friday tech deals (Nov 27)' },
  { id: 'fire-tv-cube', name: 'Amazon Fire TV Cube', cat: 'Smart Home', store: 'Amazon', url: am('Fire TV Cube'), sale: 90, usual: 200, verdict: 'strong', why: '55% off the fastest Fire TV box.', source: 'LavX News, Amazon sale live (Nov 19)' },
  { id: 'google-home-speaker', name: 'Google Home Speaker (2026)', cat: 'Smart Home', store: 'Best Buy', url: bb('Google Home Speaker 2026'), sale: 80, usual: 100, verdict: 'low', why: 'All-time low — 20% off a speaker that launched this year.', source: '9to5Toys, Best Buy main event list (Nov 26)' },
  { id: 'kindle-paperwhite', name: 'Amazon Kindle Paperwhite', cat: 'Smart Home', store: 'Target', url: tg('Kindle Paperwhite'), sale: 129.99, usual: 199.99, verdict: 'strong', why: '$70 off the newest Paperwhite.', source: 'TradingView / Benzinga deal wire (Nov 27)' },
  { id: 'apple-tv-4k', name: 'Apple TV 4K', cat: 'Smart Home', store: 'Amazon', url: am('Apple TV 4K'), sale: 289, usual: 299, verdict: 'weak', why: '3% off is not a Black Friday deal — wait for a real cut, or take the Fire TV Cube at $90.', source: '9to5Mac, In My Cart (Nov 16)' },
  { id: 'ipad-mini-oled', name: 'Apple iPad mini (A20 Pro, OLED)', cat: 'Tablets', store: 'Amazon', url: am('iPad mini A20 Pro OLED'), sale: 599, usual: 699, verdict: 'low', why: 'All-time low, $100 off the new OLED mini.', source: '9to5Toys, Best Buy main event list (Nov 26)' },

  // ---- Home ----
  { id: 'shark-powerdetect', name: 'Shark PowerDetect Speed Cordless Vacuum', cat: 'Home', store: 'Best Buy', url: bb('Shark PowerDetect Speed'), sale: 199.99, usual: 499.99, verdict: 'strong', why: '60% off a flagship cordless vacuum.', source: 'Neeshu Black Friday deals roundup (Nov 27)' },
  { id: 'insignia-fridge', name: 'Insignia Refrigerator', cat: 'Home', store: 'Best Buy', url: bb('Insignia Refrigerator'), sale: 299.99, usual: 749.99, verdict: 'strong', why: '$450 off — the biggest appliance cut in Best Buy\u2019s Black Friday list.', source: 'Best Buy list via Providence Journal (Nov 18)' },
];
