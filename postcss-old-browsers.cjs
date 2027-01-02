/**
 * Lets Tailwind 4 styles work in browsers from 2020-2021 (Chrome and Edge 84+):
 * - padding-inline, padding-block and the margin versions need version 87, and the site is left-to-right only
 * - Tailwind gives its variables start values through @property (version 85), with a fallback
 *   that it only switches on for old Safari and Firefox; here the fallback is always on
 */
const plugin = () => ({
  postcssPlugin: 'old-browsers',
  OnceExit(root) {
    root.walkDecls(/^(padding|margin)-(inline|block)$/, (decl) => {
      // Two values ("start end") don't occur in this site; leave them alone if they ever do.
      if (/^\S+ \S/.test(decl.value.replace(/\(.*\)/, '()'))) return;
      const [box, axis] = decl.prop.split('-');
      for (const side of axis === 'inline' ? ['left', 'right'] : ['top', 'bottom']) {
        decl.cloneBefore({ prop: `${box}-${side}` });
      }
      decl.remove();
    });
    root.walkAtRules('supports', (rule) => {
      if (rule.params.includes('-moz-orient')) rule.replaceWith(rule.nodes);
    });
  },
});
plugin.postcss = true;
module.exports = plugin;
