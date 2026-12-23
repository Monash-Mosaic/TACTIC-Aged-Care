/** Jest transformer: import .txt files as UTF-8 string modules (mirrors Turbopack `type: "text"`). */
export default {
  process(sourceText) {
    return {
      code: `module.exports = ${JSON.stringify(sourceText)};`,
    };
  },
};
