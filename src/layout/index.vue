<template>
	<div class="">
		<MyHeader></MyHeader>
		<router-view />
	</div>
</template>

<script>
	import MyHeader from "./components/Header.vue";

	export default {
		data() {
			return {

			}
		},

		methods: {

		},
		components: {
			MyHeader,
		},
		watch: {
			'$route': function(to, from) {

			}
		},
		mounted() {},
		beforeDestroy() {

		},
	};
</script>

<style scoped>
	html,
	body {
		height: 100%;
		margin: 0;
		padding: 0;
		/* height: ; */
	}
</style>