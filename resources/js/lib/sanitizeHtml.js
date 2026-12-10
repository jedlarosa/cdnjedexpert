const ALLOWED_TAGS = new Set([
  'P',
  'BR',
  'STRONG',
  'B',
  'EM',
  'I',
  'U',
  'S',
  'STRIKE',
  'UL',
  'OL',
  'LI',
  'H2',
  'H3',
  'H4',
  'BLOCKQUOTE',
  'A',
  'CODE',
  'PRE',
  'HR',
]);

const DISCARDED_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'IFRAME',
  'OBJECT',
  'EMBED',
  'FORM',
  'INPUT',
  'BUTTON',
  'SVG',
  'MATH',
]);

function isSafeUrl(url) {
  const value = url.trim();

  if (value === '' || value.startsWith('#')) {
    return true;
  }

  try {
    const parsed = new URL(value, window.location.origin);

    return ['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

function cleanNode(node) {
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return;
  }

  const tag = node.tagName.toUpperCase();

  if (DISCARDED_TAGS.has(tag)) {
    node.remove();

    return;
  }

  if (!ALLOWED_TAGS.has(tag)) {
    const children = [...node.childNodes];

    children.forEach((child) => cleanNode(child));
    node.replaceWith(...children);

    return;
  }

  [...node.attributes].forEach((attribute) => {
    const name = attribute.name.toLowerCase();

    if (tag === 'A' && name === 'href' && isSafeUrl(attribute.value)) {
      return;
    }

    node.removeAttribute(attribute.name);
  });

  if (tag === 'A') {
    node.setAttribute('rel', 'noopener noreferrer');
  }

  [...node.childNodes].forEach((child) => cleanNode(child));
}

/**
 * Sanitizes the admin description preview with the same allow-list used
 * server-side. The saved value is sanitized again by PHP.
 */
export default function sanitizeHtml(html) {
  if (!html || typeof window === 'undefined') {
    return '';
  }

  const document = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const root = document.body.firstElementChild;

  if (!root) {
    return '';
  }

  [...root.childNodes].forEach((child) => cleanNode(child));

  return root.innerHTML;
}
