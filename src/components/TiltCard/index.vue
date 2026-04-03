<template>
	<div class="tilt-card" :style="{
      width: width,
      height: height
    }" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave" @mousemove="handleMouseMove">
		<div v-show="isHovered" class="mouse-glow" :style="{
        width: glowSize,
        height: glowSize,
        transform: `translate(${glowX}px, ${glowY}px)`,
        background: `radial-gradient(circle at center, ${glowColor}, transparent 70%)`
      }"></div>

		<div class="card-content" style="
      width: 100%;
      height: 100%
    ">
			<slot></slot>
		</div>
	</div>
</template>

<script>
	export default {
		name: 'TiltCard',
		props: {
			width: {
				type: String,
				default: '300px'
			},
			height: {
				type: String,
				default: '200px'
			},
			maxTilt: {
				type: Number,
				default: 1
			},
			glowSize: {
				type: String,
				default: '300px'
			}, // 支持 '300px', '20rem', '50vw' 等
			glowColor: {
				type: String,
				default: 'rgba(173, 216, 230, 0.6)'
			}
		},
		data() {
			return {
				isHovered: false,
				glowX: 0,
				glowY: 0
			};
		},
		methods: {
			/**
			 * 将任意 CSS 长度字符串（如 '50vw', '20rem', '300px'）转换为精确的像素数值
			 * @param {string} value - CSS 长度字符串
			 * @returns {number} - 对应的像素值（四舍五入）
			 */
			parseToPx(value) {
				if (typeof value !== 'string') {
					return typeof value === 'number' ? value : 0;
				}

				const num = parseFloat(value);
				if (isNaN(num)) return 0;

				// 如果是纯数字或以 px 结尾，直接返回
				if (value.endsWith('px') || !/[a-zA-Z]/.test(value)) {
					return num;
				}

				// 使用临时元素计算真实像素（支持 vw/vh/rem/em/% 等）
				const tempEl = document.createElement('div');
				tempEl.style.position = 'absolute';
				tempEl.style.visibility = 'hidden';
				tempEl.style.width = value; // 设置为传入的值
				tempEl.style.height = '0';
				document.body.appendChild(tempEl);

				const pxValue = tempEl.offsetWidth;
				document.body.removeChild(tempEl);

				return pxValue;
			},

			handleMouseEnter() {
				this.isHovered = true;
			},

			handleMouseLeave() {
				this.isHovered = false;
				this.glowX = 0;
				this.glowY = 0;
				this.$el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
				this.$el.style.transition = 'transform 0.3s ease-out';
			},

			handleMouseMove(e) {
				if (!this.isHovered) return;

				const rect = this.$el.getBoundingClientRect();
				const mouseX = e.clientX - rect.left;
				const mouseY = e.clientY - rect.top;

				// ✅ 动态解析 glowSize 为像素，并计算中心偏移
				const glowSizePx = this.parseToPx(this.glowSize);
				const halfGlow = glowSizePx / 2;

				this.glowX = mouseX - halfGlow;
				this.glowY = mouseY - halfGlow;

				// 倾斜逻辑
				const centerX = mouseX / rect.width - 0.5;
				const centerY = mouseY / rect.height - 0.5;
				const rotateY = -centerX * 2 * this.maxTilt;
				const rotateX = centerY * 2 * this.maxTilt;

				this.$el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
				this.$el.style.transition = 'transform 0s';
			}
		}
	};
</script>

<style scoped>
	.tilt-card {
		position: relative;
		background: white;
		border-radius: 12px;
		box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
		display: flex;
		/* 		justify-content: center;
		align-items: center; */
		transform-style: preserve-3d;
		overflow: hidden;

	}

	.mouse-glow {
		position: absolute;
		top: 0;
		left: 0;
		pointer-events: none;
		z-index: -1;
	}

	.card-content {}
</style>