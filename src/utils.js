/**
 * Utility functions for the Spider-Verse Portfolio
 */

/**
 * Creates a URL for a page using hash-based routing
 * @param {string} pageName - The name of the page
 * @returns {string} The hash-based URL
 */
export function createPageUrl(pageName) {
  return `#/${pageName.toLowerCase()}`;
}

/**
 * Gets the current page name from the URL hash
 * @returns {string} The current page name
 */
export function getCurrentPage() {
  const hash = window.location.hash.slice(2); // Remove '#/' from hash
  return hash.charAt(0).toUpperCase() + hash.slice(1) || 'Home';
}

/**
 * Smooth scroll to element
 * @param {string} elementId - The ID of the element to scroll to
 */
export function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Clamp a number between min and max values
 * @param {number} value - The value to clamp
 * @param {number} min - The minimum value
 * @param {number} max - The maximum value
 * @returns {number} The clamped value
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Linear interpolation between two values
 * @param {number} start - The start value
 * @param {number} end - The end value
 * @param {number} t - The interpolation factor (0-1)
 * @returns {number} The interpolated value
 */
export function lerp(start, end, t) {
  return start * (1 - t) + end * t;
}

/**
 * Generate a random number between min and max
 * @param {number} min - The minimum value
 * @param {number} max - The maximum value
 * @returns {number} A random number
 */
export function random(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Debounce function to limit how often a function can fire
 * @param {Function} func - The function to debounce
 * @param {number} wait - The wait time in milliseconds
 * @returns {Function} The debounced function
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function to limit execution rate
 * @param {Function} func - The function to throttle
 * @param {number} limit - The time limit in milliseconds
 * @returns {Function} The throttled function
 */
export function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
