import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
	preprocess: [
		vitePreprocess(),
		{
			name: 'slow',
			// keep the component busy long enough that the browser requests its style module mid-recompile
			async markup() {
				await new Promise((resolve) => setTimeout(resolve, 300));
			}
		}
	]
};
