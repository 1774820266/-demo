<template>
	<div id="app">
		<transition name="fade" mode="out-in">
			<!-- 关键：添加 :key -->
			<router-view :key="$route.fullPath" />
		</transition>
	</div>
</template>

<script>
	export default {
		name: 'app',
		mounted() {
			window.addEventListener('resize', this.calculateFontSize);
			this.calculateFontSize();
			this.handleResize();
		},
		methods: {
			calculateFontSize() {
				const html = document.documentElement;
				const oWidth = html.clientWidth;
				let baseSize = (oWidth / 10800) * 100;
				const minSize = 10.65;
				html.style.fontSize = Math.max(baseSize, minSize) + "px";
			},
			handleResize() {
				const width = window.innerWidth;
				let minw = width <= 1030;
				sessionStorage.setItem('minw', minw);
			}
		},
		beforeDestroy() {
			window.removeEventListener('resize', this.calculateFontSize);
			sessionStorage.removeItem("minw");
		}
	};
</script>

<style>
	body {
		padding: 0 !important;
		margin: 0 !important;
		width: 100vw;
		height: 100vh;
		overflow-x: hidden;
	}

	#app {
		width: 100%;
		height: 100%;
	}

	.fade-enter-active,
	.fade-leave-active {
		transition: opacity 0.5s ease;
	}

	.fade-enter,
	.fade-leave-to {
		opacity: 0;
	}
</style>