import { Product } from "@/types";

interface CatalogueSeed {
  name: string;
  brand: string;
  subCategory: string;
  category:
    | "pens-pencils"
    | "notebooks-notepads"
    | "copier-paper"
    | "office-stationery"
    | "markers-writing"
    | "registers-notebooks";
  price: number;
  image?: string;
  isNew?: boolean;
  isEcoFriendly?: boolean;
}

const DEFAULT_IMAGE_BY_CATEGORY: Record<CatalogueSeed["category"], string> = {
  "pens-pencils": "/images/products/linc-pentonic-ball.jpg",
  "notebooks-notepads": "/images/products/classmate-longbook.jpg",
  "copier-paper": "/images/products/copier-paper.jpg",
  "office-stationery": "/images/products/office-supplies.jpg",
  "markers-writing": "/images/products/office-supplies.jpg",
  "registers-notebooks": "/images/products/mayank-jumbo-register.jpg",
};

const CATALOGUE_SEEDS: CatalogueSeed[] = [
  // 1. Pens & Writing Instruments
  { name: "Pentonic Ball Pen", brand: "Linc Pentonic", subCategory: "Ball Pen", category: "pens-pencils", price: 10, image: "/images/products/linc-pentonic-ball.jpg" },
  { name: "Pentonic Evo Gel Pen", brand: "Linc Pentonic", subCategory: "Gel Pen", category: "pens-pencils", price: 20, image: "/images/products/linc-pentonic-ball.jpg" },
  { name: "Pentonic CUR Ball Pen", brand: "Linc Pentonic", subCategory: "Ball Pen", category: "pens-pencils", price: 15, image: "/images/products/linc-pentonic-ball.jpg" },
  { name: "Pentonic Premium Pen", brand: "Linc Pentonic", subCategory: "Premium Pen", category: "pens-pencils", price: 50, image: "/images/products/linc-pentonic-ball.jpg" },
  { name: "Pentonic Pen Refills / Variants", brand: "Linc Pentonic", subCategory: "Pen Accessories", category: "pens-pencils", price: 10, image: "/images/products/linc-pentonic-ball.jpg" },
  { name: "Linc Signetta Gel Pen", brand: "Linc", subCategory: "Gel Pen", category: "pens-pencils", price: 15 },
  { name: "Linc Hi-Tecpoint V7", brand: "Linc", subCategory: "Rollerball Pen", category: "pens-pencils", price: 70 },
  { name: "Linc Hi-Tecpoint V5", brand: "Linc", subCategory: "Rollerball Pen", category: "pens-pencils", price: 70 },
  { name: "Flair Gel Pod", brand: "Flair", subCategory: "Gel Pen", category: "pens-pencils", price: 20, image: "/images/products/flair-v2-gel-1-piece-3.jpg" },
  { name: "Flair SRX", brand: "Flair", subCategory: "Ball Pen", category: "pens-pencils", price: 10, image: "/images/products/flair-srx-ball-pen-pack-of-10-3.jpg" },
  { name: "Flair Balance", brand: "Flair", subCategory: "Ball Pen", category: "pens-pencils", price: 15, image: "/images/products/flair-click-ball-pen-pack-of-10-3.jpg" },
  { name: "Flair Pens", brand: "Flair", subCategory: "Writing Pen", category: "pens-pencils", price: 15, image: "/images/products/flair-writometer.jpg" },
  { name: "Pilot V7 Grip", brand: "Pilot", subCategory: "Rollerball Pen", category: "pens-pencils", price: 85 },
  { name: "Pilot Hi-Tecpoint V5", brand: "Pilot", subCategory: "Rollerball Pen", category: "pens-pencils", price: 75 },
  { name: "Pilot Hi-Tecpoint V7", brand: "Pilot", subCategory: "Rollerball Pen", category: "pens-pencils", price: 75 },
  { name: "Hauser XO Ball Pen", brand: "Hauser", subCategory: "Ball Pen", category: "pens-pencils", price: 10, image: "/images/products/hauser-xo-ball.jpg" },
  { name: "Hauser Gravity Ball Pen", brand: "Hauser", subCategory: "Ball Pen", category: "pens-pencils", price: 15, image: "/images/products/hauser-autoclick-ball-pen-pack-of-10-3.jpg" },
  { name: "DOMS Everyday Ball Pen", brand: "DOMS", subCategory: "Ball Pen", category: "pens-pencils", price: 10 },
  { name: "DOMS Pens", brand: "DOMS", subCategory: "Writing Pen", category: "pens-pencils", price: 10 },
  { name: "Unomax Pearl Gel Pen", brand: "Unomax", subCategory: "Gel Pen", category: "pens-pencils", price: 15 },
  { name: "Unomax Frostorn Gel Pen", brand: "Unomax", subCategory: "Gel Pen", category: "pens-pencils", price: 20 },
  { name: "Unomax Gripper Ball Pen", brand: "Unomax", subCategory: "Ball Pen", category: "pens-pencils", price: 15 },
  { name: "Unomax Top 2X Ball Pen", brand: "Unomax", subCategory: "Ball Pen", category: "pens-pencils", price: 10 },
  { name: "Unomax Air Ball Pen", brand: "Unomax", subCategory: "Ball Pen", category: "pens-pencils", price: 15 },
  { name: "Unomax White Better Ball Pen", brand: "Unomax", subCategory: "Ball Pen", category: "pens-pencils", price: 15 },
  { name: "Unomax Pens", brand: "Unomax", subCategory: "Writing Pen", category: "pens-pencils", price: 15 },
  { name: "Cello Butterflow Ball Pen", brand: "Cello", subCategory: "Ball Pen", category: "pens-pencils", price: 15 },
  { name: "Luxor Writing Pen", brand: "Luxor", subCategory: "Ball Pen", category: "pens-pencils", price: 20 },
  { name: "Reynolds 045 / 0.5 Pen", brand: "Reynolds", subCategory: "Ball Pen", category: "pens-pencils", price: 10 },
  { name: "Parker Pen", brand: "Parker", subCategory: "Premium Pen", category: "pens-pencils", price: 350 },
  { name: "Parker Vector Steel Pen Gift Set", brand: "Parker", subCategory: "Premium Pen / Gift Set", category: "pens-pencils", price: 650, isNew: true },
  { name: "Parker Classic Matte Collection Pen", brand: "Parker", subCategory: "Premium Pen", category: "pens-pencils", price: 495, isNew: true },
  { name: "Parker Premium Pen Gift Set", brand: "Parker", subCategory: "Premium Pen / Gift Set", category: "pens-pencils", price: 899, isNew: true },
  { name: "Uni-ball Eye Fine", brand: "Uni-ball", subCategory: "Rollerball Pen", category: "pens-pencils", price: 90 },
  { name: "Montex Mega Top", brand: "Montex", subCategory: "Ball Pen", category: "pens-pencils", price: 15 },
  { name: "Supra Pens", brand: "Supra", subCategory: "Writing Pen", category: "pens-pencils", price: 15 },
  { name: "Kangaro Writing Accessories", brand: "Kangaro", subCategory: "Writing Accessories", category: "pens-pencils", price: 45 },

  // 2. Pencils, Erasers & Sharpeners
  { name: "DOMS Extra Long Pencil", brand: "DOMS", subCategory: "Pencil", category: "pens-pencils", price: 60 },
  { name: "DOMS Super Dark Pencils", brand: "DOMS", subCategory: "Graphite Pencil", category: "pens-pencils", price: 65 },
  { name: "DOMS Graphite Pencils", brand: "DOMS", subCategory: "Graphite Pencil", category: "pens-pencils", price: 50 },
  { name: "X1 Graphite Pencils", brand: "X1", subCategory: "Graphite Pencil", category: "pens-pencils", price: 55 },
  { name: "Apsara 2H Drawing Pencils", brand: "Apsara", subCategory: "Drawing Pencil", category: "pens-pencils", price: 80 },
  { name: "Apsara 4H Drawing Pencils", brand: "Apsara", subCategory: "Drawing Pencil", category: "pens-pencils", price: 80 },
  { name: "Apsara HB Pencils", brand: "Apsara", subCategory: "Graphite Pencil", category: "pens-pencils", price: 60 },
  { name: "Apsara Steno Pencils", brand: "Apsara", subCategory: "Special-purpose Pencil", category: "pens-pencils", price: 70 },
  { name: "Apsara Matt Magic Pencils", brand: "Apsara", subCategory: "Specialty Pencil", category: "pens-pencils", price: 75 },
  { name: "Kores Colour Pencils", brand: "Kores", subCategory: "Colour Pencil", category: "pens-pencils", price: 110 },
  { name: "DOMS Colour Pencils", brand: "DOMS", subCategory: "Colour Pencil", category: "pens-pencils", price: 120 },
  { name: "DOMS Pencil Set", brand: "DOMS", subCategory: "Pencil Set", category: "pens-pencils", price: 95 },
  { name: "DOMS Mini Eraser", brand: "DOMS", subCategory: "Eraser", category: "pens-pencils", price: 25 },
  { name: "DOMS Eraser", brand: "DOMS", subCategory: "Eraser", category: "pens-pencils", price: 30 },
  { name: "Apsara Erasers", brand: "Apsara", subCategory: "Eraser", category: "pens-pencils", price: 35 },
  { name: "Kores Erasers", brand: "Kores", subCategory: "Eraser", category: "pens-pencils", price: 35 },
  { name: "DOMS E-Racer Novelty Eraser", brand: "DOMS", subCategory: "Novelty Eraser", category: "pens-pencils", price: 40 },
  { name: "Nataraj Teddles Novelty Eraser", brand: "Nataraj", subCategory: "Novelty Eraser", category: "pens-pencils", price: 40 },
  { name: "DOMS Pencil Sharpener", brand: "DOMS", subCategory: "Sharpener", category: "pens-pencils", price: 25 },
  { name: "DOMS / Apsara Sharpeners", brand: "DOMS / Apsara", subCategory: "Pencil Sharpener", category: "pens-pencils", price: 30 },
  { name: "Pencil Leads (0.5mm / 0.7mm)", brand: "Various", subCategory: "Mechanical Pencil Lead", category: "pens-pencils", price: 35 },
  { name: "Pencil Caps & Accessories", brand: "Various", subCategory: "Pencil Accessories", category: "pens-pencils", price: 25 },

  // 3. Art, Painting & Colouring Products
  { name: "DOMS Colour Kit", brand: "DOMS", subCategory: "Colouring Kit", category: "office-stationery", price: 249, isNew: true },
  { name: "DOMS Painting Kit", brand: "DOMS", subCategory: "Painting Kit", category: "office-stationery", price: 299, isNew: true },
  { name: "DOMS Acrylic Colours", brand: "DOMS", subCategory: "Acrylic Colours", category: "office-stationery", price: 180 },
  { name: "DOMS Brush Pens", brand: "DOMS", subCategory: "Brush Pens", category: "office-stationery", price: 199 },
  { name: "Flair Creative Colouring Pencils", brand: "Flair", subCategory: "Colour Pencils", category: "office-stationery", price: 140 },
  { name: "Faber-Castell Colour Pencils", brand: "Faber-Castell", subCategory: "Colour Pencils", category: "office-stationery", price: 195 },
  { name: "Faber-Castell Jumbo Wax Crayons – 12 Colours", brand: "Faber-Castell", subCategory: "Wax Crayons", category: "office-stationery", price: 120 },
  { name: "Faber-Castell Colouring Products", brand: "Faber-Castell", subCategory: "Colouring Supplies", category: "office-stationery", price: 165 },
  { name: "Camel Brush Pens", brand: "Camel", subCategory: "Brush Pens", category: "office-stationery", price: 220 },
  { name: "Camel Water Colours", brand: "Camel", subCategory: "Water Colours", category: "office-stationery", price: 150 },
  { name: "Camel Artist Acrylic Colours – 18 Shades, 20 ml", brand: "Camel", subCategory: "Acrylic Paint Set", category: "office-stationery", price: 699, isNew: true },
  { name: "Camel Acrylic Colour Sets", brand: "Camel", subCategory: "Acrylic Paint Set", category: "office-stationery", price: 320 },
  { name: "Camel Acrylic Colours – Pastel", brand: "Camel", subCategory: "Acrylic Paint Set", category: "office-stationery", price: 280 },
  { name: "Camel Artist Varnish Spray – Gloss, 200 ml", brand: "Camel", subCategory: "Art Finishing Spray", category: "office-stationery", price: 340 },
  { name: "Camel Fixative Spray", brand: "Camel", subCategory: "Art Finishing Spray", category: "office-stationery", price: 310 },
  { name: "Camel Charcoal Compressed", brand: "Camel", subCategory: "Drawing / Sketching", category: "office-stationery", price: 110 },
  { name: "DOMS Tempera Colours – 8 Shades", brand: "DOMS", subCategory: "Tempera Colours", category: "office-stationery", price: 95 },
  { name: "DOMS Sketch Pens", brand: "DOMS", subCategory: "Sketch Pens", category: "office-stationery", price: 60 },
  { name: "DOMS Colouring Set", brand: "DOMS", subCategory: "Art Set", category: "office-stationery", price: 225 },
  { name: "Flair Colouring Products", brand: "Flair", subCategory: "Art Supplies", category: "office-stationery", price: 145 },
  { name: "Touch Wool Markers – 12 Colours", brand: "JAGS", subCategory: "Marker Set", category: "markers-writing", price: 299 },
  { name: "Permanent Marker Pens", brand: "DOMS / Various", subCategory: "Permanent Marker", category: "markers-writing", price: 25 },
  { name: "Bold Permanent Marker", brand: "Camlin / Various", subCategory: "Permanent Marker", category: "markers-writing", price: 35 },
  { name: "Sketching Pencils Set", brand: "Various", subCategory: "Drawing Pencil", category: "office-stationery", price: 130 },
  { name: "Sketch Tool Set", brand: "Various", subCategory: "Drawing / Sketching Kit", category: "office-stationery", price: 240 },
  { name: "Brushes & Paint Brushes Set", brand: "Camel / Various", subCategory: "Painting Brushes", category: "office-stationery", price: 140 },
  { name: "Artist Paint Tubes", brand: "Camel / Various", subCategory: "Artist Paint", category: "office-stationery", price: 180 },
  { name: "Roy Fine Art Canvas Board (16 × 24 inch)", brand: "Roy Fine Art", subCategory: "Art & Craft Supplies", category: "office-stationery", price: 390, isNew: true },
  { name: "Wooden Canvas Stretcher Frames", brand: "Various", subCategory: "Art & Craft Supplies", category: "office-stationery", price: 320, isNew: true },

  // 4. Notebooks, Diaries & Planners
  { name: "Storio A5 PU Leather Notebook", brand: "Storio", subCategory: "Premium Stationery", category: "notebooks-notepads", price: 299, isNew: true, image: "/images/products/executive-diary-planner-365-pages.jpg" },
  { name: "PU Leather Cover Notebook (A5)", brand: "Instant Stationary", subCategory: "Notebook", category: "notebooks-notepads", price: 249, image: "/images/products/executive-diary-planner-365-pages.jpg" },
  { name: "2027 Planner Diary", brand: "Instant Stationary", subCategory: "Diary / Planner", category: "notebooks-notepads", price: 320, isNew: true, image: "/images/products/executive-diary-planner-365-pages.jpg" },
  { name: "Daily Planner / Schedule Diary", brand: "Instant Stationary", subCategory: "Diary / Planner", category: "notebooks-notepads", price: 260, image: "/images/products/executive-diary-planner-365-pages.jpg" },
  { name: "2027 Executive Diary – Blue", brand: "Executive", subCategory: "Diaries & Planners", category: "notebooks-notepads", price: 349, isNew: true, image: "/images/products/executive-diary-planner-365-pages.jpg" },
  { name: "2027 Executive Diary – Black", brand: "Executive", subCategory: "Diaries & Planners", category: "notebooks-notepads", price: 349, isNew: true, image: "/images/products/executive-diary-planner-365-pages.jpg" },
  { name: "2027 Executive Diary – Grey", brand: "Executive", subCategory: "Diaries & Planners", category: "notebooks-notepads", price: 349, isNew: true, image: "/images/products/executive-diary-planner-365-pages.jpg" },
  { name: "ACE A5 Premium Notebook Series", brand: "ACE", subCategory: "Notebooks & Diaries", category: "notebooks-notepads", price: 229, isNew: true },
  { name: "Luxor Converge Premium Notebook Series", brand: "Luxor", subCategory: "Notebook", category: "notebooks-notepads", price: 240 },
  { name: "Luxor Premium Notebook – 4 Subject", brand: "Luxor", subCategory: "Multi-subject Notebook", category: "notebooks-notepads", price: 280 },
  { name: "Luxor Premium Notebook – 1 Subject", brand: "Luxor", subCategory: "Single-subject Notebook", category: "notebooks-notepads", price: 140 },
  { name: "Classmate Notebooks", brand: "Classmate", subCategory: "Notebook", category: "notebooks-notepads", price: 85, image: "/images/products/classmate-notebook-24x18.jpg" },
  { name: "Spiral Notebooks", brand: "Various", subCategory: "Spiral Notebook", category: "notebooks-notepads", price: 110, image: "/images/products/classmate-wiro.jpg" },
  { name: "Drawing Book", brand: "DOMS / Various", subCategory: "Drawing & Sketch Book", category: "notebooks-notepads", price: 65 },
  { name: "Sketch Book", brand: "Various", subCategory: "Art Paper / Sketch Book", category: "notebooks-notepads", price: 120 },
  { name: "Accounting & Office Registers", brand: "Various", subCategory: "Register", category: "registers-notebooks", price: 160 },

  // 5. Paper, Sheets & Craft Material
  { name: "Glitter Sheets", brand: "Various", subCategory: "Craft Paper", category: "copier-paper", price: 60 },
  { name: "Glitter Foam Sheets", brand: "Various", subCategory: "Foam Sheets", category: "copier-paper", price: 85 },
  { name: "Coloured Foam Sheets", brand: "Various", subCategory: "Craft Paper", category: "copier-paper", price: 70 },
  { name: "Decorative Sheets", brand: "Various", subCategory: "Craft Paper", category: "copier-paper", price: 55 },
  { name: "Coloured Paper Sheets", brand: "Various", subCategory: "Paper Products", category: "copier-paper", price: 90 },
  { name: "Chart Paper", brand: "Various", subCategory: "Paper Products", category: "copier-paper", price: 30 },
  { name: "Drawing Sheets", brand: "Various", subCategory: "Paper Products", category: "copier-paper", price: 45 },
  { name: "Designer Paper", brand: "Various", subCategory: "Craft Paper", category: "copier-paper", price: 95 },
  { name: "Paper Rolls", brand: "Various", subCategory: "Paper / Craft Material", category: "copier-paper", price: 120 },

  // 6. Scissors, Cutting Tools & Art/Craft Accessories
  { name: "Munix Green Scissors", brand: "Munix", subCategory: "Scissors", category: "office-stationery", price: 95 },
  { name: "Munix Orange Scissors", brand: "Munix", subCategory: "Scissors", category: "office-stationery", price: 95 },
  { name: "Munix Kids Scissors", brand: "Munix", subCategory: "Kids' Scissors", category: "office-stationery", price: 65 },
  { name: "Munix Small Scissors", brand: "Munix", subCategory: "Scissors", category: "office-stationery", price: 75 },
  { name: "Munix Large Scissors", brand: "Munix", subCategory: "Scissors", category: "office-stationery", price: 135 },
  { name: "Kangaro Scissors", brand: "Kangaro", subCategory: "Scissors", category: "office-stationery", price: 110 },
  { name: "Craft Scissors", brand: "Munix / Various", subCategory: "Craft Tools", category: "office-stationery", price: 90 },
  { name: "Wooden Mini Easels / Craft Easels", brand: "Various", subCategory: "Wooden Craft Item", category: "office-stationery", price: 145 },
  { name: "Quilling Strips", brand: "Various", subCategory: "Craft Material", category: "office-stationery", price: 50 },
  { name: "Wooden Ice Cream Sticks", brand: "Unbranded", subCategory: "Craft Material", category: "office-stationery", price: 35 },
  { name: "Embroidery Hoops", brand: "Various", subCategory: "Craft Tools", category: "office-stationery", price: 80 },
  { name: "Craft Ribbons", brand: "Various", subCategory: "Decorative Material", category: "office-stationery", price: 45 },
  { name: "Decorative Straws", brand: "Various", subCategory: "Craft Material", category: "office-stationery", price: 40 },
  { name: "Craft Beads", brand: "Various", subCategory: "Decorative Material", category: "office-stationery", price: 55 },
  { name: "Artificial Decorative Grass", brand: "Various", subCategory: "Decoration", category: "office-stationery", price: 120 },
  { name: "Decorative Flowers", brand: "Various", subCategory: "Decoration", category: "office-stationery", price: 75 },
  { name: "Decorative Wool / Yarn", brand: "Various", subCategory: "Yarn / Craft Material", category: "office-stationery", price: 65 },
  { name: "Coloured Wool / Yarn Balls", brand: "Various", subCategory: "Yarn / Craft Material", category: "office-stationery", price: 75 },
  { name: "Glitter Material", brand: "Various", subCategory: "Decoration", category: "office-stationery", price: 45 },
  { name: "Craft Foam", brand: "Various", subCategory: "Craft Material", category: "office-stationery", price: 60 },
  { name: "Balloon Packs", brand: "GB / Various", subCategory: "Party Supplies", category: "office-stationery", price: 50 },
  { name: "Modelling Clay", brand: "Various", subCategory: "Clay & Craft", category: "office-stationery", price: 60 },
  { name: "DOMS Modelling Dough – 10 Shades", brand: "DOMS", subCategory: "Modelling Clay / Dough", category: "office-stationery", price: 140 },
  { name: "Decorative Wooden Pieces", brand: "Various", subCategory: "Craft Material", category: "office-stationery", price: 85 },
  { name: "Art & Craft Kit", brand: "JAGS", subCategory: "Art & Craft Kit", category: "office-stationery", price: 349 },

  // 7. Office Stationery, Files, Dividers & Accessories
  { name: "Kangaro Stapler", brand: "Kangaro", subCategory: "Office Supplies", category: "office-stationery", price: 145, image: "/images/products/kangaro-plier-stapler-hp45.jpg" },
  { name: "Kangaro Crystal Clear Tape Dispenser", brand: "Kangaro", subCategory: "Tape Dispenser", category: "office-stationery", price: 185, image: "/images/products/kangaro-desktop-tape-dispenser.jpg" },
  { name: "Steel Magnet", brand: "Various", subCategory: "Office Accessories", category: "office-stationery", price: 60 },
  { name: "Pexon Magnet Chart", brand: "Pexon", subCategory: "Magnetic Products", category: "office-stationery", price: 150 },
  { name: "Mark Labels", brand: "Various", subCategory: "Office Labels", category: "office-stationery", price: 45 },
  { name: "Paper Clips", brand: "Various", subCategory: "Office Accessories", category: "office-stationery", price: 35 },
  { name: "Binder Clips", brand: "Various", subCategory: "Office Accessories", category: "office-stationery", price: 65 },
  { name: "Lever Arch Files", brand: "Various", subCategory: "Files & Folders", category: "office-stationery", price: 135 },
  { name: "Files & Folders", brand: "Various", subCategory: "Office Supplies", category: "office-stationery", price: 90 },
  { name: "Worldone Divider-Z – 12 Separators", brand: "Worldone", subCategory: "File Accessories", category: "office-stationery", price: 95, isNew: true },
  { name: "Worldone Divider-Z – Multicolour", brand: "Worldone", subCategory: "File Accessories", category: "office-stationery", price: 85, isNew: true },
  { name: "Worldone Business Stationery Folder", brand: "Worldone", subCategory: "Office Files & Folders", category: "office-stationery", price: 195, isNew: true },
  { name: "Adhesive Tape", brand: "Various", subCategory: "Office Supplies", category: "office-stationery", price: 40 },
  { name: "Correction Products (Pen & Tape)", brand: "Various", subCategory: "Correction Stationery", category: "markers-writing", price: 45 },

  // 8. Educational, Batteries, Utility & Kids' Novelty
  { name: "Globus 2001 Educational World Globe", brand: "Globus", subCategory: "Educational Globe", category: "office-stationery", price: 699, isNew: true },
  { name: "Educational World Globe", brand: "Various", subCategory: "Educational Aid", category: "office-stationery", price: 549 },
  { name: "Duracell Batteries", brand: "Duracell", subCategory: "Batteries", category: "office-stationery", price: 140 },
  { name: "Puro Fashion 900 Water Bottle", brand: "Puro", subCategory: "Water Bottle", category: "office-stationery", price: 299 },
  { name: "Insulated Water Bottle", brand: "Various", subCategory: "Water Bottles", category: "office-stationery", price: 399 },
  { name: "School Water Bottle", brand: "Various", subCategory: "Water Bottles", category: "office-stationery", price: 249 },
  { name: "Steel Water Bottle", brand: "Various", subCategory: "Water Bottles", category: "office-stationery", price: 349 },
  { name: "Plastic Storage Boxes", brand: "Various", subCategory: "Storage / Organising", category: "office-stationery", price: 199 },
  { name: "Pencil Pouches", brand: "Various", subCategory: "School Accessories", category: "office-stationery", price: 120 },
  { name: "Pen Gift Boxes", brand: "Parker / Various", subCategory: "Gift Packaging", category: "office-stationery", price: 150 },
  { name: "Novelty Cartoon Erasers", brand: "Various", subCategory: "Novelty Stationery", category: "pens-pencils", price: 35 },
  { name: "Toy Car Erasers", brand: "Various", subCategory: "Novelty Stationery", category: "pens-pencils", price: 45 },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const CATALOGUE_PRODUCTS: Product[] = CATALOGUE_SEEDS.map((item, idx) => {
  const slug = slugify(item.name);
  const mrp = Math.round(item.price * 1.15);
  const img = item.image || DEFAULT_IMAGE_BY_CATEGORY[item.category];

  return {
    id: `cat205-${slug}`,
    slug,
    name: item.name,
    category: item.category,
    subCategory: item.subCategory,
    price: item.price,
    originalPrice: mrp > item.price ? mrp : item.price + 5,
    rating: Number((4.5 + ((idx % 5) * 0.1)).toFixed(1)),
    reviewCount: 28 + ((idx * 17) % 140),
    stock: 120,
    isBestseller: false,
    isEcoFriendly: Boolean(item.isEcoFriendly),
    isNew: Boolean(item.isNew),
    sku: `GS-CAT-${String(idx + 1).padStart(3, "0")}`,
    images: [img],
    shortDescription: `${item.name} (${item.brand}) — authentic ${item.subCategory.toLowerCase()} available for retail and bulk orders in Raipur.`,
    description: `Genuine ${item.name} from ${item.brand}. Categorized under ${item.subCategory} and stocked at Instant Stationary, Raipur for fast same-day dispatch and institutional wholesale pricing.`,
    highlights: [
      `Authentic ${item.brand} ${item.subCategory}`,
      "Fresh retail and institutional stock",
      "Bulk quantity discounts available",
      "Same-day dispatch across Raipur",
    ],
    specifications: {
      Brand: item.brand,
      Category: item.subCategory,
      Availability: "In Stock",
    },
    bulkPricing: [
      { minQty: 1, maxQty: 9, discountPercent: 0, pricePerUnit: item.price },
      { minQty: 10, maxQty: 49, discountPercent: 12, pricePerUnit: Math.max(1, Math.round(item.price * 0.88)) },
      { minQty: 50, discountPercent: 22, pricePerUnit: Math.max(1, Math.round(item.price * 0.78)) },
    ],
  };
});
