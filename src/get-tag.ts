type Attributes = Object & {
  [key: string]: string | boolean;
};

type Options = {
  textContent?: string | null;
  attributes?: Attributes | null;
  selfClosing?: boolean;
  trailingSlash?: boolean;
};

const selfClosingTags = [
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr'
];

function isPlainObject(obj: unknown): obj is Record<string, unknown> {
  if (!obj) return false;
  return typeof obj === 'object' && obj.constructor === Object;
}

function isAttributesObject(obj: Attributes | undefined | null): obj is Attributes {
  return isPlainObject(obj);
}

function isOptionsObject(obj: string | Options | null | undefined): obj is Options {
  return isPlainObject(obj);
}

/**
 * Create an HTML tag string.
 * @param {string} tag HTML tag name.
 * @param {string | Options} textContentOrOptions Text content or an options object.
 * @param {Object} attributes Object representing attributes as key/value pairs.
 * @param {boolean} selfClosing Boolean representing a self closing element. Set to true if `tag` is a known [void-element](https://www.w3.org/TR/2011/WD-html-markup-20110113/syntax.html#void-elements).
 * @param {boolean} trailingSlash Boolean representing if a self closing element should contain a trailing slash.
 * @returns {string} A string representing the HTML element.
 */
function getTag(tag: string, options: Options): string;
function getTag(tag: string, textContent?: string | null, attributes?: Attributes | null, selfClosing?: boolean, trailingSlash?: boolean): string;
function getTag(tag: string, textContentOrOptions?: string | Options | null, attributes?: Attributes | null, selfClosing?: boolean, trailingSlash?: boolean): string {
  if (!tag || typeof tag !== 'string') {
    throw new Error('Invalid HTML tag name. The first parameter `tag` is required and must be a string');
  }

  let textContent: string | null | undefined;
  if (isOptionsObject(textContentOrOptions)) {
    ({ textContent, attributes, selfClosing, trailingSlash } = textContentOrOptions);
  } else {
    textContent = textContentOrOptions;
  }

  tag = tag.toLowerCase();
  const isSelfClosing = selfClosingTags.includes(tag) || selfClosing;

  let attrs = '';
  if (isAttributesObject(attributes)) {
    for (const key in attributes) {
      attrs += `${key}="${attributes[key]}" `;
    }
  }

  const closingChars = (isSelfClosing && trailingSlash) ? ' />' : '>';
  const openingTag = `<${tag} ${attrs}`.trim() + closingChars;
  const closingTag = isSelfClosing ? '' : `</${tag}>`;

  if (isSelfClosing) {
    return openingTag;
  }

  return `${openingTag}${textContent || ''}${closingTag}`;
}

module.exports = getTag;
