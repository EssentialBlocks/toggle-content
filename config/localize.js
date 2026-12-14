/**
 * Namespaced stand-ins for the globals the shared `controls` bundle reads.
 *
 * `controls/src` reads `EssentialBlocksLocalize`, `eb_conditional_localize`
 * and `EssentialBlocksProLocalize` as free variables. Every Essential Blocks
 * plugin used to print those names with `wp_localize_script()`, which emits a
 * plain global `var`, so the last plugin printed replaced everyone else's
 * data (a missing `responsiveBreakpoints` turned every editor media query
 * into `max-width: undefinedpx`).
 *
 * `controls` is a shared submodule, so its references are not edited here.
 * `config/modules.webpack.config.js` registers a webpack ProvidePlugin that
 * resolves each free variable to the matching export below, so this plugin's
 * dist/modules.js reads Toggle Content's own data and nothing else.
 *
 * The names are printed by `Toggle_Content_Helper::enqueues()` (includes/helpers.php).
 */

/**
 * Read a global object, or undefined when it is absent or not an object.
 *
 * @param {string} name Global variable name.
 * @return {Object|undefined} The object, if there is one.
 */
function readGlobalObject( name ) {
	if ( typeof window === "undefined" ) {
		return undefined;
	}

	const value = window[ name ];

	return value && typeof value === "object" ? value : undefined;
}

/**
 * Editor data. Printed as `ToggleContentLocalize`.
 *
 * Defaults to an empty object: `controls/src/helpers` destructures it without
 * an optional chain.
 */
export const EssentialBlocksLocalize = readGlobalObject( "ToggleContentLocalize" ) || {};

/**
 * Which editor is running. Printed as `ToggleContentConditionalLocalize` on the post
 * and site editor screens only; the controls treat a missing `editor_type`
 * as `edit-post`.
 */
export const eb_conditional_localize = readGlobalObject( "ToggleContentConditionalLocalize" ) || {};

/**
 * Essential Blocks Pro's data, if Pro is installed. Not namespaced and not
 * defaulted: this plugin never prints it, and
 * `dynamic-field/components/InputController.js` tests the bare identifier,
 * which must stay falsy (not a ReferenceError) when Pro is absent.
 */
export const EssentialBlocksProLocalize = readGlobalObject( "EssentialBlocksProLocalize" );
