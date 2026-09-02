<script lang="ts">
	import type { SocialLink } from '$lib/config/site';
	import { Github, Instagram, Linkedin, Mail } from '@lucide/svelte';
	import MediumIcon from './MediumIcon.svelte';

	let {
		icon,
		size = 20,
		strokeWidth = 2.4
	}: { icon: SocialLink['icon']; size?: number; strokeWidth?: number } = $props();

	const iconMap = {
		github: Github,
		linkedin: Linkedin,
		instagram: Instagram,
		medium: MediumIcon,
		mail: Mail
	} as const;

	let IconComponent = $derived(iconMap[icon]);
</script>

<IconComponent {size} {strokeWidth} />
