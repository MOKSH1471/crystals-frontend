import { Product, ProductImage } from '../types';

export interface ResolvedProductImages {
  /** The authentic original photographed image (default on top) */
  primary: string;
  /** The high-definition consecrated Gemini generated image (active on hover) or same if single image */
  secondary: string;
  gallery: ProductImage[];
  isSingleImage: boolean;
}

/**
 * Checks if a given image URL is an external placeholder (e.g. Unsplash) or empty.
 */
export const isPlaceholderUrl = (url?: string): boolean => {
  if (!url || typeof url !== 'string') return true;
  const lower = url.toLowerCase();
  return (
    lower.includes('images.unsplash.com') ||
    lower.includes('via.placeholder.com') ||
    lower.includes('dummyimage.com') ||
    lower.includes('placeholder')
  );
};

/**
 * Resolves original image as primary (default on top) and Gemini image as secondary (on hover).
 * If a product only has one image, it retains that exact image with no artificial secondary swap.
 */
export const getResolvedProductImages = (product: Partial<Product> | null | undefined): ResolvedProductImages => {
  const name = (product?.name || '').toLowerCase();
  const slug = (product?.slug || '').toLowerCase();
  
  let categorySlug = '';
  if (product && Array.isArray(product.categoryIds) && product.categoryIds[0]) {
    const firstCat = product.categoryIds[0];
    if (typeof firstCat === 'object' && firstCat && 'slug' in firstCat) {
      categorySlug = ((firstCat as any).slug || '').toLowerCase();
    }
  }
  if (!categorySlug && product && (product as any).categorySlug) {
    categorySlug = String((product as any).categorySlug).toLowerCase();
  }
  if (!categorySlug && product && (product as any).category) {
    categorySlug = String((product as any).category).toLowerCase();
  }

  // Default fallback
  let primary = '/images/original/rose bracelet.jpeg';
  let secondary = '/images/gemini/Gemini_Generated_Image_rose.png';
  let alt = product?.name || 'Sacred Natural Crystal';
  let isSingleImage = false;

  // ── 1. Seven Horses Pyrite Frame (Pair) ──
  if (name.includes('horse') || slug.includes('horse') || name.includes('7h') || slug.includes('7h')) {
    primary = '/images/original/seven horses frame.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_7horses.png';
    alt = 'Seven Running Horses Golden Pyrite Frame';
  }
  // ── 2. Dhan Labh Frame (Pair) ──
  else if (name.includes('dhan labh') || slug.includes('dhan-labh') || slug.includes('labh')) {
    primary = '/images/original/dhan labh frame.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_dhan labh.png';
    alt = 'Dhan Labh Prosperity Sacred Frame';
  }
  // ── 3. Dhan Yog Bracelet / Frame (Pair) ──
  else if (name.includes('dhan yog') || slug.includes('dhan-yog') || name.includes('dy-005')) {
    primary = '/images/original/dhan yog.jpg';
    secondary = '/images/gemini/Gemini_Generated_Image_dhan yog.png';
    alt = 'Dhan Yog Prosperity Combination';
  }
  // ── 4. Shri Yantra Frame (Pair) ──
  else if (
    (name.includes('shri yantra') && (name.includes('frame') || slug.includes('frame'))) ||
    (slug.includes('shri-yantra') && slug.includes('frame'))
  ) {
    primary = '/images/original/shri yantra frame.jpeg';
    secondary = '/images/gemini/shri yantra.png';
    alt = 'Shri Yantra Golden Pyrite Frame';
  }
  // ── 5. Gayatri Mantra Frame (Single Authentic Original Specimen) ──
  else if (
    name.includes('gayatri') ||
    slug.includes('gayatri') ||
    name.includes('mantra') ||
    slug.includes('mantra')
  ) {
    primary = '/images/original/gayatri.jpeg';
    secondary = '/images/original/gayatri.jpeg';
    alt = 'Gayatri Mantra Golden Pyrite Sacred Frame';
    isSingleImage = true;
  }
  // ── 6. Shree Yantra Pyramid (Original only: single image pyramid.jpeg) ──
  else if (
    name.includes('pyramid') ||
    slug.includes('pyramid') ||
    categorySlug === 'pyramids'
  ) {
    primary = '/images/original/pyramid.jpeg';
    secondary = '/images/original/pyramid.jpeg';
    alt = 'Sacred Shree Yantra Energized Pyramid';
    isSingleImage = true;
  }
  // ── 7. Ganesh Keychain (Pair) ──
  else if (name.includes('ganesh') || slug.includes('ganesh')) {
    primary = '/images/original/ganesh ji keychain.png';
    secondary = '/images/gemini/Gemini_Generated_Image_ganesh ji keychain.png';
    alt = 'Lord Ganesha Sacred Pyrite Keychain';
  }
  // ── 8. Hanuman Keychain (Pair) ──
  else if (name.includes('hanuman') || slug.includes('hanuman')) {
    primary = '/images/original/hanuman ji keychain.png';
    secondary = '/images/gemini/Gemini_Generated_Image_hanuman ji keychain.png';
    alt = 'Lord Hanuman Protection Pyrite Keychain';
  }
  // ── 9. Lakshmi Keychain (Pair) ──
  else if (
    (name.includes('lakshmi') && (name.includes('keychain') || slug.includes('keychain'))) ||
    slug.includes('lakshmi-keychain') ||
    slug.includes('lakshmi-ji-keychain')
  ) {
    primary = '/images/original/lakshmi ji keychain.png';
    secondary = '/images/gemini/Gemini_Generated_Image_lakshmi ji keychain.png';
    alt = 'Goddess Lakshmi Wealth Pyrite Keychain';
  }
  // ── 10. Shri Yantra Keychain (Pair) ──
  else if (
    (name.includes('yantra') && (name.includes('keychain') || slug.includes('keychain'))) ||
    slug.includes('shri-yantra-keychain')
  ) {
    primary = '/images/original/shri yantra keychain.jpg';
    secondary = '/images/gemini/Gemini_Generated_Image_shri yantra keychain.png';
    alt = 'Shri Yantra Sacred Keychain';
  }
  // ── 11. Om Keychain (Pair with Consecrated Gemini Om Perspective) ──
  else if (
    (name.includes('om') && (name.includes('keychain') || slug.includes('keychain'))) ||
    slug.includes('om-keychain') ||
    name.includes('kc-om') ||
    slug.includes('kc-om')
  ) {
    primary = '/images/original/om keychain.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_om.png';
    alt = 'Sacred Om Pyrite Keychain';
    isSingleImage = false;
  }
  // ── 12. Amethyst Bracelet (Pair) ──
  else if (name.includes('amethyst') || slug.includes('amethyst')) {
    primary = '/images/original/amethyst bracelet.jpg';
    secondary = '/images/gemini/Gemini_Generated_Image_amethyst.png';
    alt = 'Natural Amethyst Serenity Bracelet';
  }
  // ── 13. Tiger Eye Bracelet (Pair) ──
  else if (name.includes('tiger eye') || slug.includes('tiger-eye') || slug.includes('tiger')) {
    primary = '/images/original/tiger eye.jpg';
    secondary = '/images/gemini/Gemini_Generated_Image_tiger eye.png';
    alt = 'Golden Tiger Eye Courage Bracelet';
  }
  // ── 14. Golden Pyrite Bracelet / Money Magnet (Pair) ──
  else if (name.includes('pyrite') || slug.includes('pyrite') || categorySlug.includes('raw-pyrites')) {
    primary = '/images/original/pyrite bracelet.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_pyrite.png';
    alt = 'Golden Pyrite Wealth & Money Magnet Bracelet';
  }
  // ── 15. Natural Green Jade Bracelet (Pair) ──
  else if (name.includes('jade') || slug.includes('jade')) {
    primary = '/images/original/jade bracelet.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_jade.png';
    alt = 'Natural Green Jade Harmony Bracelet';
  }
  // ── 16. Green Aventurine / Green Bracelet (Pair) ──
  else if (name.includes('aventurine') || slug.includes('aventurine') || name.includes('green') || slug.includes('green')) {
    primary = '/images/original/green bracelet.jpg';
    secondary = '/images/gemini/Gemini_Generated_Image_green bracelet.png';
    alt = 'Green Aventurine Opportunity & Luck Bracelet';
  }
  // ── 17. 7 Chakra Gem Tree / Bonsai (Pair) ──
  else if (
    name.includes('tree') ||
    slug.includes('tree') ||
    name.includes('gemstone') ||
    categorySlug.includes('gem-trees')
  ) {
    primary = '/images/original/gem tree.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_gemstone.png';
    alt = '7 Chakra Natural Gemstone Bonsai Tree';
  }
  // ── 18. Anklets (Paired with Consecrated Gemini Black Spinel Rendering) ──
  else if (name.includes('anklet') || slug.includes('anklet') || categorySlug.includes('anklets')) {
    primary = '/images/original/anklet.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_black spinel bracelet.png';
    alt = 'Natural Faceted Black Spinel & Pyrite Energy Anklet';
    isSingleImage = false;
  }
  // ── 19. Triple Protection Bracelet (Pair) ──
  else if (
    name.includes('triple protection') ||
    slug.includes('triple-protection') ||
    name.includes('shield')
  ) {
    primary = '/images/original/tripe protectiom.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_triple protection.png';
    alt = 'Triple Protection Shield Bracelet (Hematite, Obsidian, Tiger Eye)';
    isSingleImage = false;
  }
  // ── 20. Black Spinel Bracelet (Gemini single) ──
  else if (name.includes('spinel') || slug.includes('spinel') || name.includes('obsidian') || name.includes('black')) {
    primary = '/images/gemini/Gemini_Generated_Image_black spinel bracelet.png';
    secondary = '/images/gemini/Gemini_Generated_Image_black spinel bracelet.png';
    alt = 'Natural Black Spinel Shield Bracelet';
    isSingleImage = true;
  }
  // ── 21. Natural Rose Quartz Bracelet (Pair) ──
  else if (name.includes('rose') || slug.includes('rose') || name.includes('quartz') || name.includes('love')) {
    primary = '/images/original/rose bracelet.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_rose.png';
    alt = 'Natural Rose Quartz Heart Chakra Bracelet';
  }
  // ── Category Fallbacks ──
  else if (categorySlug === 'bracelets') {
    primary = '/images/original/rose bracelet.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_rose.png';
  } else if (categorySlug === 'pyrite-frames') {
    primary = '/images/original/seven horses frame.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_7horses.png';
  } else if (categorySlug === 'pyramids') {
    primary = '/images/original/pyramid.jpeg';
    secondary = '/images/original/pyramid.jpeg';
    isSingleImage = true;
  } else if (categorySlug === 'gem-trees') {
    primary = '/images/original/gem tree.jpeg';
    secondary = '/images/gemini/Gemini_Generated_Image_gemstone.png';
  } else if (categorySlug === 'key-chains') {
    primary = '/images/original/ganesh ji keychain.png';
    secondary = '/images/gemini/Gemini_Generated_Image_ganesh ji keychain.png';
  }

  // Check if product has explicit multi-images passed from backend (not unsplash placeholders)
  const validBackendImages = (product?.images || []).filter((img) => !isPlaceholderUrl(img?.url));

  if (validBackendImages.length > 1) {
    primary = validBackendImages[0].url;
    secondary = validBackendImages[1].url;
    isSingleImage = false;
  } else if (validBackendImages.length === 1 && !validBackendImages[0].url.startsWith('/images/original/')) {
    primary = validBackendImages[0].url;
    if (isSingleImage) {
      secondary = primary;
    }
  }

  const gallery: ProductImage[] = isSingleImage
    ? [
        {
          _id: 'img-1',
          url: primary,
          publicId: 'original-single-image',
          alt,
          sortOrder: 0,
        },
      ]
    : [
        {
          _id: 'img-pri',
          url: primary,
          publicId: 'original-photo',
          alt: `${alt} (Original Specimen)`,
          sortOrder: 0,
        },
        {
          _id: 'img-sec',
          url: secondary,
          publicId: 'gemini-consecrated',
          alt: `${alt} (Consecrated Perspective)`,
          sortOrder: 1,
        },
      ];

  return { primary, secondary, gallery, isSingleImage };
};

/**
 * Returns the primary (original) display image for a product.
 */
export const getProductPrimaryImage = (product: Partial<Product> | null | undefined): string => {
  return getResolvedProductImages(product).primary;
};
