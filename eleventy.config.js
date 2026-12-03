// Eleventy config: content lives in web/, the static site builds to _site/.
// web/*.htm.njk templates compile through the shared layout in
// web/_includes/base.njk (ported from web/template.html) to the same .htm
// URLs as before. Every other file in web/ is passed through byte-for-byte.
module.exports = function (eleventyConfig) {
	// Copy everything in web/ except the Eleventy sources (layout, *.njk
	// templates, directory data files). The filter gets paths relative to
	// web/, e.g. "images/spacer.gif". junk: true keeps legacy editor
	// backups (*~) and Thumbs.db — they shipped on the old site too.
	eleventyConfig.addPassthroughCopy('web', {
		junk: true,
		filter: [
			'**',
			'!**/*.njk',
			'!**/_includes/**',
			'!**/*.11tydata.js',
		],
	});

	return {
		dir: {
			input: 'web',
			output: '_site',
		},
		// Only .njk files are templates; .htm/.html passthrough untouched
		templateFormats: ['njk'],
	};
};
