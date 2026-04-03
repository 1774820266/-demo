<template>
	<div style="display: flex;flex-direction: column;">
		<span style="padding-bottom: 1rem;font-size: 1rem;font-weight: bold;">所在地区</span>
		<el-cascader class="custom-input" v-model="selectedArea" :options="options" :props="cascaderProps"
			placeholder="请选择省市区" style="width: 24rem" clearable @change="handleChange"></el-cascader>
	</div>
</template>

<script>
	import {
		regionData
	} from 'element-china-area-data';

	export default {
		name: 'CityCascader',
		data() {
			return {
				selectedArea: [],
				options: regionData,
				cascaderProps: {
					checkStrictly: false,
				}
			};
		},
		computed: {
			getSelectedLabels() {
				const labels = [];
				let current = this.options;
				for (let i = 0; i < this.selectedArea.length; i++) {
					const item = current.find(opt => opt.value === this.selectedArea[i]);
					if (item) {
						labels.push(item.label);
						current = item.children || [];
					}
				}
				return labels;
			}
		},
		methods: {
			handleChange(value) {
				if (value.length === 0) {
					console.log('用户清除了选择');
					// 执行清除相关逻辑
				}
				console.log('选中的 code 路径:', value);
				console.log('选中的名称路径:', this.getSelectedLabels);
			}
		}
	};
</script>
<style scoped>
	::v-deep .custom-input .el-input__inner {
		border: none !important;
		box-shadow: none !important;
		outline: none !important;
	}
</style>