<template>
	<div class="pages">
		<div>
			<div class="home-title">
				<div class="item_flex-column home-title-left">
					<div class="font-flex-column">
						<span class="title-font-1">{{litlelist.titlefont1}}</span>
						<span class="title-font-2">{{litlelist.titlefont2}}</span>

						<div class="card title-font-3">
							<div class="front">{{litlelist.front}}</div>
							<div class="back">{{litlelist.front2}}</div>
						</div>
					</div>

				</div>
				<div class="home-title-rigth">

				</div>
			</div>
			<div class="title-shadow">
				<div v-for="(item,index) in shadowlist" :key="index" style="display: flex;">
					<div class="font-flex-column shadow-content">
						<span class="shadow-content-font1">{{item.title}}</span>
						<span class="shadow-content-font2">{{item.content}}</span>
					</div>
					<div v-if="index < shadowlist.length - 1" class="divider"></div>
				</div>

			</div>
		</div>


	</div>

</template>

<script>
	export default {
		data() {
			return {
				litlelist: {
					titlefont1: '科技赋能未来',
					titlefont2: '智慧点亮生活',
					front: '创新科技与人文关怀的完美融合',
					front2: '让智能服务触手可及'
				},
				shadowlist: [{
					title: "IT技术服务运营",
					content: "周期保障，助力业务高效稳定运转。"
				}, {
					title: "云产品技术解决方案",
					content: "技术支撑，驱动数字化转型高效落地。"
				}, {
					title: "软硬件研发",
					content: "打造功能适配、性能稳定的一体化产品。"
				}, {
					title: "IOT/AIOT互联网",
					content: "万物协同的智能生态，领域的智能化升级。"
				}, ],
			}
		}
	}
</script>

<style scoped>
	.pages {
		height: 100%;
		background-color: #F8F8F8;
	}

	.home-title {
		display: flex;
		align-items: center;
		/* 垂直居中 */
		height: 64vh;
		background-color: #0a9dff;
	}

	.home-title-left {
		width: 50%;
		height: 100%;
		/* background-color: rgba(102, 85, 255, 0.2); */
		/* 半透明紫色，方便看范围 */
	}

	.item_flex-column {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		height: 100%;

	}

	.font-flex-column {
		display: flex;
		flex-direction: column;
	}

	.title-font-1 {
		font-size: 5rem;
		font-weight: bold;
		color: #fff;
	}

	.title-font-2 {
		font-size: 5rem;
		font-weight: bold;
		color: #ffff00;
		margin-top: 1rem;
	}

	.title-font-3 {
		font-size: 2rem;
		font-weight: bold;
		color: #fff;
		margin-top: 1rem;
	}

	.title-shadow {
		position: absolute;
		top: 52vh;
		bottom: 0;
		left: 0;
		right: 0;
		height: 12vh;
		background-color: rgba(0, 0, 0, 0.2);
		display: flex;
		align-items: center;
		justify-content: center;
		color: #fff;
	}

	.shadow-content {
		align-items: center;
	}

	.shadow-content-font1 {
		font-size: 1rem;
		margin-bottom: 0.4rem;
	}

	.shadow-content-font2 {
		font-size: 0.8rem;
	}

	.divider {
		border: 1px solid #fff;
		/* 设置分隔线的颜色和粗细 */
		margin: 2px 2rem;
	}
</style>