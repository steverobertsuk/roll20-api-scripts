// ————— BASIC TYPES —————

/**
 * Constructor for a simple 2D point. Use with new.
 *
 * @param {number} x - X coordinate.
 * @param {number} y - Y coordinate.
 */
export const pt = function (x, y) {
  this.x = x;
  this.y = y;
};

/**
 * Normalises a Roll20 library image URL to its 'thumb' size so the API can use it in createObj. Adds a random
 * cache-busting query string if the URL has none.
 *
 * @param {string} imgsrc - Image URL.
 * @returns {string|undefined} The cleaned thumb URL, or undefined if the URL is not a Roll20 library image.
 */
export const getCleanImgsrc = function (imgsrc) {
  const parts = imgsrc.match(/(.*\/images\/.*)(thumb|med|original|max)([^\?]*)(\?[^?]+)?$/);
  if (parts) {
    return parts[1] + 'thumb' + parts[3] + (parts[4] ? parts[4] : `?${Math.round(Math.random() * 9999999)}`);
  }
  return;
};
