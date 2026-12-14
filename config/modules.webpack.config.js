/**
 * Build config for this plugin's copy of the shared `controls` bundle.
 *
 * Extends `controls/webpack.config.js` rather than replacing it, so entry
 * points, output paths and the library name keep coming from the submodule.
 * The additions are the ProvidePlugin that rebinds the Essential Blocks
 * globals the submodule reads onto this plugin's own names (see
 * `config/localize.js` for why) and `config/localize-loader.js`, which turns
 * explicit `window` reads of those globals into free references so the
 * ProvidePlugin can rebind them too.
 *
 * Build with, from the plugin root:
 *
 *     npm run build:controls
 */
const path = require( "path" );

const controlsDir = path.resolve( __dirname, "..", "controls" );

// The build runs out of `controls/`, so webpack lives in `controls/node_modules`.
const webpack = require( require.resolve( "webpack", { paths: [ controlsDir ] } ) );

const baseConfig = require( path.join( controlsDir, "webpack.config.js" ) );

const localizeModule = path.resolve( __dirname, "localize.js" );

module.exports = {
	...baseConfig,
	module: {
		...baseConfig.module,
		rules: [
			{
				test: /\.[jt]sx?$/,
				include: path.join( controlsDir, "src" ),
				enforce: "pre",
				use: [ path.resolve( __dirname, "localize-loader.js" ) ],
			},
			...baseConfig.module.rules,
		],
	},
	plugins: [
		...baseConfig.plugins,
		new webpack.ProvidePlugin( {
			EssentialBlocksLocalize: [ localizeModule, "EssentialBlocksLocalize" ],
			eb_conditional_localize: [ localizeModule, "eb_conditional_localize" ],
			EssentialBlocksProLocalize: [ localizeModule, "EssentialBlocksProLocalize" ],
		} ),
	],
};
