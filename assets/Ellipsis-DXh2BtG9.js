var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
import { a4 as createTheme, $ as derived, a1 as cB, av as cNotM, ag as cM, d as defineComponent, aq as useTheme, o as openBlock, T as createBlock, ap as mergeProps, b2 as useMergedClsPrefix, ae as onDeactivated, r as ref, c as createElementBlock, V as Fragment, a0 as computed } from "./font-CdyFGSr8.js";
import { a6 as tooltipLight, a7 as Tooltip_default, b as createVNodeCache, n as normalizeVNode } from "./index-DRSw_6hT.js";
const ellipsisLight = createTheme({
  name: "Ellipsis",
  common: derived,
  peers: {
    Tooltip: tooltipLight
  }
});
var index_cssr_default = cB("ellipsis", {
  overflow: "hidden"
}, [cNotM("line-clamp", `
 white-space: nowrap;
 display: inline-block;
 vertical-align: bottom;
 max-width: 100%;
 `), cM("line-clamp", `
 display: -webkit-inline-box;
 -webkit-box-orient: vertical;
 `), cM("cursor-pointer", `
 cursor: pointer;
 `)]);
const _hoisted_1 = ["onClick"];
function createLineClampClass(clsPrefix) {
  return `${clsPrefix}-ellipsis--line-clamp`;
}
function createCursorClass(clsPrefix, cursor) {
  return `${clsPrefix}-ellipsis--cursor-${cursor}`;
}
const ellipsisProps = __spreadProps(__spreadValues({}, useTheme.props), {
  expandTrigger: String,
  lineClamp: [Number, String],
  tooltip: {
    type: [Boolean, Object],
    default: true
  }
});
var Ellipsis_default = defineComponent({
  name: "Ellipsis",
  inheritAttrs: false,
  props: ellipsisProps,
  slots: Object,
  setup(props, {
    slots,
    attrs
  }) {
    const mergedClsPrefixRef = useMergedClsPrefix();
    const mergedTheme = useTheme("Ellipsis", "-ellipsis", index_cssr_default, ellipsisLight, props, mergedClsPrefixRef);
    const triggerRef = ref(null);
    const triggerInnerRef = ref(null);
    const tooltipRef = ref(null);
    const expandedRef = ref(false);
    const ellipsisStyleRef = computed(() => {
      const {
        lineClamp
      } = props;
      const {
        value: expanded
      } = expandedRef;
      if (lineClamp !== void 0) return {
        textOverflow: "",
        "-webkit-line-clamp": expanded ? "" : lineClamp
      };
      else return {
        textOverflow: expanded ? "" : "ellipsis",
        "-webkit-line-clamp": ""
      };
    });
    function getTooltipDisabled() {
      let tooltipDisabled = false;
      const {
        value: expanded
      } = expandedRef;
      if (expanded) return true;
      const {
        value: trigger
      } = triggerRef;
      if (trigger) {
        const {
          lineClamp
        } = props;
        syncEllipsisStyle(trigger);
        if (lineClamp !== void 0) tooltipDisabled = trigger.scrollHeight <= trigger.offsetHeight;
        else {
          const {
            value: triggerInner
          } = triggerInnerRef;
          if (triggerInner) tooltipDisabled = triggerInner.getBoundingClientRect().width <= trigger.getBoundingClientRect().width;
        }
        syncCursorStyle(trigger, tooltipDisabled);
      }
      return tooltipDisabled;
    }
    function handleClick() {
      var _a;
      if (props.expandTrigger !== "click") return;
      const {
        value: expanded
      } = expandedRef;
      if (expanded) (_a = tooltipRef.value) == null ? void 0 : _a.setShow(false);
      expandedRef.value = !expanded;
    }
    onDeactivated(() => {
      var _a;
      if (props.tooltip) (_a = tooltipRef.value) == null ? void 0 : _a.setShow(false);
    });
    const renderTrigger = () => (() => {
      const _cache = createVNodeCache("c61f52eafd841df5");
      return openBlock(), createElementBlock("span", mergeProps(mergeProps(attrs, {
        class: [`${mergedClsPrefixRef.value}-ellipsis`, props.lineClamp !== void 0 ? createLineClampClass(mergedClsPrefixRef.value) : void 0, props.expandTrigger === "click" ? createCursorClass(mergedClsPrefixRef.value, "pointer") : void 0],
        style: ellipsisStyleRef.value
      }), {
        ref: "triggerRef",
        onClick: handleClick,
        onMouseenter: _cache[0] || (_cache[0] = props.expandTrigger === "click" ? getTooltipDisabled : void 0)
      }), [props.lineClamp ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [normalizeVNode(() => {
        var _a;
        return (_a = slots.default) == null ? void 0 : _a.call(slots);
      })], 64)) : (openBlock(), createElementBlock("span", {
        key: 1,
        ref: "triggerInnerRef"
      }, [normalizeVNode(() => {
        var _a;
        return (_a = slots.default) == null ? void 0 : _a.call(slots);
      })], 512))], 16, _hoisted_1);
    })();
    function syncEllipsisStyle(trigger) {
      if (!trigger) return;
      const latestStyle = ellipsisStyleRef.value;
      const lineClampClass = createLineClampClass(mergedClsPrefixRef.value);
      if (props.lineClamp !== void 0) syncTriggerClass(trigger, lineClampClass, "add");
      else syncTriggerClass(trigger, lineClampClass, "remove");
      for (const key in latestStyle) if (trigger.style[key] !== latestStyle[key]) trigger.style[key] = latestStyle[key];
    }
    function syncCursorStyle(trigger, tooltipDisabled) {
      const cursorClass = createCursorClass(mergedClsPrefixRef.value, "pointer");
      if (props.expandTrigger === "click" && !tooltipDisabled) syncTriggerClass(trigger, cursorClass, "add");
      else syncTriggerClass(trigger, cursorClass, "remove");
    }
    function syncTriggerClass(trigger, styleClass, action) {
      if (action === "add") {
        if (!trigger.classList.contains(styleClass)) trigger.classList.add(styleClass);
      } else if (trigger.classList.contains(styleClass)) trigger.classList.remove(styleClass);
    }
    return {
      mergedTheme,
      triggerRef,
      triggerInnerRef,
      tooltipRef,
      renderTrigger,
      getTooltipDisabled
    };
  },
  render() {
    var _a;
    const {
      tooltip,
      renderTrigger,
      $slots
    } = this;
    if (tooltip) {
      const {
        mergedTheme
      } = this;
      return openBlock(), createBlock(Tooltip_default, mergeProps({
        key: 1,
        ref: "tooltipRef",
        placement: "top"
      }, tooltip, {
        getDisabled: this.getTooltipDisabled,
        theme: mergedTheme.peers.Tooltip,
        themeOverrides: mergedTheme.peerOverrides.Tooltip
      }), {
        trigger: renderTrigger,
        default: (_a = $slots.tooltip) != null ? _a : $slots.default
      }, 1040, ["getDisabled", "theme", "themeOverrides"]);
    } else return renderTrigger();
  }
});
export {
  Ellipsis_default as E
};
