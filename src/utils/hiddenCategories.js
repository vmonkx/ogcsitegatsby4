const parseHiddenCategoryIds = (
  rawValue = process.env.GATSBY_HIDDEN_CATEGORY_IDS
) => {
  if (!rawValue) {
    return [];
  }

  return String(rawValue)
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
};

const isCategoryHidden = (
  documentId,
  rawValue = process.env.GATSBY_HIDDEN_CATEGORY_IDS
) => {
  if (!documentId) {
    return false;
  }

  return parseHiddenCategoryIds(rawValue).includes(String(documentId).trim());
};

module.exports = {
  parseHiddenCategoryIds,
  isCategoryHidden,
};
