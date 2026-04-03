<template>
	<div class="card-container">
		<!-- 外层容器：允许横向滚动 -->
		<div class="scroll-wrapper">

			<transition-group name="card" tag="div" class="cards-wrapper">
				<div v-for="(card, index) in items" :key="index" class="card" :class="{ expanded: activeIndex === index }"
					@mouseenter="handleMouseEnter(index)">
					<div class="card-bg" :style="{ backgroundImage: `url(${card.bgImage || ''})` }"></div>


					<div class="card-content">
						<div class="icon-visible1" :class="{visible:activeIndex === index}">
							<span class="icon">{{ card.icon }}</span>
							<h3 class="card-title">{{ card.title }}</h3>
						</div>
						<div class="icon-visible2" :class="{visible2:activeIndex === index}">
							<span class="icon">{{ card.icon }}</span>
							<h3 class="card-title">{{ card.title }}</h3>
						</div>
						<span :class="{visible2:activeIndex === index}" class="card-description icon-visible2">
							{{ card.description }}
						</span>
					</div>
				</div>
			</transition-group>
		</div>
	</div>
</template>

<script>
	export default {
		name: 'ExpandableCardGroup',
		props: {
			items: {
				type: Array,
				required: true,
				default: () => []
			}
		},
		data() {
			return {
				activeIndex: 0
			};
		},
		methods: {
			handleMouseEnter(index) {
				this.activeIndex = index;
			},
		}
	};
</script>

<style scoped>
	/* 外层：允许横向滚动 */
	.card-container {
		width: 100%;
		padding: 20px 0;
		display: flex;
		justify-content: center;
	}

	.scroll-wrapper {
		overflow-x: auto;
		padding: 0 20px;
		-webkit-overflow-scrolling: touch;
	}

	/* 关键：让卡片横向排列 */
	.cards-wrapper {
		display: flex;
		gap: 16px;
		min-width: fit-content;
		/* 防止被压缩 */
		padding: 0;
	}

	/* 卡片基础样式 */
	.card {
		width: 300px;
		min-width: 300px;
		height: 380px;
		border-radius: 20px;
		position: relative;
		overflow: hidden;
		background: #000;
		box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
		flex-shrink: 0;
		transition: all 0.2s
	}

	.card.expanded {
		width: 500px;
		min-width: 500px;
		box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3);
		z-index: 10;
		/* transition: width 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94); */
	}

	.card-bg {
		width: 100%;
		height: 100%;
		background-size: cover;
		background-position: center;
		filter: brightness(0.75);
	}

	.card-content {
		position: absolute;
		bottom: 24px;
		left: 24px;
		right: 24px;
		color: white;
		transition: all 0.6s ease, transform 0.6s ease;
	}

	.card-title {
		font-size: 18px;
		font-weight: 600;
		margin: 0 0 8px;
	}

	.card-description {
		font-size: 14px;
		line-height: 1.5;
		margin: 0;
		opacity: 0;
	}

	.card.expanded .card-description {
		opacity: 1;
		transform: translateY(0);

	}

	.icon-visible1 {
		opacity: 1;
		transform: translateY(3rem);
		transition: all 0.4s ease, transform 0.6s ease;
	}

	.visible {
		opacity: 0;
		transform: translateY(100rem);

	}

	.icon-visible2 {
		display: flex;
		gap: 0.5rem;
		transform: translateX(-1000px);
		transition: all 0.6s ease, transform 0.6s ease;
	}

	.visible2 {
		transform: translateX(0);
	}
</style>