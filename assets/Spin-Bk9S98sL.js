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
import { $ as derived, a2 as c, a1 as cB, ag as cM, d as defineComponent, aq as useTheme, o as openBlock, c as createElementBlock, a as createBaseVNode, at as normalizeStyle, T as createBlock, f as createVNode, au as Transition, ar as useConfig, as as useThemeClass, ac as watchEffect, a0 as computed, r as ref, aA as createKey } from "./font-CdyFGSr8.js";
import { ax as fadeInTransition, ay as exposedLoadingProps, n as normalizeVNode, e as normalizeClass$1, az as Loading_default, aA as pxfy, m as useCompitable } from "./index-DRSw_6hT.js";
function self(vars) {
  const {
    opacityDisabled,
    heightTiny,
    heightSmall,
    heightMedium,
    heightLarge,
    heightHuge,
    primaryColor,
    fontSize
  } = vars;
  return {
    fontSize,
    textColor: primaryColor,
    sizeTiny: heightTiny,
    sizeSmall: heightSmall,
    sizeMedium: heightMedium,
    sizeLarge: heightLarge,
    sizeHuge: heightHuge,
    color: primaryColor,
    opacitySpinning: opacityDisabled
  };
}
const spinLight = {
  common: derived,
  self
};
var index_cssr_default = c([c("@keyframes spin-rotate", `
 from {
 transform: rotate(0);
 }
 to {
 transform: rotate(360deg);
 }
 `), cB("spin-container", `
 position: relative;
 `, [cB("spin-body", `
 position: absolute;
 top: 50%;
 left: 50%;
 transform: translateX(-50%) translateY(-50%);
 `, [fadeInTransition()])]), cB("spin-body", `
 display: inline-flex;
 align-items: center;
 justify-content: center;
 flex-direction: column;
 `), cB("spin", `
 display: inline-flex;
 height: var(--n-size);
 width: var(--n-size);
 font-size: var(--n-size);
 color: var(--n-color);
 `, [cM("rotate", `
 animation: spin-rotate 2s linear infinite;
 `)]), cB("spin-description", `
 display: inline-block;
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 margin-top: 8px;
 `), cB("spin-content", `
 opacity: 1;
 transition: opacity .3s var(--n-bezier);
 pointer-events: all;
 `, [cM("spinning", `
 user-select: none;
 -webkit-user-select: none;
 pointer-events: none;
 opacity: var(--n-opacity-spinning);
 `)])]);
const STROKE_WIDTH = {
  small: 20,
  medium: 18,
  large: 16
};
const spinProps = __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, useTheme.props), {
  contentClass: String,
  contentStyle: [Object, String],
  description: String,
  size: {
    type: [String, Number],
    default: "medium"
  },
  show: {
    type: Boolean,
    default: true
  },
  rotate: {
    type: Boolean,
    default: true
  },
  spinning: {
    type: Boolean,
    validator: () => {
      return true;
    },
    default: void 0
  },
  delay: Number
}), exposedLoadingProps), {
  strokeWidth: Number
});
var Spin_default = defineComponent({
  name: "Spin",
  props: spinProps,
  slots: Object,
  setup(props) {
    const {
      mergedClsPrefixRef,
      inlineThemeDisabled
    } = useConfig(props);
    const themeRef = useTheme("Spin", "-spin", index_cssr_default, spinLight, props, mergedClsPrefixRef);
    const cssVarsRef = computed(() => {
      const {
        size: spinSize
      } = props;
      const {
        common: {
          cubicBezierEaseInOut
        },
        self: self2
      } = themeRef.value;
      const {
        opacitySpinning,
        color,
        textColor
      } = self2;
      return {
        "--n-bezier": cubicBezierEaseInOut,
        "--n-opacity-spinning": opacitySpinning,
        "--n-size": typeof spinSize === "number" ? pxfy(spinSize) : self2[createKey("size", spinSize)],
        "--n-color": color,
        "--n-text-color": textColor
      };
    });
    const themeClassHandle = inlineThemeDisabled ? useThemeClass("spin", computed(() => {
      const {
        size
      } = props;
      return typeof size === "number" ? String(size) : size[0];
    }), cssVarsRef, props) : void 0;
    const compitableShow = useCompitable(props, ["spinning", "show"]);
    const activeRef = ref(false);
    watchEffect((onCleanup) => {
      let timerId;
      if (compitableShow.value) {
        const {
          delay
        } = props;
        if (delay) {
          timerId = window.setTimeout(() => {
            activeRef.value = true;
          }, delay);
          onCleanup(() => {
            clearTimeout(timerId);
          });
          return;
        }
      }
      activeRef.value = compitableShow.value;
    });
    return {
      mergedClsPrefix: mergedClsPrefixRef,
      active: activeRef,
      mergedStrokeWidth: computed(() => {
        const {
          strokeWidth
        } = props;
        if (strokeWidth !== void 0) return strokeWidth;
        const {
          size
        } = props;
        return STROKE_WIDTH[typeof size === "number" ? "medium" : size];
      }),
      cssVars: inlineThemeDisabled ? void 0 : cssVarsRef,
      themeClass: themeClassHandle == null ? void 0 : themeClassHandle.themeClass,
      onRender: themeClassHandle == null ? void 0 : themeClassHandle.onRender
    };
  },
  render() {
    var _a;
    const {
      $slots,
      mergedClsPrefix,
      description
    } = this;
    const rotate = $slots.icon && this.rotate;
    const descriptionNode = (description || $slots.description) && (openBlock(), createElementBlock("div", {
      class: normalizeClass$1(`${mergedClsPrefix}-spin-description`)
    }, [normalizeVNode(() => {
      var _a2;
      return description || ((_a2 = $slots.description) == null ? void 0 : _a2.call($slots));
    })], 2));
    const icon = $slots.icon ? (openBlock(), createElementBlock("div", {
      key: 1,
      class: normalizeClass$1([`${mergedClsPrefix}-spin-body`, this.themeClass])
    }, [createBaseVNode("div", {
      class: normalizeClass$1([`${mergedClsPrefix}-spin`, rotate && `${mergedClsPrefix}-spin--rotate`]),
      style: normalizeStyle($slots.default ? "" : this.cssVars)
    }, [normalizeVNode(() => $slots.icon())], 6), normalizeVNode(() => descriptionNode)], 2)) : (openBlock(), createElementBlock("div", {
      key: 2,
      class: normalizeClass$1([`${mergedClsPrefix}-spin-body`, this.themeClass])
    }, [(openBlock(), createBlock(Loading_default, {
      clsPrefix: mergedClsPrefix,
      style: normalizeStyle($slots.default ? "" : this.cssVars),
      stroke: this.stroke,
      "stroke-width": this.mergedStrokeWidth,
      radius: this.radius,
      scale: this.scale,
      class: normalizeClass$1(`${mergedClsPrefix}-spin`)
    }, null, 8, ["clsPrefix", "style", "stroke", "stroke-width", "radius", "scale", "class"])), normalizeVNode(() => descriptionNode)], 2));
    (_a = this.onRender) == null ? void 0 : _a.call(this);
    return $slots.default ? (openBlock(), createElementBlock("div", {
      key: 3,
      class: normalizeClass$1([`${mergedClsPrefix}-spin-container`, this.themeClass]),
      style: normalizeStyle(this.cssVars)
    }, [createBaseVNode("div", {
      class: normalizeClass$1([`${mergedClsPrefix}-spin-content`, this.active && `${mergedClsPrefix}-spin-content--spinning`, this.contentClass]),
      style: normalizeStyle(this.contentStyle)
    }, [normalizeVNode(() => {
      var _a2;
      return (_a2 = $slots.default) == null ? void 0 : _a2.call($slots);
    })], 6), createVNode(Transition, {
      name: "fade-in-transition"
    }, {
      default: () => this.active ? icon : null
    }, 1024)], 6)) : icon;
  }
});
export {
  Spin_default as S
};
