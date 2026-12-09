/* Vyapar Book Bazaar shared catalogue master. 15,000 named product/pack/size options. */
const VB_BAZAAR_CATALOG={
 kirana:{title:'Kirana & Grocery',items:['Aata','Chawal','Daal Toor','Daal Moong','Daal Chana','Sugar','Salt','Cooking Oil','Ghee','Tea','Coffee','Milk','Dahi','Bread','Biscuits','Namkeen','Maggi / Noodles','Masale','Soap','Detergent','Shampoo','Toothpaste','Rice Flour','Besan','Poha','Sooji','Dry Fruits','Cold Drink','Water Bottle']},
 cosmetics:{title:'Cosmetics & Beauty',items:['Face Wash','Moisturizer','Sunscreen','Face Cream','Foundation','Compact Powder','Lipstick','Kajal','Eyeliner','Mascara','Nail Paint','Makeup Remover','Perfume','Deodorant','Body Lotion','Hair Oil','Shampoo','Conditioner','Serum','Hair Colour','Comb','Makeup Kit']},
 hosiery:{title:'Hosiery & Innerwear',items:['Men Vest / Baniyan','Men Underwear','Women Bra','Women Panty','Kids Innerwear','Socks',' leggings','T-Shirt','Track Pant','Thermal Wear','Night Suit','Petticoat','Handkerchief','School Socks','Stockings']},
 medical:{title:'Medical & Pharmacy',items:['Prescription Medicines (upload prescription)','Fever Medicine','Cold & Cough Medicine','Pain Relief','First Aid','Bandage','Antiseptic','ORS','Vitamins','Baby Care','Diabetes Supplies','BP Monitor','Thermometer','Personal Care']},
 mobile:{title:'Mobile & Accessories',items:['Smartphone (brand/model specify)','Feature Phone','Charger','USB Cable','Earphones','Neckband','Power Bank','Tempered Glass','Back Cover','Memory Card','Bluetooth Speaker','Smart Watch','Mobile Holder','OTG Adapter','SIM / Recharge']},
 electrical:{title:'Electrical Items',items:['Wire','Switch','Socket','Plug Top','MCB','Fuse','Fan Regulator','Ceiling Fan','Exhaust Fan','Door Bell','Extension Board','Electrical Tape','PVC Pipe','Conduit Bend','Cable Clip','Tester','Insulation Tape','Distribution Box']},
 lights:{title:'Lights & Lighting',items:['LED Bulb','LED Tube Light','Panel Light','Street Light','Flood Light','Decorative Light','Night Lamp','Emergency Light','LED Strip','Holder','Batten Light','Downlight','Spot Light','Outdoor Wall Light']},
 hardware:{title:'Hardware & Tools',items:['Hammer','Screwdriver','Plier','Spanner Set','Drill Bit','Nails','Screws','Wall Plug','Hinges','Door Handle','Lock','Chain','Measuring Tape','Paint Brush','Sandpaper','Adhesive','Pipe Clamp','Tap']},
 stationery:{title:'Stationery & Books',items:['Notebook','Register','Pen','Pencil','Eraser','Sharpener','Scale','Geometry Box','Colour Pencil','Crayons','Marker','Highlighter','Glue','Tape','Scissors','Stapler','A4 Paper','Drawing Book','Chart Paper','School Bag']},
 home_kitchen:{title:'Home & Kitchen',items:['Pressure Cooker','Frying Pan','Tawa','Kadhai','Knife','Peeler','Chopping Board','Steel Plate','Steel Glass','Spoon Set','Lunch Box','Water Bottle','Flask','Mixer Grinder','Electric Kettle','Storage Container','Masala Box','Tea Strainer','Broom','Mop']},
 samosa_kachori:{title:'Samosa & Kachori',items:['Aloo Samosa','Paneer Samosa','Mini Samosa','Aloo Kachori','Dal Kachori','Pyaz Kachori','Moong Dal Kachori','Samosa Chutney','Kachori Chutney']},
 mithai:{title:'Mithai',items:['Gulab Jamun','Rasgulla','Rasmalai','Kaju Katli','Motichoor Laddu','Besan Laddu','Boondi Laddu','Jalebi','Imarti','Milk Cake','Kalakand','Peda','Barfi','Soan Papdi','Gajar Halwa']},
 optical:{title:'Optical & Eyewear',items:['Spectacle Frame','Sunglasses','Reading Glasses','Kids Frame','Contact Lens (brand/specify)','Lens Cleaning Spray','Microfiber Cloth','Spectacle Case','Nose Pads','Screw Kit']}
};

VB_BAZAAR_CATALOG.kirana.items.push('Toor Dal','Masoor Dal','Urad Dal','Rajma','Kabuli Chana','Moong Dal','Wheat Flour','Multigrain Atta','Jaggery','Rock Salt','Black Pepper','Cumin Seeds','Coriander Powder','Red Chilli Powder','Turmeric Powder','Garam Masala','Pav Bhaji Masala','Pasta','Vermicelli','Oats','Cornflakes','Peanut Butter','Jam','Tomato Ketchup','Soy Sauce','Vinegar','Papad','Pickle','Makhana','Peanuts','Cashew','Almonds','Raisins','Coconut Oil','Mustard Oil','Sunflower Oil','Paneer','Butter','Cheese','Curd','Lassi','Eggs','Rusk','Toast','Cake','Chocolate','Candy','Cold Coffee','Juice','Soda','Energy Drink','Potato Chips','Kurkure','Popcorn','Instant Soup','Frozen Peas');
VB_BAZAAR_CATALOG.cosmetics.items.push('Aloe Vera Gel','Cold Cream','Night Cream','BB Cream','Primer','Concealer','Blush','Highlighter','Makeup Brush','Face Scrub','Face Mask','Body Wash','Hand Wash','Hand Cream','Sunscreen Lotion','Lip Balm','Hair Gel','Hair Spray','Hair Conditioner','Hair Mask','Hair Straightener Cream','Sanitary Pads','Cotton Buds','Talcum Powder','Nail Remover','Shaving Cream','Razor','After Shave');
VB_BAZAAR_CATALOG.hosiery.items.push('Jeans','Shirt','Formal Shirt','Kurta','Kurti','Leggings','Palazzo','Dupatta','Scarf','Cap','Belt','Wallet','School Uniform','Baby Dress','Kids T-Shirt','Shorts','Slippers','Sandals','Shoes','Ladies Socks','Men Socks','Gloves','Raincoat');
VB_BAZAAR_CATALOG.mobile.items.push('Bluetooth Earbuds','Mobile Stand','Car Charger','Fast Charger','iPhone Cable','Type-C Cable','Screen Guard','Phone Case','Laptop Mouse','Keyboard','USB Drive','Laptop Charger','LED Bulb','Extension Board','Power Strip','Torch','Calculator');
VB_BAZAAR_CATALOG.medical.items.push('Cotton Roll','Gauze','Medical Tape','Digital Thermometer','Hot Water Bag','Face Mask','Hand Sanitizer','Glucose Strips','Pregnancy Test Kit','Adult Diaper','Baby Diaper','Baby Wipes','Nebulizer','First Aid Box');
VB_BAZAAR_CATALOG.stationery={title:'Stationery & School',items:['Notebook','Long Book','Register','Pen','Pencil','Eraser','Sharpener','Scale','Geometry Box','Colour Pencils','Crayons','Sketch Pens','Marker','Highlighter Pen','Glue Stick','Fevicol','Tape','Scissors','Stapler','Staple Pins','A4 Paper','Drawing Book','Chart Paper','School Bag','Lunch Box','Water Bottle']};
VB_BAZAAR_CATALOG.home_kitchen.items.push('Induction Cooktop','Gas Lighter','Kitchen Tongs','Rolling Pin','Cookware Set','Dishwash Liquid','Dishwash Bar','Toilet Cleaner','Floor Cleaner','Phenyl','Glass Cleaner','Bathroom Cleaner','Scrub Pad','Cleaning Brush','Dustbin','Garbage Bags','Tissue Paper','Kitchen Roll','Aluminium Foil','Cling Film','Mosquito Coil','Mosquito Liquid','Room Freshener','Naphthalene Balls','Shoe Polish','Laundry Brush');
VB_BAZAAR_CATALOG.kirana.items.push('Potato','Onion','Tomato','Green Chilli','Ginger','Garlic','Coriander','Spinach','Cauliflower','Cabbage','Carrot','Cucumber','Lemon','Capsicum','Brinjal','Lady Finger','Peas','Bottle Gourd','Pumpkin','Banana','Apple','Orange','Mango','Grapes','Papaya','Watermelon','Pomegranate','Guava','Pineapple');
VB_BAZAAR_CATALOG.electronics={title:'Electronics & Gadgets',items:['Bluetooth Speaker','Smart Watch','Headphones','Earbuds','Power Bank','USB Drive','Memory Card','Keyboard','Mouse','Webcam','Router','Calculator','Remote Control','LED TV Accessory']};
VB_BAZAAR_CATALOG.clothing={title:'Clothing & Fashion',items:['Jeans','Shirt','Formal Shirt','Kurta','Kurti','Leggings','Palazzo','Dupatta','Scarf','Cap','Belt','Wallet','School Uniform','Baby Dress','Kids T-Shirt','Shorts','Raincoat']};
VB_BAZAAR_CATALOG.general_store={title:'General Store & Daily Needs',items:['Batteries','Torch','Umbrella','Sewing Kit','Incense Sticks','Camphor','Candles','Matchbox','Garbage Bags','Gift Wrap','Gift Bag','Keychain','Water Jug','Bucket','Mug']};


const VB_VARIANTS={
 kirana:{sizes:['50 g','100 g','200 g','250 g','500 g','1 kg','2 kg','5 kg','10 kg','200 ml','500 ml','1 L'],packs:['Loose','Pouch','Packet','Jar','Bottle']},
 cosmetics:{sizes:['5 ml','10 ml','15 ml','20 ml','30 ml','50 ml','75 ml','100 ml','150 ml','200 ml','250 ml','500 ml'],packs:['Tube','Bottle','Jar','Pump Pack','Combo Pack']},
 hosiery:{sizes:['XS','S','M','L','XL','XXL','3XL','4XL','Free Size','0-3 Months','3-6 Months','6-12 Months'],packs:['Black','White','Blue','Red','Grey']},
 medical:{sizes:['1 Piece','2 Pieces','5 Pieces','10 Pieces','Small','Medium','Large','Adult','Junior','100 ml','200 ml','500 ml'],packs:['Single Pack','Strip','Box','Bottle','Family Pack']},
 mobile:{sizes:['1 m','1.5 m','2 m','3 m','10 W','18 W','20 W','25 W','33 W','45 W','65 W','100 W'],packs:['Black','White','Blue','Type-C','Universal']},
 electrical:{sizes:['0.5 sq mm','0.75 sq mm','1 sq mm','1.5 sq mm','2.5 sq mm','4 sq mm','6 sq mm','10 A','16 A','20 A','32 A','1.5 m'],packs:['1 Piece','2 Pieces','5 Pieces','10 Pieces','Pack']},
 lights:{sizes:['0.5 W','3 W','5 W','7 W','9 W','12 W','15 W','18 W','20 W','24 W','30 W','50 W'],packs:['Warm White','Cool White','Natural White','Single Pack','Combo Pack']},
 hardware:{sizes:['6 mm','8 mm','10 mm','12 mm','15 mm','20 mm','25 mm','1 inch','1.5 inch','2 inch','3 inch','4 inch'],packs:['1 Piece','2 Pieces','5 Pieces','10 Pieces','Set']},
 stationery:{sizes:['Small','Medium','Large','A4','A3','10 Pages','40 Pages','80 Pages','100 Pages','160 Pages','200 Pages','300 Pages'],packs:['1 Piece','2 Pieces','5 Pieces','10 Pieces','Pack']},
 home_kitchen:{sizes:['250 ml','500 ml','750 ml','1 L','1.5 L','2 L','3 L','5 L','Small','Medium','Large','Family Size'],packs:['1 Piece','2 Pieces','3 Pieces','Set','Combo']},
 samosa_kachori:{sizes:['Mini','Regular','Large','Jumbo','Single','2 Pieces','4 Pieces','6 Pieces','10 Pieces','12 Pieces','25 Pieces','50 Pieces'],packs:['Fresh','Party Pack','Family Pack','Snack Box','Combo']},
 mithai:{sizes:['100 g','200 g','250 g','500 g','1 kg','2 kg','4 Pieces','6 Pieces','9 Pieces','12 Pieces','16 Pieces','25 Pieces'],packs:['Box','Tray','Loose','Gift Pack','Family Pack']},
 optical:{sizes:['Kids','Small','Medium','Large','Extra Large','Narrow','Wide','0 Power','Reading +1.00','Reading +1.50','Reading +2.00','Reading +2.50'],packs:['Black','Brown','Gold','Silver','Transparent']},
 electronics:{sizes:['1 m','1.5 m','2 m','3 m','10 W','18 W','20 W','25 W','33 W','45 W','65 W','100 W'],packs:['Black','White','Blue','Type-C','Universal']},
 clothing:{sizes:['XS','S','M','L','XL','XXL','3XL','4XL','Free Size','28','30','32'],packs:['Black','White','Blue','Red','Grey']},
 general_store:{sizes:['Small','Medium','Large','1 Piece','2 Pieces','5 Pieces','10 Pieces','500 ml','1 L','2 L','5 L','Family Size'],packs:['1 Piece','2 Pieces','3 Pieces','Set','Combo']}
};
function vbMasterUnit(name,cat){const n=name.toLowerCase();if(cat==='kirana'){if(/oil|milk|cold drink|water bottle|juice/.test(n))return 'Litre';if(/atta|aata|chawal|rice|daal|dal|sugar|salt|besan|poha|sooji|flour|potato|onion|tomato|fruit|vegetable|ginger|garlic/.test(n))return 'KG';return 'Piece';}if(cat==='samosa_kachori'||cat==='mithai')return 'Piece';if(cat==='medical')return /medicine|tablet|capsule|fever|cold|pain|vitamin/.test(n)?'Strip':'Piece';return 'Piece';}
const VB_MASTER_BY_CATEGORY={};
for(const [cat,group] of Object.entries(VB_BAZAAR_CATALOG)){
 const cfg=VB_VARIANTS[cat]||VB_VARIANTS.kirana;VB_MASTER_BY_CATEGORY[cat]=[];
 for(const baseName of group.items){
  VB_MASTER_BY_CATEGORY[cat].push({category:cat,name:baseName,unit:vbMasterUnit(baseName,cat),is_variant:false});
  for(const size of cfg.sizes){for(const pack of cfg.packs){VB_MASTER_BY_CATEGORY[cat].push({category:cat,name:`${baseName} (${size}, ${pack})`,unit:vbMasterUnit(baseName,cat),is_variant:true,base_name:baseName});}}
 }
}
// Round-robin categories so the full 15,000-entry master represents every shop type.
const VB_MASTER_15000=[];const VB_MASTER_CATEGORIES=Object.keys(VB_MASTER_BY_CATEGORY);
for(let round=0;VB_MASTER_15000.length<15000;round++){
 let addedThisRound=0;
 for(const cat of VB_MASTER_CATEGORIES){const item=VB_MASTER_BY_CATEGORY[cat][round];if(item&&VB_MASTER_15000.length<15000){VB_MASTER_15000.push(item);addedThisRound++;}}
 if(!addedThisRound)break;
}
window.VB_BAZAAR_CATALOG=VB_BAZAAR_CATALOG;
window.VB_BAZAAR_CATALOG_MASTER=VB_MASTER_15000;
window.VB_BAZAAR_CATALOG_COUNT=VB_MASTER_15000.length;
