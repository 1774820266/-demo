<template>
	<div class="carousel-container">
		<!-- 主图轮播 -->
		<div style="display: flex;justify-content: center;">
			<div class="main-slider" @mouseenter="stopAutoPlay" @mouseleave="startAutoPlay">
				<button class="arrow left" @click="prev">&lt;</button>
				<div class="slides" :style="{ transform: `translateX(${-(currentIndex * 100)}%)` }">
					<div v-for="(slide, index) in slides" :key="index" class="slide">
						<img :src="slide.src" alt="product" />
					</div>
				</div>
				<button class="arrow right" @click="next">&gt;</button>
			</div>
		</div>


		<!-- 缩略图导航栏 -->
		<div class="thumbnails-container">
			<div class="thumbnails" ref="thumbnailsRef" @wheel.prevent="handleThumbnailWheel">
				<div v-for="(slide, index) in slides" :key="index" class="thumbnail" :class="{ active: currentIndex === index }"
					@click="goTo(index)">
					<img :src="slide.thumbnail" alt="thumb" />
					<span>{{ slide.title }}</span>
				</div>
			</div>
		</div>
	</div>


</template>

<script>
	export default {
		name: 'ProductCarousel',
		props: {
			slides: {
				type: Array,
				required: true
			}
		},
		data() {
			return {
				currentIndex: 0,
				intervalId: null
			};
		},
		methods: {
			startAutoPlay() {
				this.intervalId = setInterval(() => {
					this.next();
				}, 3000);
			},
			stopAutoPlay() {
				clearInterval(this.intervalId);
				this.intervalId = null;
			},
			next() {
				this.currentIndex = (this.currentIndex + 1) % this.slides.length;
				this.scrollToActiveThumbnail();
			},
			prev() {
				this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
				this.scrollToActiveThumbnail();
			},
			goTo(index) {
				this.currentIndex = index;
				this.scrollToActiveThumbnail();
			},
			scrollToActiveThumbnail() {
				this.$nextTick(() => {
					const container = this.$refs.thumbnailsRef;
					if (!container) return;

					const activeThumb = container.querySelector('.thumbnail.active');
					if (!activeThumb) return;

					// 获取容器和目标元素的尺寸
					const containerWidth = container.clientWidth;
					const thumbRect = activeThumb.getBoundingClientRect();
					const containerRect = container.getBoundingClientRect();

					// 计算 activeThumb 相对于 container 的 left 偏移
					const thumbLeftInContainer = thumbRect.left - containerRect.left;
					const thumbWidth = activeThumb.offsetWidth;

					// 目标：让 activeThumb 居中 → 滚动位置 = thumbLeftInContainer + thumbWidth/2 - containerWidth/2
					const targetScrollLeft = thumbLeftInContainer + thumbWidth / 2 - containerWidth / 2;

					// 平滑滚动到目标位置
					container.scrollTo({
						left: targetScrollLeft,
						behavior: 'smooth'
					});
				});
			},
			handleThumbnailWheel(event) {
				const container = this.$refs.thumbnailsRef;
				if (container) {
					container.scrollLeft += event.deltaY; // 滚轮控制横向滚动
				}
			}
		},
		mounted() {
			this.startAutoPlay();
		},
		beforeDestroy() {
			this.stopAutoPlay();
		}
	};
</script>

<style scoped>
	.carousel-container {
		height: 100%;
		width: 100%;
		/* max-width: 1200px; */
		margin: 0 auto;
		/* padding: 2rem; */
		background-color: transparent;
		/* background-color: #0a9dff; */
	}

	.main-slider {
		position: relative;
		width: 64vw;
		height: 64vh;
		overflow: hidden;
		border-radius: 16px;
		/* box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1); */
	}

	.slides {
		display: flex;
		width: 100%;
		height: 100%;
		transition: transform 0.5s ease-in-out;
	}

	.slide {
		min-width: 100%;
		height: 100%;
	}

	.slide img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 16px;
	}

	.arrow {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		background-color: transparent;
		color: rgba(0, 0, 0, 1);
		border: none;
		padding: 12px;
		font-size: 3rem;
		cursor: pointer;
		z-index: 10;
		/* border-radius: 50%; */
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.6s ease-out
	}

	.left {
		left: 20px;
	}

	.left:hover {
		transform: translateY(-50%) translateX(-1rem);
	}

	.right {
		right: 20px;
	}

	.right:hover {
		transform: translateY(-50%) translateX(1rem);
	}

	.thumbnails-container {
		margin-top: 2rem;
		display: flex;
		justify-content: center;
		/* background-color: #0a9dff; */
	}

	.thumbnails {
		display: flex;
		gap: 2rem;
		overflow-x: auto;
		overflow-y: hidden;
		/* 明确隐藏垂直滚动 */
		scroll-behavior: smooth;
		padding: 1rem 0;
		margin: 0 1rem;
		-ms-overflow-style: none;
		/* IE/Edge */
		scrollbar-width: none;
		/* Firefox */
	}

	/* Chrome, Safari, Opera */
	.thumbnails::-webkit-scrollbar {
		display: none;
	}

	.thumbnail {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		cursor: pointer;
		transition: all 0.3s ease;
		padding: 1rem;
		border: 1px solid transparent;
		border-radius: 8px;
		min-width: 10rem;
		margin: 0 1rem;
	}

	.thumbnail:hover {
		transform: scale(1.05);
		border-color: #0a9dff;
	}

	.thumbnail.active {
		border-color: #0a9dff;
		transform: scale(1.1);
	}

	.thumbnail img {
		width: 80px;
		height: 80px;
		object-fit: contain;
		margin-bottom: 0.5rem;
	}

	.thumbnail span {
		font-size: 0.9rem;
		color: #333;
	}
</style>