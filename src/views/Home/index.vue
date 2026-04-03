<template>
  <div class="home">
    <div class="home-title">
      <div class="item_flex-column home-title-left">
        <div class="font-flex-column">
          <span class="title-font-1">数智化</span>
          <span class="title-font-2">技术运营服务商</span>

          <div class="card title-font-3">
            <div class="front">快速实现业务智能化升级</div>
            <div class="back">让交互更全面、理解更清晰</div>
          </div>
        </div>
      </div>
      <div class="home-title-rigth"></div>
    </div>
    <div class="title-shadow">
      <div
        v-for="(item, index) in shadowlist"
        :key="index"
        style="display: flex;"
      >
        <div class="font-flex-column shadow-content">
          <span class="shadow-content-font1">{{
            item.title
          }}</span>
          <span class="shadow-content-font2">{{
            item.content
          }}</span>
        </div>
        <div
          v-if="index < shadowlist.length - 1"
          class="divider"
        ></div>
      </div>
    </div>
    <!-- 创意到产品落地，如此简单 -->
    <div
      class="TiltCard-1 fade-up-element"
      v-inview="{ callback: onHalfVisible, threshold: 0.5 }"
      data-name="isVisible"
      :class="{ 'animate-in': isVisible }"
    >
      <!-- 居中的 wrapper -->
      <div class="card-wrapper">
        <h1>创意到产品落地，如此简单</h1>
        <TiltCard
          width="80vw"
          height="22rem"
          glow-size="80vw"
          :maxTilt="0.8"
          glow-color="rgba(100, 200, 255, 0.3)"
        >
          <div
            class="font-flex-column"
            style="margin: 3rem;"
          >
            <h3>全球用户</h3>
            <div>
              <span
                style="font-size: 4rem;font-weight: bold;"
                >8,900800+</span
              >
              <div style="display: flex;">
                <div
                  class="font-flex-column"
                  style="margin-right: 10rem;"
                  v-for="item in 3"
                  :key="item"
                >
                  <h1>{{ 50 + item }}+</h1>
                  <span>产品品类</span>
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
    <!-- 解决产品创意的四大难题 -->
    <div
      class="TiltCard-1 fade-up-element"
      v-inview="{ callback: onHalfVisible, threshold: 0.5 }"
      data-name="isVisible2"
      :class="{ 'animate-in': isVisible2 }"
      style="margin-top:4rem;"
    >
      <div class="card-wrapper">
        <h1>解决产品创意的四大难题</h1>
        <div class="flex-space-between-width">
          <TiltCard
            width="18vw"
            height="10rem"
            glow-size="40vw"
            :maxTilt="5"
            glow-color="rgba(100, 200, 255, 0.3)"
            v-for="(item, index) in Card2list"
            :key="index"
          >
            <div
              class="font-flex-column"
              style="width: 100%;align-items: center;justify-content: center;height: 100%;margin:0 0rem;"
            >
              <div
                style="width: 80%;font-size: 1.4rem;margin: 1rem 0;"
              >
                {{ item.icon }}
                {{ item.name }}
              </div>
              <div
                style="width: 80%;font-size: 0.9rem;color: #747371;"
              >
                {{ item.content }}
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
    <!-- 智能研发产品的四大优势 -->
    <div
      class="TiltCard-1 fade-up-element"
      v-inview="{ callback: onHalfVisible, threshold: 0.5 }"
      data-name="isVisible3"
      :class="{ 'animate-in': isVisible3 }"
      style="margin-top:4rem;"
    >
      <div class="card-wrapper">
        <h1>智能研发产品的四大优势</h1>
        <div
          style="width: 100%;display: flex;flex-direction: column;"
        >
          <div class="flex-space-between-width">
            <div
              style="display: flex;justify-content: space-between;flex-direction: column;"
            >
              <div>
                <TiltCard
                  width="48vw"
                  height="13rem"
                  glow-size="50vw"
                  :maxTilt="0.8"
                  glow-color="rgba(100, 200, 255, 0.3)"
                >
                  <div
                    class="font-flex-column width-align-items-height-margin"
                  >
                    <div
                      class="width-80"
                      style="font-size: 1.4rem;margin: 1rem 0;"
                    >
                      {{ Card3list[0].name }}
                    </div>
                    <div
                      class="width-80"
                      style="font-size: 0.9rem;color: #747371;"
                    >
                      {{ Card3list[0].content }}
                    </div>
                  </div>
                </TiltCard>
              </div>
              <div>
                <TiltCard
                  width="48vw"
                  height="13rem"
                  glow-size="50vw"
                  :maxTilt="0.8"
                  glow-color="rgba(100, 200, 255, 0.3)"
                >
                  <div
                    class="font-flex-column width-align-items-height-margin"
                  >
                    <div
                      class="width-80"
                      style="font-size: 1.4rem;margin: 1rem 0;"
                    >
                      {{ Card3list[2].name }}
                    </div>
                    <div
                      class="width-80"
                      style="font-size: 0.9rem;color: #747371;"
                    >
                      {{ Card3list[2].content }}
                    </div>
                  </div>
                </TiltCard>
              </div>
            </div>
            <div>
              <TiltCard
                width="30vw"
                height="28rem"
                glow-size="50vw"
                :maxTilt="0.8"
                glow-color="rgba(100, 200, 255, 0.5)"
              >
                <div
                  class="font-flex-column width-align-items-height-margin"
                >
                  <div
                    class="width-80"
                    style="font-size: 1.4rem;margin: 1rem 0;"
                  >
                    {{ Card3list[1].name }}
                  </div>
                  <div
                    class="width-80"
                    style="font-size: 0.9rem;color: #747371;"
                  >
                    {{ Card3list[1].content }}
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
          <div style="margin:2rem 0 ;">
            <TiltCard
              width="100%"
              height="13rem"
              glow-size="50vw"
              :maxTilt="0.8"
              glow-color="rgba(100, 200, 255, 0.5)"
            >
              <div style="width:48vw">
                <div
                  class="font-flex-column width-align-items-height-margin"
                >
                  <div
                    class="width-80"
                    style="font-size: 1.4rem;margin: 1rem 0;"
                  >
                    {{ Card3list[3].name }}
                  </div>
                  <div
                    class="width-80"
                    style="font-size: 0.9rem;color: #747371;"
                  >
                    {{ Card3list[3].content }}
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </div>
    <!-- 安全、可靠、合规的物联网平台 -->
    <div
      class="TiltCard-1 fade-up-element"
      v-inview="{ callback: onHalfVisible, threshold: 0.5 }"
      data-name="isVisible4"
      :class="{ 'animate-in': isVisible4 }"
      style="margin-top:2rem;"
    >
      <div class="card-wrapper">
        <h1>安全、可靠、合规的物联网平台</h1>
        <div style="width: 100%;">
          <TiltCard
            width="100%"
            height="20rem"
            glow-size="40vw"
            :maxTilt="0.8"
            glow-color="rgba(100, 200, 255, 0.3)"
          >
            <div class="card-inner-layout">
              <!-- 左侧：文本内容 -->
              <div class="card-text-content">
                <div class="card-title">
                  服务的基础，明确做事的 “合规性” 和
                  “专业性”
                </div>
                <div class="card-desc">
                  遵循符合国内外信息安全标准和行业要求的技术框架及产品设计，为您的产品提供高质量的保驾护航，成为可信的伙伴。
                </div>
                <div class="card-icon-placeholder">
                  icon
                </div>
              </div>

              <!-- 右侧：图像/可视化区域 -->
              <div class="card-image-area">
                tp111111
                <!-- 替换为实际内容，如图片、图表等 -->
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
    <!-- 热门智能化产品方案 -->
    <div
      class="TiltCard-1 fade-up-element"
      v-inview="{ callback: onHalfVisible, threshold: 0.5 }"
      data-name="isVisible5"
      :class="{ 'animate-in': isVisible5 }"
      style="margin-top:4rem;"
    >
      <div class="card-wrapper">
        <h1>热门智能化产品方案</h1>
        <div style="width: 100%;">
          <TiltCard
            width="100%"
            height="48rem"
            glow-size="60vw"
            :maxTilt="0.8"
            glow-color="rgba(100, 200, 255, 0.1)"
          >
            <div style="width: 100%;height: 100%;">
              <ProductCarousel :slides="slides" />
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
    <!-- 四大服务保障 -->
    <div
      class="TiltCard-1 fade-up-element"
      v-inview="{ callback: onHalfVisible, threshold: 0.5 }"
      data-name="isVisible6"
      :class="{ 'animate-in': isVisible6 }"
      style="margin-top:4rem;"
    >
      <div class="card-wrapper">
        <h1>四大服务保障</h1>
        <div class="flex-space-between-width">
          <TiltCard
            width="20%"
            height="30rem"
            glow-size="60vw"
            :maxTilt="0.8"
            glow-color="rgba(100, 200, 255, 0.1)"
            v-for="(item, index) in Card4list"
            :key="index"
          >
            <div
              class="font-flex-column"
              style="justify-content: space-between;height: 100%;"
            >
              <div
                class="font-flex-column"
                style="width: 100%;margin: 2rem;"
              >
                <div
                  style="width: 100%;font-size: 1.4rem;margin: 1rem 0;"
                >
                  {{ item.name }}
                </div>
                <div
                  style="width: 76%;font-size: 0.9rem;color: #747371;"
                >
                  <span>
                    {{ item.content }}
                  </span>
                </div>
              </div>
              <div class="item_flex-column">
                icon
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
    <!-- 即刻开启 您的智能化之旅 -->
    <div
      class="TiltCard-1 fade-up-element"
      v-inview="{ callback: onHalfVisible, threshold: 0.5 }"
      data-name="isVisible6"
      :class="{ 'animate-in': isVisible6 }"
      style="margin-top:4rem;"
    >
      <div class="card-wrapper">
        <h1>即刻开启 您的智能化之旅</h1>
        <div class="flex-space-between-width">
          <TiltCard
            width="100%"
            height="36rem"
            glow-size="60vw"
            :maxTilt="0"
            glow-color="rgba(100, 200, 255, 0)"
          >
            <div style="margin: 3rem;">
              <span
                style="font-size: 1.4rem;font-weight: bold;"
                >立即完善信息，为您提供专属服务！</span
              >
              <div style="display: flex;margin: 2rem 1rem;">
                <div class="font-flex-column">
                  <div
                    class="display-column-margin-top"
                    style="margin-top: 0;"
                  >
                    <span class="padding-bottom-bold"
                      >您的姓名</span
                    >
                    <el-input
                      class="custom-input"
                      placeholder="请输入您的姓名"
                      style="width: 24rem"
                    ></el-input>
                  </div>

                  <div class="display-column-margin-top">
                    <span class="padding-bottom-bold"
                      >手机号码</span
                    >
                    <el-input
                      class="custom-input"
                      placeholder="请输入您的手机号"
                      style="width: 24rem"
                    ></el-input>
                  </div>
                  <CityCascader
                    style="margin-top: 2rem;"
                  ></CityCascader>
                </div>
                <div
                  class="font-flex-column"
                  style="margin-left: 12rem;width: 100%;"
                >
                  <div>留言</div>
                  <div style="margin-top: 1rem;">
                    <el-input
                      resize="none"
                      type="textarea"
                      placeholder="如有合作意向请留言"
                      v-model="textarea"
                      class="custom-input"
                    >
                    </el-input>
                  </div>
                </div>
              </div>

              <div class="TiltCard-1" style="">
                <el-button
                  type="primary"
                  style="width: 26rem;height: 3rem;border-radius: 10px;margin-top: 1rem;"
                  >立即提交</el-button
                >
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>

    <div
      style="height: 25rem;background-color: #fff;margin-top: 6rem;"
    >
      <HoverExpandCard
        :items="featureList"
        :auto-close-on-leave="false"
      />
    </div>
    <div style="height: 6rem;background-color: #333;"></div>
  </div>
</template>
<script>
import TiltCard from "@/components/TiltCard/index.vue";
import ProductCarousel from "@/components/ProductCarousel/index.vue";
import CityCascader from "@/components/CityCascader/index.vue";
import HoverExpandCard from "@/components/HoverExpandCard/index.vue";
export default {
  data() {
    return {
      shadowlist: [
        {
          title: "IT技术服务运营",
          content: "周期保障，助力业务高效稳定运转。",
        },
        {
          title: "云产品技术解决方案",
          content: "技术支撑，驱动数字化转型高效落地。",
        },
        {
          title: "软硬件研发",
          content: "打造功能适配、性能稳定的一体化产品。",
        },
        {
          title: "IOT/AIOT互联网",
          content: "万物协同的智能生态，领域的智能化升级。",
        },
      ],
      Card2list: [
        {
          icon: "",
          name: "研发成本高",
          content:
            "硬件端、云端、软件端开发成本高，难度大研发人才稀缺。",
        },
        {
          icon: "",
          name: "生产效率低",
          content:
            "从沟通上游供应商、产品研发设计到量产，沟通周期达数月。",
        },
        {
          icon: "",
          name: "用户体验差",
          content:
            "无法满足用户线上线下操作复杂，无法提供完善的服务。",
        },
        {
          icon: "",
          name: "运营能力弱",
          content:
            "欠缺用户运营、数据运营、产品迭代升级等运营能力。",
        },
      ],
      Card3list: [
        {
          icon: "",
          name: "高效率",
          content:
            "模块化硬件库+预认证联网方案，自动匹配最优芯片架构，功能验证与样机交付一气呵成。",
        },
        {
          icon: "",
          name: "强运营",
          content:
            "提供数据中心、运营中心等线上能力，场地、品牌商可实时了解产品使用反馈，利用数据实现 精细化运营。",
        },
        {
          icon: "",
          name: "零门槛",
          content:
            "产品端、云端、控制端融合一站式开发，从管理、SAAS后台、APP/小程序、数据分析，为AI产品提供的云端支持",
        },
        {
          icon: "",
          name: "全品类",
          content:
            "海量成熟共享设备方案库，超200+模块化功能面板，精准定位、智能调度与远程控制系统深度适配。",
        },
      ],
      Card4list: [
        {
          icon: "",
          name: "品质保障",
          content: "CCC+CQC国家质检认证",
        },
        {
          icon: "",
          name: "系统保障",
          content:
            "实时数据管理分析 故障提醒全链路 加密支付结算",
        },
        {
          icon: "",
          name: "安全保障",
          content:
            "前沿的安全算法和加密算法，保证商户和用户的信息存储安全和数据安全",
        },
        {
          icon: "",
          name: "售后保障",
          content: "7*24小时人工客服快速售后维护响应",
        },
      ],
      slides: [
        {
          src: "/images/android-controller.png",
          thumbnail: "/images/thumb-android.png",
          title: "安卓工控机",
        },
        {
          src: "/images/multi-board.png",
          thumbnail: "/images/thumb-board.png",
          title: "多功能集成工控板",
        },
        {
          src: "/images/router.png",
          thumbnail: "/images/thumb-router.png",
          title: "4G/5G路由器",
        },
        {
          src: "/images/sim-card.png",
          thumbnail: "/images/thumb-sim.png",
          title: "4G/5G物联网卡平台",
        },
        {
          src: "/images/wireless.png",
          thumbnail: "/images/thumb-wifi.png",
          title: "无线通讯",
        },
        {
          src: "/images/shared-cabinet.png",
          thumbnail: "/images/thumb-cabinet.png",
          title: "共享球杆柜",
        },
        {
          src: "/images/shared-robot.png",
          thumbnail: "/images/thumb-robot.png",
          title: "共享无人机",
        },
      ],
      isHovered: false,
      isVisible: false, //滚动出现动画板块1
      isVisible2: false, //滚动出现动画板块2
      isVisible3: false, //滚动出现动画板块3
      isVisible4: false, //滚动出现动画板块4
      isVisible5: false, //滚动出现动画板块5
      isVisible6: false, //滚动出现动画板块6
      maxTilt: 5, // 最大倾斜角度（度）
      glowX: 0, // 光晕中心偏移 X
      glowY: 0, // 光晕中心偏移 Y
      featureList: [
        {
          title: "网络永续",
          description:
            "在光纤无法覆盖或不便部署的区域，提供即插即用的主用或备用网络，确保业务连续性。",
          icon: "🌐",
          bgImage: "/images/network.jpg",
        },
        {
          title: "智能选路",
          description:
            "基于实时链路质量动态选择最优路径，提升网络稳定性和用户体验。",
          icon: "🔄",
          bgImage: "/images/routing.jpg",
        },
        {
          title: "边缘赋能",
          description:
            "将计算能力下沉至网络边缘，降低延迟，提升响应速度。",
          icon: "💡",
          bgImage: "/images/edge.jpg",
        },
        {
          title: "集中管控",
          description:
            "统一管理多节点、多设备，实现可视化监控与运维。",
          icon: "🖥️",
          bgImage: "/images/control.jpg",
        },
      ],
    };
  },
  methods: {
    onHalfVisible(el) {
      const name = el.dataset.name;
      if (name && !this[name]) {
        this[name] = true;
      }
    },
  },
  components: {
    TiltCard,
    ProductCarousel,
    CityCascader,
    HoverExpandCard,
  },
};
</script>
<style scoped>
.home {
  height: 100%;
  background-color: #f8f8f8;
}

.home-title {
  display: flex;
  align-items: center;
  /* 垂直居中 */
  height: 80vh;
  background-color: #0a9dff;
  /* 可选：看清区域 */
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
  width: 100%;
  color: #fff;
  height: 6rem;
  background-color: rgba(0, 0, 0, 0.2);
  transform: translateY(-99%);
  display: flex;
  align-items: center;
  justify-content: center;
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

.card {
  width: auto;
  height: 40px;
  position: relative;
  perspective: 1000px;
  transform-style: preserve-3d;
}

.TiltCard-1 {
  width: 100%;
  /* background-color: #fff; */
  display: flex;
  justify-content: center;
  /* padding: 2rem 0; */
}

.card-wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 80vw;
  max-width: 100%;
  /* 防止超宽 */
  gap: 1rem;
  /* h1 和卡片之间的间距 */
}

.flex-space-between-width {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.width-80 {
  width: 80%;
}

.width-align-items-height-margin {
  width: 100%;
  align-items: center;
  height: 100%;
  margin: 1rem 0;
}

.card-inner-layout {
  display: flex;
  width: 80vw;
  height: 100%;
}

/* 左侧文本区域 */
.card-text-content {
  flex: 1;
  /* 灵活占比，可根据需要调整 */
  display: flex;
  flex-direction: column;
}

.card-title {
  font-size: 1.4rem;

  margin: 4rem;
  margin-bottom: 1rem;
  color: #333;
}

.card-desc {
  font-size: 0.9rem;
  color: #747371;
  line-height: 1.5;
  margin: 0 4rem;
}

.card-icon-placeholder {
  margin: 4rem;
}

/* 右侧图像区域 */
.card-image-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(100, 200, 255, 1);
  border-radius: 0;
  overflow: hidden;
}

.display-column-margin-top {
  display: flex;
  flex-direction: column;
  margin-top: 2rem;
}

.padding-bottom-bold {
  padding-bottom: 1rem;
  font-size: 1rem;
  font-weight: bold;
}

::v-deep .custom-input .el-textarea__inner {
  padding: 1rem;
  height: 18rem;
  border: none;
  background: #f7fafd;
  font-weight: 400;
  font-size: 0.875rem;
  box-shadow: none !important;
  border-radius: 0.625rem;
  border-color: transparent;
  box-sizing: border-box;
  border-bottom: 0.0625rem solid rgba(0, 0, 0, 0);
}

::v-deep .custom-input .el-input__inner {
  padding: 1rem;
  height: 3rem;
  border: none;
  background: #f7fafd;
  font-weight: 400;
  font-size: 0.875rem;
  box-shadow: none !important;
  border-radius: 0.625rem;
  border-color: transparent;
  box-sizing: border-box;
  border-bottom: 0.0625rem solid rgba(0, 0, 0, 0);
}

/* 修改 placeholder 颜色 */
/* 普通 input 和 textarea */
::v-deep .custom-input .el-input__inner::placeholder,
::v-deep .custom-input .el-textarea__inner::placeholder {
  color: #606266 !important;
  opacity: 1;
  font-weight: bold;
  font-size: 0.8rem;
}

/* 兼容不同浏览器*/
::v-deep
  .custom-input
  .el-input__inner::-webkit-input-placeholder {
  color: #606266;
}

::v-deep .custom-input .el-input__inner::-moz-placeholder {
  color: #606266;
  opacity: 1;
}

::v-deep
  .custom-input
  .el-input__inner:-ms-input-placeholder {
  color: #606266;
}

::v-deep
  .custom-input
  .el-input__inner::-ms-input-placeholder {
  color: #606266;
}

@media (max-width: 768px) {
  .card-inner-layout {
    flex-direction: column;
    gap: 1.5rem;
  }

  .card-text-content,
  .card-image-area {
    flex: none;
    width: 100%;
  }
}

.front,
.back {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  border-radius: 6px;
  backface-visibility: hidden;
  /* 隐藏背面 */
  animation-duration: 6s;
  animation-iteration-count: infinite;
  transform-style: preserve-3d;
}

.front {
  /* color: #2ecc71; */
  color: white;
  transform: rotateX(0deg);
  z-index: 2;
  animation-name: flipToFront;
}

.back {
  /* background: #f39c12; */
  color: white;
  transform: rotateX(180deg);
  /* 初始为背面，向上翻180度 */
  animation-name: flipToBack;
}

@keyframes flipToFront {
  0% {
    transform: rotateX(0deg);
  }

  50% {
    transform: rotateX(-180deg);
    /* 向上翻到背面 */
  }

  100% {
    transform: rotateX(-360deg);
    /* 再翻一圈回到正面 */
  }
}

/* 背面：同步动画，确保始终对齐 */
@keyframes flipToBack {
  0% {
    transform: rotateX(180deg);
  }

  50% {
    transform: rotateX(0deg);
  }

  100% {
    transform: rotateX(-180deg);
  }
}

.fade-up-element {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out,
    transform 0.6s cubic-bezier(0.22, 0.61, 0.36, 1);

  will-change: opacity, transform;
}

.fade-up-element.animate-in {
  opacity: 1;
  transform: translateY(0);
}
</style>
