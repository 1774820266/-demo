import Vue from "vue";

function isInView(el, threshold = 0) {
  const rect = el.getBoundingClientRect();
  const windowHeight =
    window.innerHeight ||
    document.documentElement.clientHeight;
  const windowWidth =
    window.innerWidth ||
    document.documentElement.clientWidth;

  // 如果元素完全在视口外，直接返回 false
  if (
    rect.bottom < 0 ||
    rect.top > windowHeight ||
    rect.right < 0 ||
    rect.left > windowWidth
  ) {
    return false;
  }

  // 计算元素在视口内的可见高度和宽度
  const visibleHeight =
    Math.min(rect.bottom, windowHeight) -
    Math.max(rect.top, 0);
  const visibleWidth =
    Math.min(rect.right, windowWidth) -
    Math.max(rect.left, 0);

  // 可见面积
  const visibleArea = visibleWidth * visibleHeight;
  // 元素总面积
  const totalArea = rect.width * rect.height;
  if (totalArea === 0) return false;

  // 计算可见比例
  const visibleRatio = visibleArea / totalArea;

  // 是否达到阈值
  return visibleRatio >= threshold;
}

function throttle(fn, delay = 100) {
  let timer = null;
  return function(...args) {
    if (!timer) {
      timer = setTimeout(() => {
        fn.apply(this, args);
        timer = null;
      }, delay);
    }
  };
}

// 注册指令
Vue.directive("inview", {
  inserted(el, binding) {
    let hasTriggered = false;

    let callback, threshold;

    // 判断绑定值的类型
    if (typeof binding.value === "function") {
      // 情况1: v-inview="handle"
      callback = binding.value;
      threshold = 0; // 默认阈值
    } else if (
      typeof binding.value === "object" &&
      binding.value
    ) {
      callback = binding.value.callback;
      threshold =
        binding.value.threshold != null
          ? binding.value.threshold
          : 0; // 默认 0
    } else {
      console.warn(
        "v-inview 必须绑定一个函数或 { callback, threshold } 对象",
      );
      return;
    }

    if (typeof callback !== "function") {
      console.warn("v-inview 的 callback 必须是一个函数");
      return;
    }

    // 立即检查
    if (isInView(el, threshold)) {
      callback(el);
      hasTriggered = true;
      return;
    }

    const onScroll = throttle(() => {
      if (!hasTriggered && isInView(el, threshold)) {
        callback(el);
        hasTriggered = true;
        window.removeEventListener(
          "scroll",
          onScroll,
          true,
        );
      }
    }, 100);

    window.addEventListener("scroll", onScroll, true);
    el.__inview_handler__ = onScroll;
  },

  unbind(el) {
    if (el.__inview_handler__) {
      window.removeEventListener(
        "scroll",
        el.__inview_handler__,
        true,
      );
      el.__inview_handler__ = null;
    }
  },
});
