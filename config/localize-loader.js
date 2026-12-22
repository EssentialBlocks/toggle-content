/**
 * Pre-loader for the `controls` sources: turns explicit `window` reads of the
 * conditional-localize global into the free identifier.
 *
 * ProvidePlugin (see `modules.webpack.config.js`) only rebinds free variables.
 * `controls/src/group-controls/index.js` guards its preview-device sync with
 * `if (!window?.eb_conditional_localize)`, a member read the plugin cannot see.
 * This plugin no longer prints `eb_conditional_localize`, so once no sibling
 * prints it either that guard is always true and the block's `resOption` stops
 * following the editor's Desktop / Tablet / Mobile preview. Rewriting the read to
 * the bare name lets ProvidePlugin resolve it to this plugin's own object.
 *
 * @param {string} source Module source.
 * @return {string} Rewritten source.
 */
module.exports = function localizeLoader( source ) {
	return source.replace( /\bwindow\s*\?\.\s*eb_conditional_localize\b/g, "eb_conditional_localize" );
};
