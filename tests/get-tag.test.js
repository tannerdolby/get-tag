const getTag = require('../dist/get-tag');

describe('getTag module', () => {
  it('should create <title> with text content and a closing tag', () => {
    expect(getTag('title', 'Test Title')).toBe(
      '<title>Test Title</title>'
    );
  });

  it('should create <a> with attributes and a closing tag', () => {
    expect(getTag('a', 'Bug Saves The World', { href: 'foo' })).toBe(
      '<a href="foo">Bug Saves The World</a>'
    );
  });

  it('should create <meta>', () => {
    expect(getTag('meta', null, { name: 'author', content: 'foo' })).toBe(
      '<meta name="author" content="foo">'
    );
  });

  it('should create <link>', () => {
    expect(getTag('link', null, { rel: 'stylesheet', href: 'style.css' })).toBe(
      '<link rel="stylesheet" href="style.css">'
    );
  });

  it('should create <p> tag with text content and class attribute', () => {
    expect(getTag('p', 'foo bar', { class: 'prose' })).toBe(
      '<p class="prose">foo bar</p>'
    );
  });

  it('should create <img> tag', () => {
    expect(getTag('img', null, { src: 'foo.jpg', alt: 'a test image' })).toBe(
      '<img src="foo.jpg" alt="a test image">'
    );
  });

  it('should create <h1> tag', () => {
    expect(getTag('h1', 'Some Heading')).toBe('<h1>Some Heading</h1>');
  });

  it('should normalize tag names to lowercase', () => {
    expect(getTag('TITLE', 'Test Title')).toBe(
      '<title>Test Title</title>'
    );
  });

  it('should create empty non self closing tag', () => {
    expect(getTag('title')).toBe('<title></title>');
  });

  it('should create empty self closing tag', () => {
    expect(getTag('meta')).toBe('<meta>');
  });

  it('should create self closing tag with optional closing slash', () => {
    expect(getTag('img', null, null, true, true)).toBe('<img />');
  });

  it('should create an explicitly self closing non-void tag', () => {
    expect(getTag('div', null, null, true)).toBe('<div>');
  });

  it('should create an explicitly self closing non-void tag with a trailing slash', () => {
    expect(getTag('div', {
      selfClosing: true,
      trailingSlash: true
    })).toBe('<div />');
  });

  it('should create a tag using an options object', () => {
    expect(getTag('a', {
      textContent: 'Bug Saves The World',
      attributes: { href: 'foo' }
    })).toBe('<a href="foo">Bug Saves The World</a>');
  });

  it('should create an empty tag from an empty options object', () => {
    expect(getTag('title', {})).toBe('<title></title>');
  });

  it('should ignore trailing slash without self closing', () => {
    expect(getTag('div', {
      textContent: 'foo',
      trailingSlash: true
    })).toBe('<div>foo</div>');
  });

  it('should ignore text content for an explicitly self closing options object', () => {
    expect(getTag('div', {
      textContent: 'foo',
      attributes: { class: 'bar' },
      selfClosing: true
    })).toBe('<div class="bar">');
  });

  it('should create a self closing tag with all options', () => {
    expect(getTag('div', {
      textContent: 'foo',
      attributes: { class: 'bar' },
      selfClosing: true,
      trailingSlash: true
    })).toBe('<div class="bar" />');
  });

  it('should ignore missing, empty, or invalid options attributes', () => {
    expect(getTag('p', {
      textContent: 'foo',
    })).toBe('<p>foo</p>');

    expect(getTag('p', {
      textContent: 'foo',
      attributes: {},
    })).toBe('<p>foo</p>');

    expect(getTag('p', {
      textContent: 'foo',
      attributes: null,
    })).toBe('<p>foo</p>');

    expect(getTag('p', {
      textContent: 'foo',
      attributes: 'invalid',
    })).toBe('<p>foo</p>');
  });

  it('should create a tag with a boolean attribute', () => {
    expect(getTag('input', null, { disabled: true })).toBe(
      '<input disabled="true">'
    );
  });

  it('should throw error when a tag name is not provided', () => {
    const getTagMock = () => getTag();
    expect(getTagMock).toThrow(
      'Invalid HTML tag name. The first parameter `tag` is required and must be a string'
    );
  });

  it('should throw error when provided an invalid tag parameter', () => {
    const mocks = [
      () => getTag(123),
      () => getTag(['foo', 'bar']),
      () => getTag(false)
    ];

    mocks.forEach(mock => {
      expect(mock).toThrow(
        'Invalid HTML tag name. The first parameter `tag` is required and must be a string'
      );
    });
  });
});
