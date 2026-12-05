// product.js:

const products = [
  // product-1
  {
    name: "Classic Oxford Button-Down Shirt",
    description:
      "This classic Oxford shirt is tailored for a polished yet casual look. Crafted from high-quality cotton, it features a button-down collar and a comfortable, slightly relaxed fit. Perfect for both formal and casual occasions, it comes with long sleeves, a button placket, and a yoke at the back. The shirt is finished with a gently rounded hem and adjustable button cuffs.",
    price: 2599,
    discountPrice: 2079,
    countInStock: 20,
    sku: "OX-SH-001",
    category: "Top Wear",
    brand: "Urban Threads",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Red", "Blue", "Yellow"],
    collections: "Business Casual",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407350/Classic-Oxford-Button-Down-Shirt-2_vxezfz.webp",
        altText: "Classic Oxford Button-Down Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407346/Classic-Oxford-Button-Down-Shirt-1_x0y2ej.webp",
        altText: "Classic Oxford Button-Down Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407343/Classic-Oxford-Button-Down-Shirt-5_mlgeax.webp",
        altText: "Classic Oxford Button-Down Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407339/Classic-Oxford-Button-Down-Shirt-4_trbjrf.webp",
        altText: "Classic Oxford Button-Down Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407336/Classic-Oxford-Button-Down-Shirt-3_zvt5hz.webp",
        altText: "Classic Oxford Button-Down Shirt Back View",
      },
    ],
    rating: 4.5,
    numReviews: 12,
  },
  // product-2
  {
    name: "Slim-Fit Stretch Shirt",
    description:
      "A versatile slim-fit shirt perfect for business or evening events. Designed with a fitted silhouette, the added stretch provides maximum comfort throughout the day. Features a crisp turn-down collar, button placket, and adjustable cuffs.",
    price: 2500,
    discountPrice: 1999,
    countInStock: 35,
    sku: "SLIM-SH-002",
    category: "Top Wear",
    brand: "Modern Fit",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy Blue", "Burgundy"],
    collections: "Formal Wear",
    material: "Cotton Blend",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796405205/shirt-1_kuzyvc.avif",
        altText: "Slim-Fit Stretch Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796406600/slim-fit-stretch-shirt-2_ujrxdc.avif",
        altText: "Slim-Fit Stretch Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796406596/slim-fit-stretch-shirt-5_kyzblj.avif",
        altText: "Slim-Fit Stretch Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796406592/slim-fit-stretch-shirt-4_sj2obw.avif",
        altText: "Slim-Fit Stretch Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796406590/slim-fit-stretch-shirt-3_gbdsnt.avif",
        altText: "Slim-Fit Stretch Shirt",
      },
    ],
    rating: 4.8,
    numReviews: 15,
  },
  // product-3
  {
    name: "Casual Denim Shirt",
    description:
      "This casual denim shirt is made from lightweight cotton denim. It features a regular fit, snap buttons, and a straight hem. With Western-inspired details, this shirt is perfect for layering or wearing solo.",
    price: 3699,
    discountPrice: 2774,
    countInStock: 15,
    sku: "CAS-DEN-003",
    category: "Top Wear",
    brand: "Street Style",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Light Blue", "Dark Wash"],
    collections: "Casual Wear",
    material: "Denim",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407855/Casual-Denim-Shirt-3_bxvnns.webp",
        altText: "Casual Denim Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407851/Casual-Denim-Shirt-2_kvg1jp.webp",
        altText: "Casual Denim Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407847/Casual-Denim-Shirt-1_jetatu.webp",
        altText: "Casual Denim Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407826/Casual-Denim-Shirt-5_tcwun2.jpg",
        altText: "Casual Denim Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796407823/Casual-Denim-Shirt-4_norkxz.webp",
        altText: "Casual Denim Shirt Back View",
      },
    ],
    rating: 4.6,
    numReviews: 8,
  },
  // product-4
  {
    name: "Printed Resort Shirt",
    description:
      "Designed for summer, this printed resort shirt is perfect for vacation or weekend getaways. It features a relaxed fit, short sleeves, and a camp collar. The all-over tropical print adds a playful vibe.",
    price: 2000,
    discountPrice: 1600,
    countInStock: 25,
    sku: "PRNT-RES-004",
    category: "Top Wear",
    brand: "Beach Breeze",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Tropical Print", "Navy Palms"],
    collections: "Vacation Wear",
    material: "Viscose",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796408353/Printed-Resort-Shirt-3_m2oad3.avif",
        altText: "Printed Resort Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796408349/Printed-Resort-Shirt-2_b1tlet.avif",
        altText: "Printed Resort Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796408344/Printed-Resort-Shirt-1_gfopip.webp",
        altText: "Printed Resort Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796408321/Printed-Resort-Shirt-5_mmpvmw.avif",
        altText: "Printed Resort Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796408215/Printed-Resort-Shirt-4_p00jdy.avif",
        altText: "Printed Resort Shirt Back View",
      },
    ],
    rating: 4.4,
    numReviews: 10,
  },
  // product-5
  {
    name: "Slim-Fit Easy-Iron Shirt",
    description:
      "A slim-fit, easy-iron shirt in woven cotton fabric with a fitted silhouette. Features a turn-down collar, classic button placket, and a yoke at the back. Long sleeves and adjustable button cuffs with a rounded hem.",
    price: 1999,
    discountPrice: 1499,
    countInStock: 30,
    sku: "SLIM-EIR-005",
    category: "Top Wear",
    brand: "Urban Chic",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Gray"],
    collections: "Business Wear",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796409074/Slim-Fit-Easy-Iron-Shirt-3_ma7y6s.avif",
        altText: "Slim-Fit Easy-Iron Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796409069/Slim-Fit-Easy-Iron-Shirt-2_pm2b56.avif",
        altText: "Slim-Fit Easy-Iron Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796408968/Slim-Fit-Easy-Iron-Shirt-1_j6eqfw.avif",
        altText: "Slim-Fit Easy-Iron Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796408961/Slim-Fit-Easy-Iron-Shirt-5_fnofwh.avif",
        altText: "Slim-Fit Easy-Iron Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796408920/Slim-Fit-Easy-Iron-Shirt-4_sf0az8.avif",
        altText: "Slim-Fit Easy-Iron Shirt Front View",
      },
    ],
    rating: 5,
    numReviews: 14,
  },
  // product-6
  {
    name: "Polo T-Shirt with Ribbed Collar",
    description:
      "A wardrobe classic, this polo t-shirt features a ribbed collar and cuffs. Made from 100% cotton, it offers breathability and comfort throughout the day. Tailored in a slim fit with a button placket at the neckline.",
    price: 1599,
    discountPrice: 599,
    countInStock: 50,
    sku: "POLO-TSH-006",
    category: "Top Wear",
    brand: "Polo Classics",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Navy", "Red"],
    collections: "Casual Wear",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796409717/Polo_T-Shirt_with_Ribbed_Collar-4_yadafo.avif",
        altText: "Polo T-Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796409712/Polo_T-Shirt_with_Ribbed_Collar-3_bpi7uw.avif",
        altText: "Polo T-Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796409707/Polo_T-Shirt_with_Ribbed_Collar-2_sdr745.avif",
        altText: "Polo T-Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796409702/Polo-T-Shirt-with-Ribbed-Collar-1_fu3nos.avif",
        altText: "Polo T-Shirt Back View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796409698/Polo_T-Shirt_with_Ribbed_Collar-5_soibn0.avif",
        altText: "Polo T-Shirt Back View",
      },
    ],
    rating: 4.3,
    numReviews: 22,
  },
  // product-7
  {
    name: "Oversized Graphic T-Shirt",
    description:
      "An oversized graphic t-shirt that combines comfort with street style. Featuring bold prints across the chest, this relaxed fit tee offers a modern vibe, perfect for pairing with jeans or joggers.",
    price: 1999,
    discountPrice: 1599,
    countInStock: 40,
    sku: "OVS-GRF-007",
    category: "Top Wear",
    brand: "Street Vibes",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Gray"],
    collections: "Streetwear",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410390/Oversized-Graphic-T-Shirt-2_kudfjk.webp",
        altText: "Oversized Graphic T-Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410385/Oversized-Graphic-T-Shirt-1_xroxq5.webp",
        altText: "Oversized Graphic T-Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410381/Oversized-Graphic-T-Shirt-4_p8l6vk.webp",
        altText: "Oversized Graphic T-Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410377/Oversized-Graphic-T-Shirt-3_sufil3.webp",
        altText: "Oversized Graphic T-Shirt Front View",
      },
    ],
    rating: 4.6,
    numReviews: 30,
  },
  // product-8
  {
    name: "Regular-Fit Henley Shirt",
    description:
      "A modern take on the classic Henley shirt, this regular-fit style features a buttoned placket and ribbed cuffs. Made from a soft cotton blend with a touch of elastane for stretch.",
    price: 1499,
    discountPrice: 1199,
    countInStock: 35,
    sku: "REG-HEN-008",
    category: "Top Wear",
    brand: "Heritage Wear",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Heather Gray", "Olive", "Black"],
    collections: "Casual Wear",
    material: "Cotton Blend",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410875/Regular-Fit-Henley-Shirt-3_agvcov.avif",
        altText: "Regular-Fit Henley Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410869/Regular-Fit-Henley-Shirt-2_y48n6i.avif",
        altText: "Regular-Fit Henley Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410863/Regular-Fit-Henley-Shirt-1_x4atqc.avif",
        altText: "Regular-Fit Henley Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410858/Regular-Fit-Henley-Shirt-5_ufp7j9.avif",
        altText: "Regular-Fit Henley Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796410836/Regular-Fit-Henley-Shirt-4_glruiw.avif",
        altText: "Regular-Fit Henley Shirt Front View",
      },
    ],
    rating: 4.5,
    numReviews: 25,
  },
  // product-9
  {
    name: "Long-Sleeve Thermal Tee",
    description:
      "Stay warm with this long-sleeve thermal tee, made from soft cotton with a waffle-knit texture. Ideal for layering in cooler months, the slim-fit design ensures a snug yet comfortable fit.",
    price: 1999,
    discountPrice: 1599,
    countInStock: 20,
    sku: "LST-THR-009",
    category: "Top Wear",
    brand: "Winter Basics",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Charcoal", "Dark Green", "Navy"],
    collections: "Winter Essentials",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411230/Long-Sleeve-Thermal-Tee-1_tzk4gq.avif",
        altText: "Long-Sleeve Thermal Tee Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411230/Long-Sleeve-Thermal-Tee-1_tzk4gq.avif",
        altText: "Long-Sleeve Thermal Tee Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411224/Long-Sleeve-Thermal-Tee-5_wxhegy.avif",
        altText: "Long-Sleeve Thermal Tee Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411224/Long-Sleeve-Thermal-Tee-5_wxhegy.avif",
        altText: "Long-Sleeve Thermal Tee Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411199/Long-Sleeve-Thermal-Tee-4_ffgxtp.avif",
        altText: "Long-Sleeve Thermal Tee Front View",
      },
    ],
    rating: 4.4,
    numReviews: 18,
  },
  // product-10
  {
    name: "V-Neck Classic T-Shirt",
    description:
      "A classic V-neck t-shirt for everyday wear. This regular-fit tee is made from breathable cotton and features a clean, simple design with a flattering V-neckline. Lightweight fabric and soft texture make it perfect for casual looks.",
    price: 1999,
    discountPrice: 1199,
    countInStock: 60,
    sku: "VNECK-CLS-010",
    category: "Top Wear",
    brand: "Everyday Comfort",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black", "Navy"],
    collections: "Basics",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411590/V-Neck-Classic-T-Shirt-3_ajlr37.avif",
        altText: "V-Neck Classic T-Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411584/V-Neck-Classic-T-Shirt-2_cyhdo4.avif",
        altText: "V-Neck Classic T-Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411578/V-Neck-Classic-T-Shirt-1_lbso2o.avif",
        altText: "V-Neck Classic T-Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411509/V-Neck-Classic-T-Shirt-5_b8xz51.avif",
        altText: "V-Neck Classic T-Shirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411500/V-Neck-Classic-T-Shirt-4_qbf3cz.avif",
        altText: "V-Neck Classic T-Shirt Front View",
      },
    ],
    rating: 4.7,
    numReviews: 28,
  },
  // product-11
  {
    name: "Slim Fit Joggers",
    description:
      "Slim-fit joggers with an elasticated drawstring waist. Features ribbed hems and side pockets. Ideal for casual outings or workouts.",
    price: 2799,
    discountPrice: 1999,
    countInStock: 20,
    sku: "BW-001",
    category: "Bottom Wear",
    brand: "ActiveWear",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Gray", "Navy"],
    collections: "Casual Collection",
    material: "Cotton Blend",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411884/Slim-Fit-Joggers-5_kcth6b.avif",
        altText: "Slim Fit Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411897/Slim-Fit-Joggers-2_zxsvb7.avif",
        altText: "Slim Fit Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411890/Slim-Fit-Joggers-1_uyesys.avif",
        altText: "Slim Fit Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411877/Slim-Fit-Joggers-4_uhfmyt.avif",
        altText: "Slim Fit Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796411848/Slim-Fit-Joggers-3_tuhccr.avif",
        altText: "Slim Fit Joggers Front View",
      },
    ],
    rating: 4.5,
    numReviews: 12,
  },
  // product-12
  {
    name: "Cargo Joggers",
    description:
      "Relaxed-fit cargo joggers featuring multiple pockets for functionality. Drawstring waist and cuffed hems for a modern look.",
    price: 1598,
    discountPrice: 799,
    countInStock: 15,
    sku: "BW-002",
    category: "Bottom Wear",
    brand: "UrbanStyle",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Black"],
    collections: "Urban Collection",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412265/Cargo-Joggers-4_iwjizz.webp",
        altText: "Cargo Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412271/Cargo-Joggers-5_tajqzk.webp",
        altText: "Cargo Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412283/Cargo-Joggers-1_h6xlmo.webp",
        altText: "Cargo Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412295/Cargo-Joggers-2_if5hf3.webp",
        altText: "Cargo Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412308/Cargo-Joggers-3_jmidsx.webp",
        altText: "Cargo Joggers Front View",
      },
    ],
    rating: 4.7,
    numReviews: 20,
  },
  // product-13
  {
    name: "Tapered Sweatpants",
    description:
      "Tapered sweatpants designed for comfort. Elastic waistband with adjustable drawstring, perfect for lounging or athletic activities.",
    price: 2500,
    discountPrice: 1999,
    countInStock: 25,
    sku: "BW-003",
    category: "Bottom Wear",
    brand: "ChillZone",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Gray", "Charcoal", "Blue"],
    collections: "Lounge Collection",
    material: "Fleece",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412550/Tapered-Sweatpants-4_b0hpyc.webp",
        altText: "Tapered Sweatpants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412573/Tapered-Sweatpants-5_ypolha.webp",
        altText: "Tapered Sweatpants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412590/Tapered-Sweatpants-1_qkelxb.webp",
        altText: "Tapered Sweatpants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412603/Tapered-Sweatpants-2_mzpo6g.webp",
        altText: "Tapered Sweatpants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796412616/Tapered-Sweatpants-3_hzqoyl.webp",
        altText: "Tapered Sweatpants Front View",
      },
    ],
    rating: 4.3,
    numReviews: 18,
  },
  // product-14
  {
    name: "Denim Jeans",
    description:
      "Classic slim-fit denim jeans with a slight stretch for comfort. Features a zip fly and five-pocket styling for a timeless look.",
    price: 3699,
    discountPrice: 1442,
    countInStock: 30,
    sku: "BW-004",
    category: "Bottom Wear",
    brand: "DenimCo",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Dark Blue", "Light Blue"],
    collections: "Denim Collection",
    material: "Denim",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414477/Denim-Jeans-1_qaeo1n.webp",
        altText: "Denim Jeans Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414424/Denim-Jeans-3_vsryfp.avif",
        altText: "Denim Jeans Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414445/Denim-Jeans-4_mv3a5g.avif",
        altText: "Denim Jeans Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414463/Denim-Jeans-5_k503pg.avif",
        altText: "Denim Jeans Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414489/Denim-Jeans-2_cuj9n4.avif",
        altText: "Denim Jeans Front View",
      },
    ],
    rating: 4.6,
    numReviews: 22,
  },
  // product-15
  {
    name: "Chino Pants",
    description:
      "Slim-fit chino pants made from stretch cotton twill. Features a button closure and front and back pockets. Ideal for both casual and semi-formal wear.",
    price: 2999,
    discountPrice: 2249,
    countInStock: 40,
    sku: "BW-005",
    category: "Bottom Wear",
    brand: "CasualLook",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Beige", "Navy", "Black"],
    collections: "Smart Casual Collection",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414865/Chino-Pants-4_yh82pu.webp",
        altText: "Chino Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414793/Chino-Pants-3_lhpbtk.webp",
        altText: "Chino Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414873/Chino-Pants-5_uxhy5f.webp",
        altText: "Chino Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414889/Chino-Pants-1_rukhtk.webp",
        altText: "Chino Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796414910/Chino-Pants-2_orlbzw.webp",
        altText: "Chino Pants Front View",
      },
    ],
    rating: 4.8,
    numReviews: 15,
  },
  // product-16
  {
    name: "Track Pants",
    description:
      "Comfortable track pants with an elasticated waistband and tapered leg. Features side stripes for a sporty look. Ideal for athletic and casual wear.",
    price: 589,
    discountPrice: 560,
    countInStock: 20,
    sku: "BW-006",
    category: "Bottom Wear",
    brand: "SportX",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Red", "Blue"],
    collections: "Activewear Collection",
    material: "Polyester",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415195/Track-Pants-2_roraq8.avif",
        altText: "Track Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415179/Track-Pants-1_xb6gpw.avif",
        altText: "Track Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415149/Track-Pants-5_uhntbz.avif",
        altText: "Track Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415142/Track-Pants-4_rpyvbz.avif",
        altText: "Track Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415135/Track-Pants-3_ojuxkl.avif",
        altText: "Track Pants Front View",
      },
    ],
    rating: 4.2,
    numReviews: 17,
  },
  // product-17
  {
    name: "Slim Fit Trousers",
    description:
      "Tailored slim-fit trousers with belt loops and a hook-and-eye closure. Suitable for formal occasions or smart-casual wear.",
    price: 4599,
    discountPrice: 3999,
    countInStock: 15,
    sku: "BW-007",
    category: "Bottom Wear",
    brand: "ExecutiveStyle",
    sizes: ["M", "L", "XL"],
    colors: ["Gray", "Black"],
    collections: "Office Wear",
    material: "Polyester",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415496/Slim-Fit-Trousers-3_f3kdjb.avif",
        altText: "Slim Fit Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415517/Slim-Fit-Trousers-4_ipyzt4.avif",
        altText: "Slim Fit Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415538/Slim-Fit-Trousers-2_or4wko.avif",
        altText: "Slim Fit Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415532/Slim-Fit-Trousers-1_dwqwqw.avif",
        altText: "Slim Fit Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415525/Slim-Fit-Trousers-5_cqjvyx.avif",
        altText: "Slim Fit Trousers Front View",
      },
    ],
    rating: 4.7,
    numReviews: 10,
  },
  // product-18
  {
    name: "Cargo Pants",
    description:
      "Loose-fit cargo pants with multiple utility pockets. Features adjustable ankle cuffs and a drawstring waist for versatility and comfort.",
    price: 3399,
    discountPrice: 1700,
    countInStock: 25,
    sku: "BW-008",
    category: "Bottom Wear",
    brand: "StreetWear",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Brown", "Black"],
    collections: "Street Style Collection",
    material: "Cotton",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415822/Cargo-Pants-2_o5obu0.webp",
        altText: "Cargo Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415815/Cargo-Pants-1_rkiutg.webp",
        altText: "Cargo Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415808/Cargo-Pants-5_pz4x6s.avif",
        altText: "Cargo Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415801/Cargo-Pants-4_cnqapi.avif",
        altText: "Cargo Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796415793/Cargo-Pants-3_rl8czh.avif",
        altText: "Cargo Pants Front View",
      },
    ],
    rating: 4.5,
    numReviews: 13,
  },
  // product-19
  {
    name: "Relaxed Fit Sweatpants",
    description:
      "Relaxed-fit sweatpants made from soft fleece fabric. Features an elastic waist and adjustable drawstring for a custom fit.",
    price: 1999,
    discountPrice: 1499,
    countInStock: 35,
    sku: "BW-009",
    category: "Bottom Wear",
    brand: "LoungeWear",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Gray", "Black", "Navy"],
    collections: "Lounge Collection",
    material: "Fleece",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416321/Relaxed-Fit-Sweatpants-2_lglfsy.webp",
        altText: "Relaxed Fit Sweatpants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416329/Relaxed-Fit-Sweatpants-3_k1rnpc.webp",
        altText: "Relaxed Fit Sweatpants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416348/Relaxed-Fit-Sweatpants-4_sjabx7.webp",
        altText: "Relaxed Fit Sweatpants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416363/Relaxed-Fit-Sweatpants-5_acf3pz.webp",
        altText: "Relaxed Fit Sweatpants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416376/Relaxed-Fit-Sweatpants-1_oqlilq.webp",
        altText: "Relaxed Fit Sweatpants Front View",
      },
    ],
    rating: 4.3,
    numReviews: 14,
  },
  // product-20
  {
    name: "Formal Dress Pants",
    description:
      "Classic formal dress pants with a slim fit. Made from lightweight, wrinkle-resistant fabric for a polished look at the office or formal events.",
    price: 2625,
    discountPrice: 1575,
    countInStock: 20,
    sku: "BW-010",
    category: "Bottom Wear",
    brand: "ElegantStyle",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Navy"],
    collections: "Formal Collection",
    material: "Polyester",
    gender: "Men",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416608/Formal-Dress-Pants-1_zfaklg.webp",
        altText: "Formal Dress Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416580/Formal-Dress-Pants-4_hkpexs.jpg",
        altText: "Formal Dress Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416623/Formal-Dress-Pants-2_xuvj31.webp",
        altText: "Formal Dress Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416593/Formal-Dress-Pants-5_rhdnqx.webp",
        altText: "Formal Dress Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416638/Formal-Dress-Pants-3_ssznsw.webp",
        altText: "Formal Dress Pants Front View",
      },
    ],
    rating: 4.9,
    numReviews: 8,
  },
  // product-21
  {
    name: "High-Waist Skinny Jeans",
    description:
      "High-waist skinny jeans in stretch denim with a button and zip fly. Features a flattering fit that hugs your curves and enhances your silhouette.",
    price: 1499,
    discountPrice: 1199,
    countInStock: 30,
    sku: "BW-W-001",
    category: "Bottom Wear",
    brand: "DenimStyle",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Dark Blue", "Black", "Light Blue"],
    collections: "Denim Collection",
    material: "Denim",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416921/High-Waist-Skinny-Jeans-2_d2rrjg.avif",
        altText: "High-Waist Skinny Jeans",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416840/High-Waist-Skinny-Jeans-3_mppnw0.avif",
        altText: "High-Waist Skinny Jeans",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416878/High-Waist-Skinny-Jeans-4_q0arik.avif",
        altText: "High-Waist Skinny Jeans",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416891/High-Waist-Skinny-Jeans-5_l96vsx.avif",
        altText: "High-Waist Skinny Jeans",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796416904/High-Waist-Skinny-Jeans-1_hmdxgi.avif",
        altText: "High-Waist Skinny Jeans",
      },
    ],
    rating: 4.8,
    numReviews: 20,
  },
  // product-22
  {
    name: "Wide-Leg Trousers",
    description:
      "Flowy, wide-leg trousers with a high waist and side pockets. Perfect for an elegant look that combines comfort and style.",
    price: 3950,
    discountPrice: 3550,
    countInStock: 25,
    sku: "BW-W-002",
    category: "Bottom Wear",
    brand: "ElegantWear",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Beige", "Black", "White"],
    collections: "Formal Collection",
    material: "Polyester",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417236/Wide-Leg-Trousers-1_nueicd.jpg",
        altText: "Wide-Leg Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417193/Wide-Leg-Trousers-4_ggebfc.jpg",
        altText: "Wide-Leg Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417201/Wide-Leg-Trousers-5_iue2ve.jpg",
        altText: "Wide-Leg Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417259/Wide-Leg-Trousers-2_tgn9ag.jpg",
        altText: "Wide-Leg Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417288/Wide-Leg-Trousers-3_snvkzj.jpg",
        altText: "Wide-Leg Trousers Front View",
      },
    ],
    rating: 4.7,
    numReviews: 15,
  },
  // product-23
  {
    name: "Stretch Leggings",
    description:
      "Soft, stretch leggings in a high-rise style. Perfect for lounging, working out, or casual wear, with a smooth fit that flatters your body.",
    price: 4999,
    discountPrice: 3750,
    countInStock: 40,
    sku: "BW-W-003",
    category: "Bottom Wear",
    brand: "ComfyFit",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Gray", "Navy"],
    collections: "Activewear Collection",
    material: "Cotton Blend",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417572/Stretch-Leggings-2_tjerwh.avif",
        altText: "Stretch Leggings Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417501/Stretch-Leggings-3_l7c7oq.avif",
        altText: "Stretch Leggings Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417509/Stretch-Leggings-4_w8xci2.avif",
        altText: "Stretch Leggings Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417543/Stretch-Leggings-5_tzebjr.avif",
        altText: "Stretch Leggings Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417557/Stretch-Leggings-1_aablb0.webp",
        altText: "Stretch Leggings Front View",
      },
    ],
    rating: 4.5,
    numReviews: 30,
  },
  // product-24
  {
    name: "Pleated Midi Skirt",
    description:
      "Elegant pleated midi skirt with a high waistband and soft fabric that drapes beautifully. Ideal for both formal and casual occasions.",
    price: 3459,
    discountPrice: 2999,
    countInStock: 20,
    sku: "BW-W-004",
    category: "Bottom Wear",
    brand: "ChicStyle",
    sizes: ["S", "M", "L"],
    colors: ["Pink", "Navy", "Black"],
    collections: "Spring Collection",
    material: "Polyester",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417844/Pleated-Midi-Skirt-1_g1zy7c.avif",
        altText: "Pleated Midi Skirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417819/Pleated-Midi-Skirt-4_in0byg.avif",
        altText: "Pleated Midi Skirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417827/Pleated-Midi-Skirt-5_cknoix.avif",
        altText: "Pleated Midi Skirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417862/Pleated-Midi-Skirt-2_vdfni9.avif",
        altText: "Pleated Midi Skirt Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796417879/Pleated-Midi-Skirt-3_xuivcf.avif",
        altText: "Pleated Midi Skirt Front View",
      },
    ],
    rating: 4.6,
    numReviews: 18,
  },
  // product-25
  {
    name: "Flared Palazzo Pants",
    description:
      "High-waist palazzo pants with a loose, flowing fit. Comfortable and stylish, making them perfect for casual outings or beach days.",
    price: 1195,
    discountPrice: 999,
    countInStock: 35,
    sku: "BW-W-005",
    category: "Bottom Wear",
    brand: "BreezyVibes",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Beige", "Light Blue"],
    collections: "Summer Collection",
    material: "Linen Blend",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418138/Flared_Palazzo_Pants1_kgaxvi.avif",
        altText: "Flared Palazzo Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418087/Flared_Palazzo_Pants4_vnjbot.webp",
        altText: "Flared Palazzo Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418125/Flared_Palazzo_Pants5_uolg7y.avif",
        altText: "Flared Palazzo Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418154/Flared_Palazzo_Pants2_wfz4gg.avif",
        altText: "Flared Palazzo Pants Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418168/Flared_Palazzo_Pants3_ilv1qs.avif",
        altText: "Flared Palazzo Pants Front View",
      },
    ],
    rating: 4.4,
    numReviews: 22,
  },
  // product-26
  {
    name: "High-Rise Joggers",
    description:
      "Comfortable high-rise joggers with an elastic waistband and drawstring for a perfect fit. Great for lounging or working out.",
    price: 6296,
    discountPrice: 1259,
    countInStock: 30,
    sku: "BW-W-006",
    category: "Bottom Wear",
    brand: "ActiveWear",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Gray", "Pink"],
    collections: "Loungewear Collection",
    material: "Cotton Blend",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418388/High-Rise_Joggers3_x38tro.webp",
        altText: "High-Rise Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418413/High-Rise_Joggers4_l7vksg.webp",
        altText: "High-Rise Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418431/High-Rise_Joggers5_rzbsyg.webp",
        altText: "High-Rise Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418447/High-Rise_Joggers1_mwbsmh.webp",
        altText: "High-Rise Joggers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418474/High-Rise_Joggers2_vgic6r.webp",
        altText: "High-Rise Joggers Front View",
      },
    ],
    rating: 4.3,
    numReviews: 25,
  },
  // product-27
  {
    name: "Paperbag Waist Shorts",
    description:
      "Stylish paperbag waist shorts with a belted waist and wide legs. Perfect for summer outings and keeping cool in style.",
    price: 1590,
    discountPrice: 799,
    countInStock: 20,
    sku: "BW-W-007",
    category: "Bottom Wear",
    brand: "SunnyStyle",
    sizes: ["S", "M", "L"],
    colors: ["White", "Khaki", "Blue"],
    collections: "Summer Collection",
    material: "Cotton",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418750/Paperbag_Waist_Shorts2_mrx1ca.avif",
        altText: "Paperbag Waist Shorts Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418632/Paperbag_Waist_Shorts3_rlphgk.avif",
        altText: "Paperbag Waist Shorts Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418642/Paperbag_Waist_Shorts4_dimkvg.avif",
        altText: "Paperbag Waist Shorts Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418721/Paperbag_Waist_Shorts5_lvbars.avif",
        altText: "Paperbag Waist Shorts Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418736/Paperbag_Waist_Shorts1_mxm2vd.avif",
        altText: "Paperbag Waist Shorts Front View",
      },
    ],
    rating: 4.5,
    numReviews: 19,
  },
  // product-28
  {
    name: "Stretch Denim Shorts",
    description:
      "Comfortable stretch denim shorts with a high-waisted fit and raw hem. Perfect for pairing with your favorite tops during warmer months.",
    price: 2094,
    discountPrice: 1499,
    countInStock: 25,
    sku: "BW-W-008",
    category: "Bottom Wear",
    brand: "DenimStyle",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Black", "White"],
    collections: "Denim Collection",
    material: "Denim",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796418987/Stretch_Denim_Shorts3_g551lx.webp",
        altText: "Stretch Denim Shorts Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796419013/Stretch_Denim_Shorts4_k0dtde.webp",
        altText: "Stretch Denim Shorts Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796419039/Stretch_Denim_Shorts1_vrknhz.webp",
        altText: "Stretch Denim Shorts Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796419052/Stretch_Denim_Shorts2_bhzcv3.webp",
        altText: "Stretch Denim Shorts Front View",
      },
    ],
    rating: 4.7,
    numReviews: 15,
  },
  // product-29
  {
    name: "Culottes",
    description:
      "Wide-leg culottes with a flattering high waist and cropped length. The perfect blend of comfort and style for any casual occasion.",
    price: 1299,
    discountPrice: 899,
    countInStock: 30,
    sku: "BW-W-009",
    category: "Bottom Wear",
    brand: "ChicStyle",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Olive"],
    collections: "Casual Collection",
    material: "Polyester",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796419277/Culottes4_enkjoz.webp",
        altText: "Culottes Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796419286/Culottes5_wezimo.webp",
        altText: "Culottes Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796419294/Culottes1_zfnkr6.webp",
        altText: "Culottes Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796419302/Culottes2_nnpa2v.webp",
        altText: "Culottes Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796419311/Culottes3_g4pfh2.webp",
        altText: "Culottes Front View",
      },
    ],
    rating: 4.6,
    numReviews: 23,
  },
  // product-30
  {
    name: "Classic Pleated Trousers",
    description:
      "Timeless pleated trousers with a tailored fit. A wardrobe essential for workwear or formal occasions.",
    price: 9999,
    discountPrice: 8999,
    countInStock: 25,
    sku: "BW-W-010",
    category: "Bottom Wear",
    brand: "ElegantWear",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Black", "Gray"],
    collections: "Formal Collection",
    material: "Wool Blend",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796470888/Classic_Pleated_Trousers1_sojnua.avif",
        altText: "Classic Pleated Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796470889/Classic_Pleated_Trousers4_bp0fff.avif",
        altText: "Classic Pleated Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796470889/Classic_Pleated_Trousers5_smjtg9.webp",
        altText: "Classic Pleated Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796470889/Classic_Pleated_Trousers2_bwvrpy.webp",
        altText: "Classic Pleated Trousers Front View",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796470889/Classic_Pleated_Trousers3_jugyuh.webp",
        altText: "Classic Pleated Trousers Front View",
      },
    ],
    rating: 4.8,
    numReviews: 20,
  },
  // product-31
  {
    name: "Knitted Cropped Top",
    description:
      "A stylish knitted cropped top with a flattering fitted silhouette. Perfect for pairing with high-waisted jeans or skirts for a casual look.",
    price: 2500,
    discountPrice: 2395,
    countInStock: 25,
    sku: "TW-W-001",
    category: "Top Wear",
    brand: "ChicKnit",
    sizes: ["S", "M", "L"],
    colors: ["Beige", "White"],
    collections: "Knits Collection",
    material: "Cotton Blend",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471315/Knitted_Cropped_Top1_uroyrb.webp",
        altText: "Knitted Cropped Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471316/Knitted_Cropped_Top3_uzwkdn.webp",
        altText: "Knitted Cropped Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471316/Knitted_Cropped_Top2_c2qjgb.webp",
        altText: "Knitted Cropped Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471315/Knitted_Cropped_Top5_kfbqkj.webp",
        altText: "Knitted Cropped Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471315/Knitted_Cropped_Top4_wriay3.webp",
        altText: "Knitted Cropped Top",
      },
    ],
    rating: 4.6,
    numReviews: 15,
  },
  // product-32
  {
    name: "Boho Floral Blouse",
    description:
      "Flowy boho blouse with floral patterns, featuring a relaxed fit and balloon sleeves. Ideal for casual summer days.",
    price: 9500,
    discountPrice: 7500,
    countInStock: 30,
    sku: "TW-W-002",
    category: "Top Wear",
    brand: "BohoVibes",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Pink"],
    collections: "Summer Collection",
    material: "Viscose",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471696/Boho_Floral_Blouse3_jo5txp.avif",
        altText: "Boho Floral Blouse",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471693/Boho_Floral_Blouse2_ucsomb.avif",
        altText: "Boho Floral Blouse",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471692/Boho_Floral_Blouse5_sttqw2.avif",
        altText: "Boho Floral Blouse",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471692/Boho_Floral_Blouse1_z3nrsl.avif",
        altText: "Boho Floral Blouse",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796471691/Boho_Floral_Blouse4_jktxrn.avif",
        altText: "Boho Floral Blouse",
      },
    ],
    rating: 4.7,
    numReviews: 20,
  },
  // product-33
  {
    name: "Casual T-Shirt",
    description:
      "A soft, breathable casual t-shirt with a classic fit. Features a round neckline and short sleeves, perfect for everyday wear.",
    price: 999,
    discountPrice: 799,
    countInStock: 50,
    sku: "TW-W-003",
    category: "Top Wear",
    brand: "ComfyTees",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Gray"],
    collections: "Essentials",
    material: "Cotton",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472131/Casual_T-Shirt1_sg9qtt.avif",
        altText: "Casual T-Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472129/Casual_T-Shirt4_j19chh.avif",
        altText: "Casual T-Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472128/Casual_T-Shirt3_shfxvn.avif",
        altText: "Casual T-Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472032/Casual_T-Shirt2_w5molq.avif",
        altText: "Casual T-Shirt",
      },
    ],
    rating: 4.5,
    numReviews: 25,
  },
  // product-34
  {
    name: "Off-Shoulder Top",
    description:
      "An elegant off-shoulder top with ruffled sleeves and a flattering fit. Ideal for adding a touch of femininity to your outfit.",
    price: 1399,
    discountPrice: 979,
    countInStock: 35,
    sku: "TW-W-004",
    category: "Top Wear",
    brand: "Elegance",
    sizes: ["S", "M", "L"],
    colors: ["Red", "White", "Blue"],
    collections: "Evening Collection",
    material: "Polyester",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472349/Off-Shoulder_Top1_cqachy.avif",
        altText: "Off-Shoulder Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472345/Off-Shoulder_Top2_kwuur6.avif",
        altText: "Off-Shoulder Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472347/Off-Shoulder_Top3_p00yhm.avif",
        altText: "Off-Shoulder Top",
      },
    ],
    rating: 4.7,
    numReviews: 18,
  },
  // product-35
  {
    name: "Lace-Trimmed Cami Top",
    description:
      "A delicate cami top with lace trim and adjustable straps. The lightweight fabric makes it perfect for layering or wearing alone during warmer weather.",
    price: 1499,
    discountPrice: 1199,
    countInStock: 40,
    sku: "TW-W-005",
    category: "Top Wear",
    brand: "DelicateWear",
    sizes: ["S", "M", "L"],
    colors: ["Black", "White"],
    collections: "Lingerie-Inspired",
    material: "Silk Blend",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472650/Lace-Trimmed_Cami_Top1_jhz3ot.avif",
        altText: "Lace-Trimmed Cami Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472654/Lace-Trimmed_Cami_Top3_h0a6kw.avif",
        altText: "Lace-Trimmed Cami Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472652/Lace-Trimmed_Cami_Top2_adoilj.avif",
        altText: "Lace-Trimmed Cami Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472646/Lace-Trimmed_Cami_Top4_kiuwwc.avif",
        altText: "Lace-Trimmed Cami Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472648/Lace-Trimmed_Cami_Top5_dqnbpq.avif",
        altText: "Lace-Trimmed Cami Top",
      },
    ],
    rating: 4.8,
    numReviews: 22,
  },
  // product-36
  {
    name: "Graphic Print Tee",
    description:
      "A trendy graphic print tee with a relaxed fit. Pair it with jeans or skirts for a cool and casual look.",
    price: 1790,
    discountPrice: 681,
    countInStock: 45,
    sku: "TW-W-006",
    category: "Top Wear",
    brand: "StreetStyle",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"],
    collections: "Urban Collection",
    material: "Cotton",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472919/Graphic_Print_Tee1_eyrx3b.avif",
        altText: "Graphic Print Tee",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472916/Graphic_Print_Tee5_blqpmx.avif",
        altText: "Graphic Print Tee",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472922/Graphic_Print_Tee2_xqk2vc.avif",
        altText: "Graphic Print Tee",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472924/Graphic_Print_Tee3_cy3yjc.jxl",
        altText: "Graphic Print Tee",
      },

      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796472914/Graphic_Print_Tee4_uryxpu.jxl",
        altText: "Graphic Print Tee",
      },
    ],
    rating: 4.6,
    numReviews: 30,
  },
  // product-37
  {
    name: "Ribbed Long-Sleeve Top",
    description:
      "A cozy ribbed long-sleeve top that offers comfort and style. Perfect for layering during cooler months.",
    price: 1299,
    discountPrice: 999,
    countInStock: 30,
    sku: "TW-W-007",
    category: "Top Wear",
    brand: "ComfortFit",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Gray", "Pink", "Brown"],
    collections: "Fall Collection",
    material: "Cotton Blend",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473198/Ribbed_Long-Sleeve_Top1_r1hfeo.avif",
        altText: "Ribbed Long-Sleeve Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473202/Ribbed_Long-Sleeve_Top2_e2stlv.avif",
        altText: "Ribbed Long-Sleeve Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473201/Ribbed_Long-Sleeve_Top4_wq9y6b.avif",
        altText: "Ribbed Long-Sleeve Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473206/Ribbed_Long-Sleeve_Top3_z3dscc.avif",
        altText: "Ribbed Long-Sleeve Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473197/Ribbed_Long-Sleeve_Top5_ld3spy.avif",
        altText: "Ribbed Long-Sleeve Top",
      },
    ],
    rating: 4.7,
    numReviews: 26,
  },
  // product-38
  {
    name: "Ruffle-Sleeve Blouse",
    description:
      "A lightweight ruffle-sleeve blouse with a flattering fit. Perfect for a feminine touch to any outfit.",
    price: 5500,
    discountPrice: 2400,
    countInStock: 20,
    sku: "TW-W-008",
    category: "Top Wear",
    brand: "FeminineWear",
    sizes: ["S", "M", "L"],
    colors: ["White", "Navy", "Lavender"],
    collections: "Summer Collection",
    material: "Viscose",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473648/Ruffle-Sleeve_Blouse1_gcpxjr.avif",
        altText: "Ruffle-Sleeve Blouse",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473651/Ruffle-Sleeve_Blouse2_rom6ae.avif",
        altText: "Ruffle-Sleeve Blouse",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473645/Ruffle-Sleeve_Blouse4_jcmbxk.avif",
        altText: "Ruffle-Sleeve Blouse",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473642/Ruffle-Sleeve_Blouse5_zntvoi.avif",
        altText: "Ruffle-Sleeve Blouse",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473641/Ruffle-Sleeve_Blouse3_auub6a.avif",
        altText: "Ruffle-Sleeve Blouse",
      },
    ],
    rating: 4.5,
    numReviews: 19,
  },
  // product-39
  {
    name: "Classic Button-Up Shirt",
    description:
      "A versatile button-up shirt that can be dressed up or down. Made from soft fabric with a tailored fit, it's perfect for both casual and formal occasions.",
    price: 6500,
    discountPrice: 5500,
    countInStock: 25,
    sku: "TW-W-009",
    category: "Top Wear",
    brand: "ClassicStyle",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Light Blue", "Black"],
    collections: "Office Collection",
    material: "Cotton",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473922/Classic_Button-Up_Shirt3_aqwjzw.avif",
        altText: "Classic Button-Up Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473919/Classic_Button-Up_Shirt4_cnkaol.avif",
        altText: "Classic Button-Up Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473903/Classic_Button-Up_Shirt2_ydsnf2.avif",
        altText: "Classic Button-Up Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473900/Classic_Button-Up_Shirt1_letxzy.avif",
        altText: "Classic Button-Up Shirt",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796473898/Classic_Button-Up_Shirt5_lzhnid.avif",
        altText: "Classic Button-Up Shirt",
      },
    ],
    rating: 4.8,
    numReviews: 25,
  },
  // product-40
  {
    name: "V-Neck Wrap Top",
    description:
      "A chic v-neck wrap top with a tie waist. Its elegant style makes it perfect for both casual and semi-formal occasions.",
    price: 2569,
    discountPrice: 1750,
    countInStock: 30,
    sku: "TW-W-010",
    category: "Top Wear",
    brand: "ChicWrap",
    sizes: ["S", "M", "L"],
    colors: ["Red", "Black", "White"],
    collections: "Evening Collection",
    material: "Polyester",
    gender: "Women",
    images: [
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796474223/V-Neck_Wrap_Top1_tquq0m.webp",
        altText: "V-Neck Wrap Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796474226/V-Neck_Wrap_Top2_fap7ki.webp",
        altText: "V-Neck Wrap Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796474206/V-Neck_Wrap_Top3_uxddtq.webp",
        altText: "V-Neck Wrap Top",
      },
      {
        url: "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796474219/V-Neck_Wrap_Top4_afwhkt.jpg",
        altText: "V-Neck Wrap Top",
      },
    ],
    rating: 4.7,
    numReviews: 22,
  },
];

export default products;
