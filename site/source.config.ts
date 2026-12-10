import { remarkDirectiveAdmonition } from 'fumadocs-core/mdx-plugins/remark-directive-admonition';
import { defineConfig } from 'fumadocs-mdx/config';
import remarkDirective from 'remark-directive';

export default defineConfig({
  mdxOptions: {
    remarkPlugins: (plugins) => [
      remarkDirective,
      [
        remarkDirectiveAdmonition,
        {
          types: {
            note: 'info',
            tip: 'info',
            info: 'info',
            caution: 'warning',
            warn: 'warning',
            warning: 'warning',
            danger: 'error',
            success: 'success',
          },
        },
      ],
      ...plugins,
    ],
  },
});
