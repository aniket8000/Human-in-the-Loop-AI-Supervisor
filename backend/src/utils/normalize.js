function normalizeQuestion(q) {
  if (!q) return '';
  return q
    .toString()
    .toLowerCase()
    .replace(/[^\w\s]/g, '')  // remove punctuation
    .replace(/\s+/g, ' ')
    .trim();
}

module.exports = { normalizeQuestion };
