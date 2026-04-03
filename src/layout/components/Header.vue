<template>
	<div class="item_flex-column">
		<div ref="myHeader" class="MyHeader" :class="{ 'header-hidden': isHeaderHidden, 'header-visible': !isHeaderHidden }"
			:style="{ backgroundColor: isNavAreaHovered ? '#fff' : 'transparent' }" @mouseenter="onNavAreaEnter"
			@mouseleave="onNavAreaLeave">
			<div class="MyHeader_item item_flex">
				<div>
					<span :class="{ 'logo-hover': isNavAreaHovered,
  'logo-others': !isNavAreaHovered}">朗畅</span>
					<span :class="{ 'logo2-hover': isNavAreaHovered,
  'logo2-others': !isNavAreaHovered}">科技</span>
				</div>
				<div class="item_flex">
					<div v-for="(item, index) in routerlist" :key="index" class="item_flex-column"
						@mouseenter="handleItemMouseEnter(index, item)" @mouseleave="handleItemMouseLeave">
						<span class="router_list" :class="{
                'router-hover': isNavAreaHovered && hoverIndex === index,
                'router-others': isNavAreaHovered && hoverIndex !== index
              }" @click="GoRouter(item.src)">
							{{ item.name }}
						</span>
					</div>
					<div>咨询跳转</div>
				</div>
			</div>
		</div>

		<!-- 下拉面板 -->
		<transition name="dropdown-fade">
			<div v-show="showDropdown" class="dropdown-panel" data-nav-area @mouseenter="onNavAreaEnter"
				@mouseleave="onNavAreaLeave">
				<div class="dropdown-content">
					<div class="dropdown-col">
						<div class="dropdown-col-item" v-for="(item,index) in routerlist[1].components.left">

							<div class="dropdown-font" style="font-weight: bold;">{{item.title}} <i
									class="el-icon-top-right dropdown-icon"></i></div>
							<div style="font-size: 0.8rem;color: #656565;">{{item.content}}</div>
						</div>
					</div>
					<div style="width: 100%;background-color:#F9F8F5;padding: 3rem;">
						<div style="display: grid;grid-template-columns: repeat(2,1fr);row-gap: 2rem;column-gap: 2rem;width: 80%;">
							<div class="dropdown-col-item2" v-for="(item,index) in routerlist[1].components.right">
								<div class="dropdown-font" style="font-size: 0.9rem;">{{item.title}} <i
										class="el-icon-top-right dropdown-icon"></i>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</transition>
	</div>
</template>

<script>
	export default {
		data() {
			return {
				routerlist: [{
						name: '首页',
						src: '/home'
					},
					{
						name: '产品服务',
						components: {
							left: [{
									title: '数字化定制服务',
									content: '我们不是在卖一个工具，而是为了给您提供更好的服务'
								},
								{
									title: '智能化定制服务',
									content: '智能搭建·全程可视·建用管一体化'
								},
								{
									title: '硬件定制研发',
									content: '智能硬件/定制设计等一站式开发'
								},
								{
									title: '4G/5G物联网卡云平台',
									content: '计算、存储、网络、数据库等资源服务'
								}
							],
							right: [{
									title: '集成数控机房',
									url: ''
								},
								{
									title: '多功能集成控制板',
									url: ''
								},
								{
									title: '4G/5G路由器',
									url: ''
								},
								{
									title: '无线通讯模块',
									url: ''
								},
								{
									title: '智慧公寓解决方案',
									url: ''
								},
								{
									title: '访客预约解决方案',
									url: ''
								}
							]
						}
					},
					{
						name: '服务案例',
						src: '/PublicPages'
					},
					{
						name: '合作加盟',
						src: '/PublicPages'
					},
					{
						name: '关于我们',
						src: '/PublicPages'
					}
				],
				hoverIndex: null,
				isNavAreaHovered: false, // 控制整个导航区域（header + dropdown）是否激活
				showDropdown: false,
				closeTimer: null,
				isHeaderHidden: false, // 控制 header 是否隐藏
				lastScrollTop: 0, // 上一次滚动位置
				ticking: false,
				isAtTop: true, //导航栏是否在顶部
			};
		},
		computed: {
			currentServiceComponents() {
				const serviceItem = this.routerlist.find(item => item.name === '产品服务');
				return (serviceItem && serviceItem.components) ?
					serviceItem.components : {
						left: [],
						right: []
					};
			}
		},
		methods: {

			GoRouter(src) {
				console.log(src);
				this.$router.push(src);
			},
			// 进入导航区域（header 或 dropdown）
			onNavAreaEnter() {
				this.isNavAreaHovered = true;
				clearTimeout(this.closeTimer);
			},

			// 离开导航区域
			onNavAreaLeave(event) {
				const {
					relatedTarget
				} = event;
				// 检查鼠标是否移到了另一个 nav 区域内
				if (relatedTarget && relatedTarget.closest('[data-nav-area]')) {
					// 仍在导航区域内（比如从 header 移到 dropdown，或反之），不关闭
					return;
				}

				// 真正离开了整个区域
				this.scheduleClose();
			},

			scheduleClose() {
				clearTimeout(this.closeTimer);
				this.closeTimer = setTimeout(() => {
					// 下拉面板总是要关闭的
					this.showDropdown = false;
					this.hoverIndex = null;

					// 只有在顶部时，才完全取消激活态
					if (this.isAtTop) {
						this.isNavAreaHovered = false;
					}
					// 如果在顶部，保留 isNavAreaHovered = true（Header 保持激活样式）
				}, 150);
			},

			// item hover 逻辑保持不变，但确保激活区域
			handleItemMouseEnter(index, item) {
				this.hoverIndex = index;
				// console.log(this.hoverIndex);
				if (item.components) {
					this.showDropdown = true;
					this.isNavAreaHovered = true; // 确保激活
				} else {

					this.showDropdown = false;
				}

			},
			handleItemMouseLeave() {
				// console.log(this.showDropdown);
				if (this.showDropdown == false) {
					this.hoverIndex = null;
				}

			},
			// 滚动处理函数（节流）
			handleScroll() {
				if (!this.ticking) {
					requestAnimationFrame(() => {
						this.updateHeaderVisibility();
						this.ticking = false;
					});
					this.ticking = true;
				}
			},

			updateHeaderVisibility() {
				const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
				const isScrollingDown = scrollTop > this.lastScrollTop;
				const isAtTop = scrollTop === 0;
				this.isAtTop = isAtTop;
				// 如果在顶部，强制显示
				if (isAtTop) {
					this.closeTimer = setTimeout(() => {
						// 下拉面板总是要关闭的
						this.showDropdown = false;
						this.hoverIndex = null;
						// 只有在顶部时，才完全取消激活态
						if (this.isAtTop) {
							this.isNavAreaHovered = false;
						}
						// 如果在顶部，保留 isNavAreaHovered = true（Header 保持激活样式）
					}, 150);
					// 显示
					this.isHeaderHidden = false;
				} else {
					// console.log('isScrollingDown', isScrollingDown);
					// 否则根据滚动方向决定
					if (isScrollingDown) {
						this.showDropdown = false;
						this.isHeaderHidden = true;
					} else {
						this.isHeaderHidden = false;

						this.isNavAreaHovered = true;
					}

				}

				this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // 防止负值（iOS 弹性滚动）
			},
			updateShouldHideButton() {
				const width = window.innerWidth;
				const ua = navigator.userAgent || navigator.platform;
				const isSmallScreen = width <= 1030;
				const isIpad = /iPad/.test(ua);
				const isAndroidTablet = /Android.*\bTablet\b/i.test(ua) || /XiaoMi/.test(ua) || /M\d{7,}/.test(ua);
				this.shouldHideButton = isSmallScreen || isIpad || isAndroidTablet;
			}
		},
		mounted() {
			this.updateShouldHideButton();
			window.addEventListener('resize', this.updateShouldHideButton);
			window.addEventListener('scroll', this.handleScroll, {
				passive: true
			}); // passive 提升性能
		},
		beforeDestroy() {
			window.removeEventListener('resize', this.updateShouldHideButton);
			window.removeEventListener('scroll', this.handleScroll);
			clearTimeout(this.closeTimer);
		}
	};
</script>
<style scoped>
	.MyHeader {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 8vh;
		background-color: transparent;
		transition:
			transform 0.3s cubic-bezier(0.22, 0.61, 0.36, 1),
			background-color 0.3s ease;
		transform: translateY(0);
		/* 默认显示 */
		z-index: 2000;
	}

	/* 隐藏状态：向上移出视图 */
	.MyHeader.header-hidden {
		transform: translateY(-100%);
		pointer-events: none;
	}

	/* 显示状态（可省略，因为默认就是 translateY(0)）*/
	.MyHeader.header-visible {
		transform: translateY(0);
		pointer-events: auto;
	}

	.item_flex {
		display: flex;
		align-items: center;
	}

	.item_flex-column {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.MyHeader_item {
		display: flex;
		justify-content: space-between;
		margin: 0 20vw;
		height: 100%;
	}

	.logo-hover {
		color: #000000;
		font-weight: bold;
		transition: all 0.3s ease;
		font-size: 1.6rem;
	}

	.logo-others {
		color: #fff !important;
		font-weight: bold;
		transition: all 0.3s ease;
	}

	.logo2-hover {
		color: #fff;
		font-weight: bold;
		padding: 0.1rem;
		border-radius: 0 10px 0px 0px;
		background-color: #6655FF;
		transition: all 0.3s ease;
	}

	.logo2-others {
		color: #6655FF;
		font-weight: bold;
		padding: 0.1rem;
		border-radius: 0 10px 0px 0px;
		background-color: #fff;
		transition: all 0.3s ease;
	}

	.router_list {
		position: relative;
		display: inline-block;
		color: #ffffff;
		font-size: 16px;
		cursor: pointer;
		transition: color 0.3s ease;
		margin: 0 1rem;
	}

	.router-hover {
		color: #1d73ff !important;
	}

	.router-others {
		color: #000000 !important;
	}

	/* 下划线动画 */
	.router_list::after {
		content: '';
		position: absolute;
		bottom: -1rem;
		left: 50%;
		width: 0;
		height: 2px;
		background-color: currentColor;
		transform: translateX(-50%);
		transition: width 0.4s cubic-bezier(0.22, 0.61, 0.36, 1);
	}

	/* 关键：只有当 .MyHeader 被激活（isNavAreaHovered=true）且当前项 hover 时才显示下划线 */
	.MyHeader .router_list:hover::after {
		width: 100%;
	}

	.dropdown-panel {
		position: fixed;
		top: 8vh;
		left: 50%;
		transform: translateX(-50%);
		width: 64vw;
		background: #fff;
		box-shadow: 0 14px 12px rgba(0, 0, 0, 0.1);
		/* 仅底部柔和阴影 */
		z-index: 1000;
		/* padding: 2rem 20vw; */
	}

	.dropdown-content {
		width: 100%;
		display: flex;
		/* justify-content: center; */
	}

	.dropdown-col {
		width: 100%;
		display: flex;
		flex-direction: column;
		padding-top: 1rem;
	}

	.dropdown-col-item {
		margin: 1.5rem 3rem;
	}

	.dropdown-col-item2 {}

	.dropdown-font {
		transition: all 0.3s ease;
	}

	.dropdown-font:hover {
		/* font-weight: bold; */
		color: #1d73ff;
	}

	.dropdown-icon {
		transition: all 0.3s ease;
	}

	.dropdown-font:hover .dropdown-icon {

		transform: translateX(0.2rem) translateY(-0.4rem);
	}

	.dropdown-fade-enter-active,
	.dropdown-fade-leave-active {
		transition: max-height 0.35s ease, opacity 0.3s ease;
		overflow: hidden;
	}

	.dropdown-fade-enter,
	.dropdown-fade-leave-to {
		max-height: 0;
		opacity: 0;
	}

	.dropdown-fade-enter-to,
	.dropdown-fade-leave {
		max-height: 600px;
		/* 根据你的内容调整 */
		opacity: 1;
	}
</style>