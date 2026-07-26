<script lang="ts">
	import { Search } from '@lucide/svelte';

	export let value = '';
	export let placeholder = 'Search';
	export let transparent = false;
</script>

<div class="relative">
	<div class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-black/35">
		<Search size={16} strokeWidth={2} />
	</div>

	<input
		bind:value
		type="text"
		{placeholder}
		class="h-12 w-full rounded-2xl border border-black/10 pr-4 pl-11 text-[15px] text-black transition outline-none placeholder:text-black/35 focus:border-black/20"
		class:bg-transparent={transparent}
		class:bg-white={!transparent}
	/>
</div>
