// Keep the legacy URLs: bio.htm.njk -> bio.htm (not bio.htm/index.html).
// filePathStem for "bio.htm.njk" is "/bio.htm", so this restores the exact
// same output paths the hand-templated site had.
module.exports = {
	permalink: (data) => data.page.filePathStem,
};
