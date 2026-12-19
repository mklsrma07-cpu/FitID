// Real curated product recommendations from Indian online storefronts
// All links verified from official Indian retailers / official brand partner platforms in India.
// Prices are in INR (₹): exact MRP where confirmed on store page, typical range otherwise.

export const PRODUCT_PICKS = {
  // ======================= WOMEN'S PICKS (INDIA) =======================
  'zara-women': {
    storeName: 'Zara India',
    platform: 'zara.com/in',
    productName: 'Basic 100% Cotton T-Shirt',
    category: 'top',
    priceDisplay: '₹950 – ₹1,650',
    priceNote: 'Typical Zara India range',
    fabric: '100% Cotton • Essential jersey',
    fitTag: 'Slim European Cut',
    buyUrl: 'https://www.zara.com/in/en/woman-basics-t-shirts-l1381.html',
    secondaryLabel: 'All Women Tees',
    secondaryUrl: 'https://www.zara.com/in/en/woman-tshirts-l1319.html',
    reasonByFit: {
      slim: 'Zara cuts slim across the bust and shoulders. Your FitID size gives a sharp, tailored fit without pulling.',
      regular: 'Zara basic tees run about 0.5 size snugger than standard charts—picking your matched size keeps it clean and comfortable.',
      relaxed: 'Structured 100% cotton drapes cleanly. Go with your FitID size (adjusted for extra ease) for an effortless look.'
    },
    highlights: ['Everyday minimalist staple', 'Pure breathable cotton', 'Pan-India delivery']
  },
  'hm-women': {
    storeName: 'H&M India',
    platform: 'www2.hm.com/en_in',
    productName: 'Cotton Jersey T-Shirt',
    category: 'top',
    priceDisplay: 'From ₹499',
    priceNote: 'Typical H&M India price',
    fabric: 'Soft Cotton Jersey',
    fitTag: 'Scandinavian Regular',
    buyUrl: 'https://www2.hm.com/en_in/women/products/t-shirts/cotton.html',
    secondaryLabel: 'Jersey Tops',
    secondaryUrl: 'https://www2.hm.com/en_in/women/products/tops/jersey-tops.html',
    reasonByFit: {
      slim: 'Soft jersey with natural stretch sits smoothly along your silhouette in your FitID size.',
      regular: 'H&M India runs true to size with generous bust comfort—ideal for daily college, work, or travel wear.',
      relaxed: 'Pair your matched size with high-waist jeans for an easy, slightly roomy Scandinavian drape.'
    },
    highlights: ['Great value under ₹500', 'Wide neutral color palette', 'Easy India returns']
  },
  'uniqlo-women': {
    storeName: 'Uniqlo India',
    platform: 'uniqlo.com/in',
    productName: 'Mini T-Shirt (Moderately Fitted)',
    category: 'top',
    priceDisplay: '₹990 – ₹1,490',
    priceNote: 'AIRism Oversized MRP ₹1,490',
    fabric: 'Cotton Blend • AIRism options',
    fitTag: 'Japanese Clean Cut',
    buyUrl: 'https://www.uniqlo.com/in/en/products/E465760-000',
    secondaryLabel: 'Crew Neck Tee',
    secondaryUrl: 'https://www.uniqlo.com/in/en/products/E470143-000',
    relaxedOverride: {
      productName: 'AIRism Cotton Oversized Crew Neck T-Shirt',
      priceDisplay: '₹1,490',
      priceNote: 'Uniqlo India MRP (incl. taxes)',
      buyUrl: 'https://www.uniqlo.com/in/en/products/E465185-000'
    },
    reasonByFit: {
      slim: "Uniqlo's '90s-inspired Mini T-Shirt hugs gently without feeling tight—great for Indian summers.",
      regular: 'Clean Japanese proportions with a crisp neckline that holds shape wash after wash.',
      relaxed: 'The AIRism Cotton Oversized Crew Neck (₹1,490) gives sweat-wicking comfort inside with structured cotton outside.'
    },
    highlights: ['Direct product page link', 'Built for humid weather', 'Shape-retaining collar']
  },
  'mango-women': {
    storeName: 'Mango (Myntra India)',
    platform: 'myntra.com',
    productName: 'Basic 100% Cotton T-Shirt',
    category: 'top',
    priceDisplay: '₹890 – ₹2,890',
    priceNote: 'Typical Mango India range',
    fabric: '100% Pure Cotton / Ribbed',
    fitTag: 'Tailored Mediterranean Cut',
    buyUrl: 'https://www.myntra.com/mango-tshirts-women',
    secondaryLabel: 'Mango Official IN',
    secondaryUrl: 'https://shop.mango.com/in/en',
    reasonByFit: {
      slim: 'Mango cuts clean through the bust and waist, giving an elevated smart-casual finish in your matched size.',
      regular: 'Available on Myntra India with quick delivery, COD, and easy exchanges if you fall between sizes.',
      relaxed: 'Choose your FitID-adjusted size for breathable straight-cut ease under blazers or solo.'
    },
    highlights: ['Fast Myntra India shipping', 'COD & easy size exchange', 'Elevated everyday basics']
  },
  'levis-women': {
    storeName: "Levi's India",
    platform: 'levi.in',
    productName: 'Pure Cotton Crew Neck / Graphic Tee',
    category: 'top',
    priceDisplay: '₹699 – ₹1,599',
    priceNote: 'Typical Levi’s India range',
    fabric: '100% Breathable Cotton',
    fitTag: 'Classic American Standard',
    buyUrl: 'https://levi.in/',
    reasonByFit: {
      slim: "Levi's cotton tees soften with wear and sit comfortably on narrower shoulders without clinging.",
      regular: 'Timeless crew-neck cut designed specifically to pair with high-rise denim and everyday layering.',
      relaxed: "Levi's looser fits give plenty of breathing room while keeping a flattering shoulder seam."
    },
    highlights: ['Durable pure cotton', 'Official India store (COD)', 'Matches Levi’s denim well']
  },
  'urbanic-women': {
    storeName: 'Urbanic (Myntra India)',
    platform: 'myntra.com',
    productName: 'Trendy Ribbed & Graphic Cotton Tees',
    category: 'top',
    priceDisplay: '₹499 – ₹1,499',
    priceNote: 'Typical Urbanic India range',
    fabric: 'Stretch Cotton / Ribbed Knit',
    fitTag: 'Fitted Youth Silhouette',
    buyUrl: 'https://www.myntra.com/urbanic-tshirts',
    secondaryLabel: 'Urbanic Tops',
    secondaryUrl: 'https://www.myntra.com/urbanic-tops',
    reasonByFit: {
      slim: 'Urbanic specializes in cropped and body-skimming stretch tees that match your exact bust-to-waist ratio.',
      regular: 'Slightly shorter hemlines and trend-led silhouettes—your FitID size keeps comfort balanced.',
      relaxed: 'Use your FitID relaxed size here since Urbanic cuts tend to sit closer around the torso.'
    },
    highlights: ['Trend-first everyday cuts', 'Available via Myntra India', 'Great for going-out fits']
  },
  'asos-women': {
    storeName: 'ASOS DESIGN (AJIO India)',
    platform: 'ajio.com',
    productName: 'ASOS DESIGN Cotton Essential & Graphic Tee',
    category: 'top',
    priceDisplay: '₹500 – ₹3,100',
    priceNote: 'Typical AJIO India range',
    fabric: 'Cotton Jersey',
    fitTag: 'London Modern Standard',
    buyUrl: 'https://www.ajio.com/s/asos-design-t-shirts',
    secondaryLabel: 'All ASOS on AJIO',
    secondaryUrl: 'https://www.ajio.com/b/asos',
    reasonByFit: {
      slim: 'UK-standard bodice proportions align neatly with your FitID bust and waist measurements.',
      regular: 'Shopped directly inside India through AJIO with local INR pricing, COD, and easy returns.',
      relaxed: 'ASOS oversized drops pair effortlessly with cargos and wide-leg denim.'
    },
    highlights: ['No customs — ships in India', 'COD & returns via AJIO', 'Global UK styles']
  },
  'bewakoof-women': {
    storeName: 'Bewakoof India',
    platform: 'bewakoof.com',
    productName: 'Boyfriend Fit 100% Cotton T-Shirt',
    category: 'top',
    priceDisplay: '₹412 – ₹499',
    priceNote: 'Typical Bewakoof India price',
    fabric: '100% Cotton Single Jersey',
    fitTag: 'Relaxed Urban Streetwear',
    buyUrl: 'https://www.bewakoof.com/p/women-boyfriend-t-shirts',
    secondaryLabel: 'Oversized Tees',
    secondaryUrl: 'https://www.bewakoof.com/p/women-oversized-t-shirts',
    relaxedOverride: {
      productName: 'Women’s Oversized Cotton T-Shirt',
      priceDisplay: '₹699 – ₹799',
      priceNote: 'Typical Bewakoof India price',
      buyUrl: 'https://www.bewakoof.com/p/women-oversized-t-shirts'
    },
    reasonByFit: {
      slim: 'Pre-shrunk single-jersey cotton gives an easy, breathable Indian summer fit without clinging.',
      regular: 'Bewakoof boyfriend tees are cut for effortless everyday comfort at pocket-friendly INR prices.',
      relaxed: 'Drop-shoulder oversized tees (₹699–₹799) deliver an authentic streetwear drape from XS up to 6XL.'
    },
    highlights: ['Made for Indian climate', 'Budget-friendly INR pricing', 'Sizes XS up to 6XL']
  },

  // ======================== MEN'S PICKS (INDIA) ========================
  'zara-men': {
    storeName: 'Zara India',
    platform: 'zara.com/in',
    productName: 'Basic Heavyweight Cotton T-Shirt',
    category: 'top',
    priceDisplay: '₹750 – ₹1,650',
    priceNote: 'Slim Basic ~₹950 • Heavyweight ~₹1,650',
    fabric: 'Compact Heavyweight Cotton',
    fitTag: 'European Slim / Regular',
    buyUrl: 'https://www.zara.com/in/en/man-basics-t-shirts-l7775.html',
    secondaryLabel: 'All Men Tees',
    secondaryUrl: 'https://www.zara.com/in/en/man-t-shirts-l712.html',
    reasonByFit: {
      slim: 'Zara cuts narrower in the chest and shoulders—your FitID size keeps the silhouette sharp and structured.',
      regular: 'Compact heavyweight cotton hangs cleanly without clinging, giving a crisp minimal aesthetic.',
      relaxed: 'Opt for Zara’s boxy or relaxed heavyweight fit in your FitID size for clean drape.'
    },
    highlights: ['Thick non-sheer cotton', 'Clean collar structure', 'Ships across India']
  },
  'hm-men': {
    storeName: 'H&M India',
    platform: 'www2.hm.com/en_in',
    productName: 'Regular Fit Cotton T-Shirt',
    category: 'top',
    priceDisplay: '₹499 (3-pack ₹1,499)',
    priceNote: 'Typical H&M India price',
    fabric: 'Lightweight Cotton Jersey',
    fitTag: 'Scandinavian Regular',
    buyUrl: 'https://www.hm.com/en_in/men/shop-by-product/t-shirts-and-vests.html',
    secondaryLabel: 'Men Basics',
    secondaryUrl: 'https://www.hm.com/en_in/men/shop-by-product/basics.html',
    reasonByFit: {
      slim: 'True-to-size Scandinavian proportions hug shoulders cleanly while staying comfortable at the waist.',
      regular: 'Best everyday wardrobe builder in India at ₹499—great solo or layered under overshirts.',
      relaxed: 'Comfortable room across chest and sleeves; grab the 3-pack for easy rotation.'
    },
    highlights: ['₹499 essential staple', '3-pack value available', 'Easy India returns']
  },
  'uniqlo-men': {
    storeName: 'Uniqlo India',
    platform: 'uniqlo.com/in',
    productName: 'AIRism Cotton Oversized Crew Neck T-Shirt',
    category: 'top',
    priceDisplay: '₹1,490',
    priceNote: 'Uniqlo India MRP (incl. taxes)',
    fabric: 'AIRism Cool Inside • Cotton Outside',
    fitTag: 'Japanese Oversized Boxy',
    buyUrl: 'https://www.uniqlo.com/in/en/products/E465185-000',
    reasonByFit: {
      slim: 'Smooth AIRism lining keeps you cool in Indian heat—your FitID size keeps the oversized cut neat, not sloppy.',
      regular: 'One of the highest-rated tees in India: structured drape on the outside with breathable AIRism inside.',
      relaxed: 'Built with dropped shoulders and wider sleeves for an effortless boxy streetwear look.'
    },
    highlights: ['Direct product link (E465185)', 'Ideal for Indian summers', 'Verified ₹1,490 MRP']
  },
  'levis-men': {
    storeName: "Levi's India",
    platform: 'levi.in',
    productName: 'Regular Fit Solid Jersey Cotton T-Shirt',
    category: 'top',
    priceDisplay: '₹480 – ₹1,500',
    priceNote: 'Typical Levi’s India range',
    fabric: '100% Pure Jersey Cotton',
    fitTag: 'American Heritage Regular',
    buyUrl: 'https://levi.in/',
    reasonByFit: {
      slim: "Levi's runs roomier across the chest—your FitID size avoids excessive bagginess.",
      regular: 'Dependable, breathable everyday jersey tee that pairs naturally with jeans or chinos.',
      relaxed: 'Straight heritage torso with generous chest comfort that lasts wash after wash.'
    },
    highlights: ['Official Levi’s India store', 'COD & pan-India delivery', 'Long-lasting pure cotton']
  },
  'bewakoof-men': {
    storeName: 'Bewakoof India',
    platform: 'bewakoof.com',
    productName: 'Men’s 100% Cotton Oversized T-Shirt',
    category: 'top',
    priceDisplay: '₹499 – ₹999',
    priceNote: 'Frequent deals on Bewakoof',
    fabric: '100% Breathable Cotton',
    fitTag: 'Relaxed Urban Streetwear',
    buyUrl: 'https://www.bewakoof.com/men-oversized-t-shirts',
    secondaryLabel: 'All Men Tees',
    secondaryUrl: 'https://www.bewakoof.com/men-t-shirts',
    reasonByFit: {
      slim: 'Breathable pre-shrunk cotton tuned for Indian summers; size follows your FitID chest accurately.',
      regular: 'Great for casual streetwear and daily college wear with drop-shoulder balance.',
      relaxed: 'Generous boxy silhouette built for comfort and layering.'
    },
    highlights: ['Built for Indian weather', 'Sizes XS to 6XL', 'Frequent combo discounts']
  },
  'snitch-men': {
    storeName: 'Snitch India',
    platform: 'snitch.com',
    productName: 'Supima / Essential Cotton Crew Neck T-Shirt',
    category: 'top',
    priceDisplay: '₹699 – ₹1,400',
    priceNote: 'Typical Snitch India range',
    fabric: 'Supima & Heavy Cotton',
    fitTag: 'Tailored Fast-Fashion Slim',
    buyUrl: 'https://snitch.com/',
    secondaryLabel: 'Snitch on Myntra',
    secondaryUrl: 'https://www.myntra.com/snitch-tshirts',
    reasonByFit: {
      slim: 'Snitch tailors close around chest and biceps—your FitID size nails that crisp athletic taper.',
      regular: 'Since Snitch cuts slim, your FitID matched size keeps it sharp without feeling tight.',
      relaxed: 'We already shifted your FitID match for extra room across the torso and shoulders.'
    },
    highlights: ['Indian homegrown favorite', 'Sharp modern fit', 'Also stocked on Myntra']
  },
  'nike-men': {
    storeName: 'Nike India',
    platform: 'nike.com/in',
    productName: 'Nike Sportswear Club Men’s T-Shirt',
    category: 'top',
    priceDisplay: '₹2,200 – ₹2,600',
    priceNote: 'Typical Nike India range',
    fabric: 'Everyday Soft Cotton • Futura Logo',
    fitTag: 'Athletic Classic Fit',
    buyUrl: 'https://www.nike.com/in/',
    reasonByFit: {
      slim: 'Classic athletic cut stays clean across the shoulders and upper arms.',
      regular: 'Soft everyday cotton with subtle embroidered Futura logo—relaxed through body and hips.',
      relaxed: 'Comfortable ergonomic movement great for gym-to-street wear in your FitID size.'
    },
    highlights: ['Signature embroidered logo', 'Official Nike India store', 'Athletic shoulder cut']
  },
  'asos-men': {
    storeName: 'ASOS DESIGN (AJIO India)',
    platform: 'ajio.com',
    productName: 'ASOS DESIGN Essential & Oversized Cotton Tee',
    category: 'top',
    priceDisplay: '₹500 – ₹3,100',
    priceNote: 'Typical AJIO India range',
    fabric: 'Cotton Jersey',
    fitTag: 'British Modern Standard',
    buyUrl: 'https://www.ajio.com/s/asos-design-t-shirts',
    secondaryLabel: 'All ASOS on AJIO',
    secondaryUrl: 'https://www.ajio.com/b/asos',
    reasonByFit: {
      slim: 'True-to-chest UK proportions with clean sleeves give a sharp fitted profile.',
      regular: 'Now directly available in India through AJIO—no international customs fees.',
      relaxed: 'Boxy London streetwear silhouettes with longer sleeves and heavier drape.'
    },
    highlights: ['Zero customs via AJIO', 'COD & easy India returns', 'Fresh UK designs']
  }
};

export function getProductPick(brandId, fitPreference = 'regular') {
  const base = PRODUCT_PICKS[brandId];
  if (!base) return null;

  const override = fitPreference === 'relaxed' && base.relaxedOverride ? base.relaxedOverride : null;
  const reason =
    base.reasonByFit?.[fitPreference] ||
    base.reasonByFit?.regular ||
    'Matched to your FitID measurements for optimal comfort and proportion.';

  return {
    ...base,
    ...(override || {}),
    fitReason: reason
  };
}
