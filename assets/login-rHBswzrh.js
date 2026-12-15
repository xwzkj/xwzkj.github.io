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
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { e as normalizeClass$1, n as normalizeVNode, y as isBrowser, h as flatten, j as useRtl, z as getGap, A as depx, D as useThemeStore, u as useUserStore, E as useRouter, B as Button, F as Card_default, G as Input_default, x as error, H as sendCaptcha, J as success, K as verifyCaptcha, L as loginWithPhone, M as loginQrKey, N as loginQrCreate, O as loginQrCheck } from "./index-DRSw_6hT.js";
import { $ as derived, a1 as cB, av as cNotM, ah as cE, ag as cM, d as defineComponent, aq as useTheme, o as openBlock, c as createElementBlock, V as Fragment, a as createBaseVNode, at as normalizeStyle, ar as useConfig, as as useThemeClass, a0 as computed, W as Comment, aA as createKey, a2 as c, e as onMounted, r as ref, ac as watchEffect, m as markRaw, aV as _export_sfc, a8 as onBeforeUnmount, f as createVNode, w as withCtx, b as unref, aa as createTextVNode, T as createBlock, aW as createCommentVNode, aX as toDisplayString, N as NIcon, aP as isRef, aj as withDirectives, ax as vShow } from "./font-CdyFGSr8.js";
function getSlot(instance, slotName = "default", fallback = []) {
  const slot = instance.$slots[slotName];
  if (slot === void 0) return fallback;
  return slot();
}
function self$2(vars) {
  const {
    textColor1,
    dividerColor,
    fontWeightStrong
  } = vars;
  return {
    textColor: textColor1,
    color: dividerColor,
    fontWeight: fontWeightStrong
  };
}
const dividerLight = {
  common: derived,
  self: self$2
};
var index_cssr_default$1 = cB("divider", `
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`, [cNotM("vertical", `
 margin-top: 24px;
 margin-bottom: 24px;
 `, [cNotM("no-title", `
 display: flex;
 align-items: center;
 `)]), cE("title", `
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `), cM("title-position-left", [cE("line", [cM("left", {
  width: "28px"
})])]), cM("title-position-right", [cE("line", [cM("right", {
  width: "28px"
})])]), cM("dashed", [cE("line", `
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]), cM("vertical", `
 display: inline-block;
 height: 1em;
 margin: 0 8px;
 vertical-align: middle;
 width: 1px;
 `), cE("line", `
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `), cNotM("dashed", [cE("line", {
  backgroundColor: "var(--n-color)"
})]), cM("dashed", [cE("line", {
  borderColor: "var(--n-color)"
})]), cM("vertical", {
  backgroundColor: "var(--n-color)"
})]);
const dividerProps = __spreadProps(__spreadValues({}, useTheme.props), {
  titlePlacement: {
    type: String,
    default: "center"
  },
  dashed: Boolean,
  vertical: Boolean
});
var Divider_default = defineComponent({
  name: "Divider",
  props: dividerProps,
  setup(props) {
    const {
      mergedClsPrefixRef,
      inlineThemeDisabled
    } = useConfig(props);
    const themeRef = useTheme("Divider", "-divider", index_cssr_default$1, dividerLight, props, mergedClsPrefixRef);
    const cssVarsRef = computed(() => {
      const {
        common: {
          cubicBezierEaseInOut
        },
        self: {
          color,
          textColor,
          fontWeight
        }
      } = themeRef.value;
      return {
        "--n-bezier": cubicBezierEaseInOut,
        "--n-color": color,
        "--n-text-color": textColor,
        "--n-font-weight": fontWeight
      };
    });
    const themeClassHandle = inlineThemeDisabled ? useThemeClass("divider", void 0, cssVarsRef, props) : void 0;
    return {
      mergedClsPrefix: mergedClsPrefixRef,
      cssVars: inlineThemeDisabled ? void 0 : cssVarsRef,
      themeClass: themeClassHandle == null ? void 0 : themeClassHandle.themeClass,
      onRender: themeClassHandle == null ? void 0 : themeClassHandle.onRender
    };
  },
  render() {
    var _a;
    const {
      $slots,
      titlePlacement,
      vertical,
      dashed,
      cssVars,
      mergedClsPrefix
    } = this;
    (_a = this.onRender) == null ? void 0 : _a.call(this);
    return openBlock(), createElementBlock("div", {
      role: "separator",
      class: normalizeClass$1([`${mergedClsPrefix}-divider`, this.themeClass, {
        [`${mergedClsPrefix}-divider--vertical`]: vertical,
        [`${mergedClsPrefix}-divider--no-title`]: !$slots.default,
        [`${mergedClsPrefix}-divider--dashed`]: dashed,
        [`${mergedClsPrefix}-divider--title-position-${titlePlacement}`]: $slots.default && titlePlacement
      }]),
      style: normalizeStyle(cssVars)
    }, [!vertical ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass$1(`${mergedClsPrefix}-divider__line ${mergedClsPrefix}-divider__line--left`)
    }, null, 2)) : normalizeVNode(() => null), !vertical && $slots.default ? (openBlock(), createElementBlock(Fragment, {
      key: 2
    }, [createBaseVNode("div", {
      class: normalizeClass$1(`${mergedClsPrefix}-divider__title`)
    }, [normalizeVNode(() => {
      var _a2, _b;
      return (_b = (_a2 = this.$slots).default) == null ? void 0 : _b.call(_a2);
    })], 2), createBaseVNode("div", {
      class: normalizeClass$1(`${mergedClsPrefix}-divider__line ${mergedClsPrefix}-divider__line--right`)
    }, null, 2)], 64)) : normalizeVNode(() => null)], 6);
  }
});
var _common_default = {
  gapSmall: "4px 8px",
  gapMedium: "8px 12px",
  gapLarge: "12px 16px"
};
function self$1() {
  return _common_default;
}
const spaceLight = {
  self: self$1
};
let supportFlexGap;
function ensureSupportFlexGap() {
  if (!isBrowser) return true;
  if (supportFlexGap === void 0) {
    const flex = document.createElement("div");
    flex.style.display = "flex";
    flex.style.flexDirection = "column";
    flex.style.rowGap = "1px";
    flex.appendChild(document.createElement("div"));
    flex.appendChild(document.createElement("div"));
    document.body.appendChild(flex);
    const isSupported = flex.scrollHeight === 1;
    document.body.removeChild(flex);
    return supportFlexGap = isSupported;
  }
  return supportFlexGap;
}
const spaceProps = __spreadProps(__spreadValues({}, useTheme.props), {
  align: String,
  justify: {
    type: String,
    default: "start"
  },
  inline: Boolean,
  vertical: Boolean,
  reverse: Boolean,
  size: [String, Number, Array],
  wrapItem: {
    type: Boolean,
    default: true
  },
  itemClass: String,
  itemStyle: [String, Object],
  wrap: {
    type: Boolean,
    default: true
  },
  internalUseGap: {
    type: Boolean,
    default: void 0
  }
});
var Space_default = defineComponent({
  name: "Space",
  props: spaceProps,
  setup(props) {
    const {
      mergedClsPrefixRef,
      mergedRtlRef,
      mergedComponentPropsRef
    } = useConfig(props);
    const mergedSizeRef = computed(() => {
      var _a, _b, _c, _d;
      return (_d = (_c = props.size) != null ? _c : (_b = (_a = mergedComponentPropsRef == null ? void 0 : mergedComponentPropsRef.value) == null ? void 0 : _a.Space) == null ? void 0 : _b.size) != null ? _d : "medium";
    });
    const themeRef = useTheme("Space", "-space", void 0, spaceLight, props, mergedClsPrefixRef);
    const rtlEnabledRef = useRtl("Space", mergedRtlRef, mergedClsPrefixRef);
    return {
      useGap: ensureSupportFlexGap(),
      rtlEnabled: rtlEnabledRef,
      mergedClsPrefix: mergedClsPrefixRef,
      margin: computed(() => {
        const size = mergedSizeRef.value;
        if (Array.isArray(size)) return {
          horizontal: size[0],
          vertical: size[1]
        };
        if (typeof size === "number") return {
          horizontal: size,
          vertical: size
        };
        const {
          self: {
            [createKey("gap", size)]: gap
          }
        } = themeRef.value;
        const {
          row,
          col
        } = getGap(gap);
        return {
          horizontal: depx(col),
          vertical: depx(row)
        };
      })
    };
  },
  render() {
    const {
      vertical,
      reverse,
      align,
      inline,
      justify,
      itemClass,
      itemStyle,
      margin,
      wrap,
      mergedClsPrefix,
      rtlEnabled,
      useGap,
      wrapItem,
      internalUseGap
    } = this;
    const children = flatten(getSlot(this), false);
    if (!children.length) return null;
    const horizontalMargin = `${margin.horizontal}px`;
    const semiHorizontalMargin = `${margin.horizontal / 2}px`;
    const verticalMargin = `${margin.vertical}px`;
    const semiVerticalMargin = `${margin.vertical / 2}px`;
    const lastIndex = children.length - 1;
    const isJustifySpace = justify.startsWith("space-");
    return openBlock(), createElementBlock("div", {
      role: "none",
      class: normalizeClass$1([`${mergedClsPrefix}-space`, rtlEnabled && `${mergedClsPrefix}-space--rtl`]),
      style: normalizeStyle({
        display: inline ? "inline-flex" : "flex",
        flexDirection: (() => {
          if (vertical && !reverse) return "column";
          if (vertical && reverse) return "column-reverse";
          if (!vertical && reverse) return "row-reverse";
          else return "row";
        })(),
        justifyContent: ["start", "end"].includes(justify) ? `flex-${justify}` : justify,
        flexWrap: !wrap || vertical ? "nowrap" : "wrap",
        marginTop: useGap || vertical ? "" : `-${semiVerticalMargin}`,
        marginBottom: useGap || vertical ? "" : `-${semiVerticalMargin}`,
        alignItems: align,
        gap: useGap ? `${margin.vertical}px ${margin.horizontal}px` : ""
      })
    }, [!wrapItem && (useGap || internalUseGap) ? (openBlock(), createElementBlock(Fragment, {
      key: 0
    }, [normalizeVNode(() => children)], 64)) : (openBlock(), createElementBlock(Fragment, {
      key: 1
    }, [normalizeVNode(() => children.map((child, index) => child.type === Comment ? child : (openBlock(), createElementBlock("div", {
      key: 1,
      role: "none",
      class: normalizeClass$1(itemClass),
      style: normalizeStyle([itemStyle, {
        maxWidth: "100%"
      }, useGap ? "" : vertical ? {
        marginBottom: index !== lastIndex ? verticalMargin : ""
      } : rtlEnabled ? {
        marginLeft: isJustifySpace ? justify === "space-between" && index === lastIndex ? "" : semiHorizontalMargin : index !== lastIndex ? horizontalMargin : "",
        marginRight: isJustifySpace ? justify === "space-between" && index === 0 ? "" : semiHorizontalMargin : "",
        paddingTop: semiVerticalMargin,
        paddingBottom: semiVerticalMargin
      } : {
        marginRight: isJustifySpace ? justify === "space-between" && index === lastIndex ? "" : semiHorizontalMargin : index !== lastIndex ? horizontalMargin : "",
        marginLeft: isJustifySpace ? justify === "space-between" && index === 0 ? "" : semiHorizontalMargin : "",
        paddingTop: semiVerticalMargin,
        paddingBottom: semiVerticalMargin
      }])
    }, [normalizeVNode(() => child)], 6))))], 64))], 6);
  }
});
function self(vars) {
  return {
    borderRadius: vars.borderRadius
  };
}
const themeLight = {
  common: derived,
  self
};
let qrcodegen;
(function(_qrcodegen) {
  const _QrCode = class _QrCode {
    static encodeText(text, ecl) {
      const segs = qrcodegen.QrSegment.makeSegments(text);
      return _QrCode.encodeSegments(segs, ecl);
    }
    static encodeBinary(data, ecl) {
      const seg = qrcodegen.QrSegment.makeBytes(data);
      return _QrCode.encodeSegments([seg], ecl);
    }
    static encodeSegments(segs, ecl, minVersion = 1, maxVersion = 40, mask = -1, boostEcl = true) {
      if (!(_QrCode.MIN_VERSION <= minVersion && minVersion <= maxVersion && maxVersion <= _QrCode.MAX_VERSION) || mask < -1 || mask > 7) throw new RangeError("Invalid value");
      let version;
      let dataUsedBits;
      for (version = minVersion; ; version++) {
        const dataCapacityBits2 = _QrCode.getNumDataCodewords(version, ecl) * 8;
        const usedBits = QrSegment.getTotalBits(segs, version);
        if (usedBits <= dataCapacityBits2) {
          dataUsedBits = usedBits;
          break;
        }
        if (version >= maxVersion) throw new RangeError("Data too long");
      }
      for (const newEcl of [_QrCode.Ecc.MEDIUM, _QrCode.Ecc.QUARTILE, _QrCode.Ecc.HIGH]) if (boostEcl && dataUsedBits <= _QrCode.getNumDataCodewords(version, newEcl) * 8) ecl = newEcl;
      const bb = [];
      for (const seg of segs) {
        appendBits(seg.mode.modeBits, 4, bb);
        appendBits(seg.numChars, seg.mode.numCharCountBits(version), bb);
        for (const b of seg.getData()) bb.push(b);
      }
      const dataCapacityBits = _QrCode.getNumDataCodewords(version, ecl) * 8;
      appendBits(0, Math.min(4, dataCapacityBits - bb.length), bb);
      appendBits(0, (8 - bb.length % 8) % 8, bb);
      for (let padByte = 236; bb.length < dataCapacityBits; padByte ^= 253) appendBits(padByte, 8, bb);
      const dataCodewords = [];
      while (dataCodewords.length * 8 < bb.length) dataCodewords.push(0);
      bb.forEach((b, i) => dataCodewords[i >>> 3] |= b << 7 - (i & 7));
      return new _QrCode(version, ecl, dataCodewords, mask);
    }
    constructor(version, errorCorrectionLevel, dataCodewords, msk) {
      this.version = version;
      this.errorCorrectionLevel = errorCorrectionLevel;
      this.modules = [];
      this.isFunction = [];
      if (version < _QrCode.MIN_VERSION || version > _QrCode.MAX_VERSION) throw new RangeError("Version value out of range");
      if (msk < -1 || msk > 7) throw new RangeError("Mask value out of range");
      this.size = version * 4 + 17;
      const row = [];
      for (let i = 0; i < this.size; i++) row.push(false);
      for (let i = 0; i < this.size; i++) {
        this.modules.push(row.slice());
        this.isFunction.push(row.slice());
      }
      this.drawFunctionPatterns();
      const allCodewords = this.addEccAndInterleave(dataCodewords);
      this.drawCodewords(allCodewords);
      if (msk === -1) {
        let minPenalty = 1e9;
        for (let i = 0; i < 8; i++) {
          this.applyMask(i);
          this.drawFormatBits(i);
          const penalty = this.getPenaltyScore();
          if (penalty < minPenalty) {
            msk = i;
            minPenalty = penalty;
          }
          this.applyMask(i);
        }
      }
      this.mask = msk;
      this.applyMask(msk);
      this.drawFormatBits(msk);
      this.isFunction = [];
    }
    getModule(x, y) {
      return x >= 0 && x < this.size && y >= 0 && y < this.size && this.modules[y][x];
    }
    getModules() {
      return this.modules;
    }
    drawFunctionPatterns() {
      for (let i = 0; i < this.size; i++) {
        this.setFunctionModule(6, i, i % 2 === 0);
        this.setFunctionModule(i, 6, i % 2 === 0);
      }
      this.drawFinderPattern(3, 3);
      this.drawFinderPattern(this.size - 4, 3);
      this.drawFinderPattern(3, this.size - 4);
      const alignPatPos = this.getAlignmentPatternPositions();
      const numAlign = alignPatPos.length;
      for (let i = 0; i < numAlign; i++) for (let j = 0; j < numAlign; j++) if (!(i === 0 && j === 0 || i === 0 && j === numAlign - 1 || i === numAlign - 1 && j === 0)) this.drawAlignmentPattern(alignPatPos[i], alignPatPos[j]);
      this.drawFormatBits(0);
      this.drawVersion();
    }
    drawFormatBits(mask) {
      const data = this.errorCorrectionLevel.formatBits << 3 | mask;
      let rem = data;
      for (let i = 0; i < 10; i++) rem = rem << 1 ^ (rem >>> 9) * 1335;
      const bits = (data << 10 | rem) ^ 21522;
      for (let i = 0; i <= 5; i++) this.setFunctionModule(8, i, getBit(bits, i));
      this.setFunctionModule(8, 7, getBit(bits, 6));
      this.setFunctionModule(8, 8, getBit(bits, 7));
      this.setFunctionModule(7, 8, getBit(bits, 8));
      for (let i = 9; i < 15; i++) this.setFunctionModule(14 - i, 8, getBit(bits, i));
      for (let i = 0; i < 8; i++) this.setFunctionModule(this.size - 1 - i, 8, getBit(bits, i));
      for (let i = 8; i < 15; i++) this.setFunctionModule(8, this.size - 15 + i, getBit(bits, i));
      this.setFunctionModule(8, this.size - 8, true);
    }
    drawVersion() {
      if (this.version < 7) return;
      let rem = this.version;
      for (let i = 0; i < 12; i++) rem = rem << 1 ^ (rem >>> 11) * 7973;
      const bits = this.version << 12 | rem;
      for (let i = 0; i < 18; i++) {
        const color = getBit(bits, i);
        const a = this.size - 11 + i % 3;
        const b = Math.floor(i / 3);
        this.setFunctionModule(a, b, color);
        this.setFunctionModule(b, a, color);
      }
    }
    drawFinderPattern(x, y) {
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        const xx = x + dx;
        const yy = y + dy;
        if (xx >= 0 && xx < this.size && yy >= 0 && yy < this.size) this.setFunctionModule(xx, yy, dist !== 2 && dist !== 4);
      }
    }
    drawAlignmentPattern(x, y) {
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) this.setFunctionModule(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    setFunctionModule(x, y, isDark) {
      this.modules[y][x] = isDark;
      this.isFunction[y][x] = true;
    }
    addEccAndInterleave(data) {
      const ver = this.version;
      const ecl = this.errorCorrectionLevel;
      if (data.length !== _QrCode.getNumDataCodewords(ver, ecl)) throw new RangeError("Invalid argument");
      const numBlocks = _QrCode.NUM_ERROR_CORRECTION_BLOCKS[ecl.ordinal][ver];
      const blockEccLen = _QrCode.ECC_CODEWORDS_PER_BLOCK[ecl.ordinal][ver];
      const rawCodewords = Math.floor(_QrCode.getNumRawDataModules(ver) / 8);
      const numShortBlocks = numBlocks - rawCodewords % numBlocks;
      const shortBlockLen = Math.floor(rawCodewords / numBlocks);
      const blocks = [];
      const rsDiv = _QrCode.reedSolomonComputeDivisor(blockEccLen);
      for (let i = 0, k = 0; i < numBlocks; i++) {
        const dat = data.slice(k, k + shortBlockLen - blockEccLen + (i < numShortBlocks ? 0 : 1));
        k += dat.length;
        const ecc = _QrCode.reedSolomonComputeRemainder(dat, rsDiv);
        if (i < numShortBlocks) dat.push(0);
        blocks.push(dat.concat(ecc));
      }
      const result = [];
      for (let i = 0; i < blocks[0].length; i++) blocks.forEach((block, j) => {
        if (i !== shortBlockLen - blockEccLen || j >= numShortBlocks) result.push(block[i]);
      });
      return result;
    }
    drawCodewords(data) {
      if (data.length !== Math.floor(_QrCode.getNumRawDataModules(this.version) / 8)) throw new RangeError("Invalid argument");
      let i = 0;
      for (let right = this.size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let vert = 0; vert < this.size; vert++) for (let j = 0; j < 2; j++) {
          const x = right - j;
          const y = (right + 1 & 2) === 0 ? this.size - 1 - vert : vert;
          if (!this.isFunction[y][x] && i < data.length * 8) {
            this.modules[y][x] = getBit(data[i >>> 3], 7 - (i & 7));
            i++;
          }
        }
      }
    }
    applyMask(mask) {
      if (mask < 0 || mask > 7) throw new RangeError("Mask value out of range");
      for (let y = 0; y < this.size; y++) for (let x = 0; x < this.size; x++) {
        let invert;
        switch (mask) {
          case 0:
            invert = (x + y) % 2 === 0;
            break;
          case 1:
            invert = y % 2 === 0;
            break;
          case 2:
            invert = x % 3 === 0;
            break;
          case 3:
            invert = (x + y) % 3 === 0;
            break;
          case 4:
            invert = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0;
            break;
          case 5:
            invert = x * y % 2 + x * y % 3 === 0;
            break;
          case 6:
            invert = (x * y % 2 + x * y % 3) % 2 === 0;
            break;
          case 7:
            invert = ((x + y) % 2 + x * y % 3) % 2 === 0;
            break;
          default:
            throw new Error("Unreachable");
        }
        if (!this.isFunction[y][x] && invert) this.modules[y][x] = !this.modules[y][x];
      }
    }
    getPenaltyScore() {
      let result = 0;
      for (let y = 0; y < this.size; y++) {
        let runColor = false;
        let runX = 0;
        const runHistory = [0, 0, 0, 0, 0, 0, 0];
        for (let x = 0; x < this.size; x++) if (this.modules[y][x] === runColor) {
          runX++;
          if (runX === 5) result += _QrCode.PENALTY_N1;
          else if (runX > 5) result++;
        } else {
          this.finderPenaltyAddHistory(runX, runHistory);
          if (!runColor) result += this.finderPenaltyCountPatterns(runHistory) * _QrCode.PENALTY_N3;
          runColor = this.modules[y][x];
          runX = 1;
        }
        result += this.finderPenaltyTerminateAndCount(runColor, runX, runHistory) * _QrCode.PENALTY_N3;
      }
      for (let x = 0; x < this.size; x++) {
        let runColor = false;
        let runY = 0;
        const runHistory = [0, 0, 0, 0, 0, 0, 0];
        for (let y = 0; y < this.size; y++) if (this.modules[y][x] === runColor) {
          runY++;
          if (runY === 5) result += _QrCode.PENALTY_N1;
          else if (runY > 5) result++;
        } else {
          this.finderPenaltyAddHistory(runY, runHistory);
          if (!runColor) result += this.finderPenaltyCountPatterns(runHistory) * _QrCode.PENALTY_N3;
          runColor = this.modules[y][x];
          runY = 1;
        }
        result += this.finderPenaltyTerminateAndCount(runColor, runY, runHistory) * _QrCode.PENALTY_N3;
      }
      for (let y = 0; y < this.size - 1; y++) for (let x = 0; x < this.size - 1; x++) {
        const color = this.modules[y][x];
        if (color === this.modules[y][x + 1] && color === this.modules[y + 1][x] && color === this.modules[y + 1][x + 1]) result += _QrCode.PENALTY_N2;
      }
      let dark = 0;
      for (const row of this.modules) dark = row.reduce((sum, color) => sum + (color ? 1 : 0), dark);
      const total = this.size * this.size;
      const k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
      result += k * _QrCode.PENALTY_N4;
      return result;
    }
    getAlignmentPatternPositions() {
      if (this.version === 1) return [];
      else {
        const numAlign = Math.floor(this.version / 7) + 2;
        const step = this.version === 32 ? 26 : Math.ceil((this.version * 4 + 4) / (numAlign * 2 - 2)) * 2;
        const result = [6];
        for (let pos = this.size - 7; result.length < numAlign; pos -= step) result.splice(1, 0, pos);
        return result;
      }
    }
    static getNumRawDataModules(ver) {
      if (ver < _QrCode.MIN_VERSION || ver > _QrCode.MAX_VERSION) throw new RangeError("Version number out of range");
      let result = (16 * ver + 128) * ver + 64;
      if (ver >= 2) {
        const numAlign = Math.floor(ver / 7) + 2;
        result -= (25 * numAlign - 10) * numAlign - 55;
        if (ver >= 7) result -= 36;
      }
      return result;
    }
    static getNumDataCodewords(ver, ecl) {
      return Math.floor(_QrCode.getNumRawDataModules(ver) / 8) - _QrCode.ECC_CODEWORDS_PER_BLOCK[ecl.ordinal][ver] * _QrCode.NUM_ERROR_CORRECTION_BLOCKS[ecl.ordinal][ver];
    }
    static reedSolomonComputeDivisor(degree) {
      if (degree < 1 || degree > 255) throw new RangeError("Degree out of range");
      const result = [];
      for (let i = 0; i < degree - 1; i++) result.push(0);
      result.push(1);
      let root = 1;
      for (let i = 0; i < degree; i++) {
        for (let j = 0; j < result.length; j++) {
          result[j] = _QrCode.reedSolomonMultiply(result[j], root);
          if (j + 1 < result.length) result[j] ^= result[j + 1];
        }
        root = _QrCode.reedSolomonMultiply(root, 2);
      }
      return result;
    }
    static reedSolomonComputeRemainder(data, divisor) {
      const result = divisor.map((_) => 0);
      for (const b of data) {
        const factor = b ^ result.shift();
        result.push(0);
        divisor.forEach((coef, i) => result[i] ^= _QrCode.reedSolomonMultiply(coef, factor));
      }
      return result;
    }
    static reedSolomonMultiply(x, y) {
      if (x >>> 8 !== 0 || y >>> 8 !== 0) throw new RangeError("Byte out of range");
      let z = 0;
      for (let i = 7; i >= 0; i--) {
        z = z << 1 ^ (z >>> 7) * 285;
        z ^= (y >>> i & 1) * x;
      }
      return z;
    }
    finderPenaltyCountPatterns(runHistory) {
      const n = runHistory[1];
      const core = n > 0 && runHistory[2] === n && runHistory[3] === n * 3 && runHistory[4] === n && runHistory[5] === n;
      return (core && runHistory[0] >= n * 4 && runHistory[6] >= n ? 1 : 0) + (core && runHistory[6] >= n * 4 && runHistory[0] >= n ? 1 : 0);
    }
    finderPenaltyTerminateAndCount(currentRunColor, currentRunLength, runHistory) {
      if (currentRunColor) {
        this.finderPenaltyAddHistory(currentRunLength, runHistory);
        currentRunLength = 0;
      }
      currentRunLength += this.size;
      this.finderPenaltyAddHistory(currentRunLength, runHistory);
      return this.finderPenaltyCountPatterns(runHistory);
    }
    finderPenaltyAddHistory(currentRunLength, runHistory) {
      if (runHistory[0] === 0) currentRunLength += this.size;
      runHistory.pop();
      runHistory.unshift(currentRunLength);
    }
  };
  _QrCode.MIN_VERSION = 1;
  _QrCode.MAX_VERSION = 40;
  _QrCode.PENALTY_N1 = 3;
  _QrCode.PENALTY_N2 = 3;
  _QrCode.PENALTY_N3 = 40;
  _QrCode.PENALTY_N4 = 10;
  _QrCode.ECC_CODEWORDS_PER_BLOCK = [[-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28], [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]];
  _QrCode.NUM_ERROR_CORRECTION_BLOCKS = [[-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25], [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49], [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68], [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]];
  let QrCode = _QrCode;
  _qrcodegen.QrCode = QrCode;
  function appendBits(val, len, bb) {
    if (len < 0 || len > 31 || val >>> len !== 0) throw new RangeError("Value out of range");
    for (let i = len - 1; i >= 0; i--) bb.push(val >>> i & 1);
  }
  function getBit(x, i) {
    return (x >>> i & 1) !== 0;
  }
  const _QrSegment = class _QrSegment {
    static makeBytes(data) {
      const bb = [];
      for (const b of data) appendBits(b, 8, bb);
      return new _QrSegment(_QrSegment.Mode.BYTE, data.length, bb);
    }
    static makeNumeric(digits) {
      if (!_QrSegment.isNumeric(digits)) throw new RangeError("String contains non-numeric characters");
      const bb = [];
      for (let i = 0; i < digits.length; ) {
        const n = Math.min(digits.length - i, 3);
        appendBits(Number.parseInt(digits.substr(i, n), 10), n * 3 + 1, bb);
        i += n;
      }
      return new _QrSegment(_QrSegment.Mode.NUMERIC, digits.length, bb);
    }
    static makeAlphanumeric(text) {
      if (!_QrSegment.isAlphanumeric(text)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const bb = [];
      let i;
      for (i = 0; i + 2 <= text.length; i += 2) {
        let temp = _QrSegment.ALPHANUMERIC_CHARSET.indexOf(text.charAt(i)) * 45;
        temp += _QrSegment.ALPHANUMERIC_CHARSET.indexOf(text.charAt(i + 1));
        appendBits(temp, 11, bb);
      }
      if (i < text.length) appendBits(_QrSegment.ALPHANUMERIC_CHARSET.indexOf(text.charAt(i)), 6, bb);
      return new _QrSegment(_QrSegment.Mode.ALPHANUMERIC, text.length, bb);
    }
    static makeSegments(text) {
      if (text === "") return [];
      else if (_QrSegment.isNumeric(text)) return [_QrSegment.makeNumeric(text)];
      else if (_QrSegment.isAlphanumeric(text)) return [_QrSegment.makeAlphanumeric(text)];
      else return [_QrSegment.makeBytes(_QrSegment.toUtf8ByteArray(text))];
    }
    static makeEci(assignVal) {
      const bb = [];
      if (assignVal < 0) throw new RangeError("ECI assignment value out of range");
      else if (assignVal < 128) appendBits(assignVal, 8, bb);
      else if (assignVal < 16384) {
        appendBits(2, 2, bb);
        appendBits(assignVal, 14, bb);
      } else if (assignVal < 1e6) {
        appendBits(6, 3, bb);
        appendBits(assignVal, 21, bb);
      } else throw new RangeError("ECI assignment value out of range");
      return new _QrSegment(_QrSegment.Mode.ECI, 0, bb);
    }
    static isNumeric(text) {
      return _QrSegment.NUMERIC_REGEX.test(text);
    }
    static isAlphanumeric(text) {
      return _QrSegment.ALPHANUMERIC_REGEX.test(text);
    }
    constructor(mode, numChars, bitData) {
      this.mode = mode;
      this.numChars = numChars;
      this.bitData = bitData;
      if (numChars < 0) throw new RangeError("Invalid argument");
      this.bitData = bitData.slice();
    }
    getData() {
      return this.bitData.slice();
    }
    static getTotalBits(segs, version) {
      let result = 0;
      for (const seg of segs) {
        const ccbits = seg.mode.numCharCountBits(version);
        if (seg.numChars >= 1 << ccbits) return Infinity;
        result += 4 + ccbits + seg.bitData.length;
      }
      return result;
    }
    static toUtf8ByteArray(str) {
      str = encodeURI(str);
      const result = [];
      for (let i = 0; i < str.length; i++) if (str.charAt(i) !== "%") result.push(str.charCodeAt(i));
      else {
        result.push(Number.parseInt(str.substr(i + 1, 2), 16));
        i += 2;
      }
      return result;
    }
  };
  _QrSegment.NUMERIC_REGEX = /^[0-9]*$/;
  _QrSegment.ALPHANUMERIC_REGEX = /^[A-Z0-9 $%*+./:-]*$/;
  _QrSegment.ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
  let QrSegment = _QrSegment;
  _qrcodegen.QrSegment = QrSegment;
})(qrcodegen || (qrcodegen = {}));
(function(_qrcodegen2) {
  let QrCode;
  (function(_QrCode) {
    const _Ecc = class _Ecc {
      constructor(ordinal, formatBits) {
        this.ordinal = ordinal;
        this.formatBits = formatBits;
      }
    };
    _Ecc.LOW = new _Ecc(0, 1);
    _Ecc.MEDIUM = new _Ecc(1, 0);
    _Ecc.QUARTILE = new _Ecc(2, 3);
    _Ecc.HIGH = new _Ecc(3, 2);
    let Ecc = _Ecc;
    _QrCode.Ecc = Ecc;
  })(QrCode || (QrCode = _qrcodegen2.QrCode || (_qrcodegen2.QrCode = {})));
})(qrcodegen || (qrcodegen = {}));
(function(_qrcodegen3) {
  let QrSegment;
  (function(_QrSegment) {
    const _Mode = class _Mode {
      constructor(modeBits, numBitsCharCount) {
        this.modeBits = modeBits;
        this.numBitsCharCount = numBitsCharCount;
      }
      numCharCountBits(ver) {
        return this.numBitsCharCount[Math.floor((ver + 7) / 17)];
      }
    };
    _Mode.NUMERIC = new _Mode(1, [10, 12, 14]);
    _Mode.ALPHANUMERIC = new _Mode(2, [9, 11, 13]);
    _Mode.BYTE = new _Mode(4, [8, 16, 16]);
    _Mode.KANJI = new _Mode(8, [8, 10, 12]);
    _Mode.ECI = new _Mode(7, [0, 0, 0]);
    let Mode = _Mode;
    _QrSegment.Mode = Mode;
  })(QrSegment || (QrSegment = _qrcodegen3.QrSegment || (_qrcodegen3.QrSegment = {})));
})(qrcodegen || (qrcodegen = {}));
var qrcodegen_default = qrcodegen;
var index_cssr_default = c([cB("qr-code", `
 background: #fff;
 border-radius: var(--n-border-radius);
 display: inline-flex;
 `)]);
const ERROR_CORRECTION_LEVEL = {
  L: qrcodegen_default.QrCode.Ecc.LOW,
  M: qrcodegen_default.QrCode.Ecc.MEDIUM,
  Q: qrcodegen_default.QrCode.Ecc.QUARTILE,
  H: qrcodegen_default.QrCode.Ecc.HIGH
};
const qrCodeProps = __spreadProps(__spreadValues({}, useTheme.props), {
  value: String,
  color: {
    type: String,
    default: "#000"
  },
  backgroundColor: {
    type: String,
    default: "#FFF"
  },
  iconSrc: String,
  iconSize: {
    type: Number,
    default: 40
  },
  iconBackgroundColor: {
    type: String,
    default: "#FFF"
  },
  iconBorderRadius: {
    type: Number,
    default: 4
  },
  size: {
    type: Number,
    default: 100
  },
  padding: {
    type: [Number, String],
    default: 12
  },
  errorCorrectionLevel: {
    type: String,
    default: "M"
  },
  type: {
    type: String,
    default: "canvas"
  }
});
const UPSCALE_RATIO = 2;
var QrCode_default = defineComponent({
  name: "QrCode",
  props: qrCodeProps,
  setup(props) {
    const {
      mergedClsPrefixRef,
      inlineThemeDisabled
    } = useConfig(props);
    const themeRef = useTheme("QrCode", "-qr-code", index_cssr_default, themeLight, props, mergedClsPrefixRef);
    const cssVarsRef = computed(() => {
      return {
        "--n-border-radius": themeRef.value.self.borderRadius
      };
    });
    const themeClassHandle = inlineThemeDisabled ? useThemeClass("qr-code", void 0, cssVarsRef, props) : void 0;
    const canvasRef = ref();
    const qr = computed(() => {
      var _a;
      const errorCorrectionLevel = ERROR_CORRECTION_LEVEL[props.errorCorrectionLevel];
      return qrcodegen_default.QrCode.encodeText((_a = props.value) != null ? _a : "-", errorCorrectionLevel);
    });
    onMounted(() => {
      const imageLoadedTrigger = ref(0);
      let loadedIcon = null;
      watchEffect(() => {
        if (props.type === "svg") return;
        imageLoadedTrigger.value;
        drawCanvas(qr.value, props.size, props.color, props.backgroundColor, loadedIcon ? {
          icon: loadedIcon,
          iconBorderRadius: props.iconBorderRadius,
          iconSize: props.iconSize,
          iconBackgroundColor: props.iconBackgroundColor
        } : null);
      });
      watchEffect(() => {
        if (props.type === "svg") return;
        const {
          iconSrc
        } = props;
        if (iconSrc) {
          let aborted = false;
          const img = new Image();
          img.src = iconSrc;
          img.onload = () => {
            if (aborted) return;
            loadedIcon = img;
            imageLoadedTrigger.value++;
          };
          return () => {
            aborted = true;
          };
        }
      });
    });
    function drawCanvas(qr2, size, foregroundColor, backgroundColor, iconConfig) {
      const canvas = canvasRef.value;
      if (!canvas) return;
      const canvasWidth = size * UPSCALE_RATIO;
      const scale = canvasWidth / qr2.size;
      canvas.width = canvasWidth;
      canvas.height = canvasWidth;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < qr2.size; y++) for (let x = 0; x < qr2.size; x++) {
        ctx.fillStyle = qr2.getModule(x, y) ? foregroundColor : backgroundColor;
        const startX = Math.floor(x * scale);
        const endX = Math.ceil((x + 1) * scale);
        const startY = Math.floor(y * scale);
        const endY = Math.ceil((y + 1) * scale);
        ctx.fillRect(startX, startY, endX - startX, endY - startY);
      }
      if (iconConfig) {
        const {
          icon,
          iconBackgroundColor,
          iconBorderRadius,
          iconSize
        } = iconConfig;
        const finalIconSize = iconSize * UPSCALE_RATIO;
        const centerX = (canvas.width - finalIconSize) / 2;
        const centerY = (canvas.height - finalIconSize) / 2;
        ctx.fillStyle = iconBackgroundColor;
        ctx.beginPath();
        ctx.roundRect(centerX, centerY, finalIconSize, finalIconSize, iconBorderRadius * UPSCALE_RATIO);
        ctx.fill();
        const aspectRatio = icon.width / icon.height;
        const scaledWidth = aspectRatio >= 1 ? finalIconSize : finalIconSize * aspectRatio;
        const scaledHeight = aspectRatio <= 1 ? finalIconSize : finalIconSize / aspectRatio;
        const left = centerX + (finalIconSize - scaledWidth) / 2;
        const top = centerY + (finalIconSize - scaledHeight) / 2;
        ctx.drawImage(icon, left, top, scaledWidth, scaledHeight);
      }
    }
    function generatePath(modules, margin = 0) {
      const ops = [];
      modules.forEach((row, y) => {
        let start = null;
        row.forEach((cell, x) => {
          if (!cell && start !== null) {
            ops.push(`M${start + margin} ${y + margin}h${x - start}v1H${start + margin}z`);
            start = null;
            return;
          }
          if (x === row.length - 1) {
            if (!cell) return;
            if (start === null) ops.push(`M${x + margin},${y + margin} h1v1H${x + margin}z`);
            else ops.push(`M${start + margin},${y + margin} h${x + 1 - start}v1H${start + margin}z`);
            return;
          }
          if (cell && start === null) start = x;
        });
      });
      return ops.join("");
    }
    function svgInfo(qr2, size, iconConfig) {
      const cells = qr2.getModules();
      const numCells = cells.length;
      const cellsToDraw = cells;
      let svgInnerHtml = "";
      const path1Html = `<path fill="transparent" d="M0,0 h${numCells}v${numCells}H0z" shape-rendering="crispEdges"></path>`;
      const path2Html = `<path fill="${props.color}" d="${generatePath(cellsToDraw, 0)}" shape-rendering="crispEdges"></path>`;
      let iconHtml = "";
      if (iconConfig) {
        const {
          iconSrc,
          iconSize
        } = iconConfig;
        const defaultSize = Math.floor(size * 0.1);
        const scale = numCells / size;
        const h = (iconSize || defaultSize) * scale;
        const w = (iconSize || defaultSize) * scale;
        const x = cells.length / 2 - w / 2;
        const y = cells.length / 2 - h / 2;
        iconHtml += `<image href="${iconSrc}" width="${w}" height="${h}" x="${x}" y="${y}" preserveAspectRatio="none"></image>`;
      }
      svgInnerHtml += path1Html;
      svgInnerHtml += path2Html;
      svgInnerHtml += iconHtml;
      return {
        innerHtml: svgInnerHtml,
        numCells
      };
    }
    const svgInfoRef = computed(() => svgInfo(qr.value, props.size, props.iconSrc ? {
      iconSrc: props.iconSrc,
      iconBorderRadius: props.iconBorderRadius,
      iconSize: props.iconSize,
      iconBackgroundColor: props.iconBackgroundColor
    } : null));
    return {
      canvasRef,
      mergedClsPrefix: mergedClsPrefixRef,
      cssVars: inlineThemeDisabled ? void 0 : cssVarsRef,
      themeClass: themeClassHandle == null ? void 0 : themeClassHandle.themeClass,
      svgInfo: svgInfoRef
    };
  },
  render() {
    const {
      mergedClsPrefix,
      backgroundColor,
      padding,
      cssVars,
      themeClass,
      size,
      type
    } = this;
    return openBlock(), createElementBlock("div", {
      class: normalizeClass$1([`${mergedClsPrefix}-qr-code`, themeClass]),
      style: normalizeStyle(__spreadValues({
        padding: typeof padding === "number" ? `${padding}px` : padding,
        backgroundColor,
        width: `${size}px`,
        height: `${size}px`
      }, cssVars))
    }, [type === "canvas" ? (openBlock(), createElementBlock("canvas", {
      key: 0,
      ref: "canvasRef",
      style: normalizeStyle({
        width: `${size}px`,
        height: `${size}px`
      })
    }, null, 4)) : (openBlock(), createElementBlock("svg", {
      key: 1,
      height: size,
      width: size,
      viewBox: `0 0 ${this.svgInfo.numCells} ${this.svgInfo.numCells}`,
      role: "img",
      innerHTML: this.svgInfo.innerHtml
    }, null, 8, ["height", "width", "viewBox", "innerHTML"]))], 6);
  }
});
const _hoisted_1$3 = {
  viewBox: "0 0 24 24",
  width: "1.2em",
  height: "1.2em"
};
function render$2(_ctx, _cache) {
  return openBlock(), createElementBlock("svg", _hoisted_1$3, [..._cache[0] || (_cache[0] = [
    createBaseVNode("g", {
      fill: "none",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": "1.5"
    }, [
      createBaseVNode("path", { d: "M22 13.49c-.275 4.243-3.613 7.622-7.805 7.9c-1.43.095-2.923.095-4.35 0a4.9 4.9 0 0 1-1.488-.339c-.513-.21-.77-.316-.9-.3c-.131.016-.32.155-.699.433c-.667.492-1.508.844-2.755.814c-.63-.015-.945-.023-1.086-.263s.034-.572.386-1.237c.487-.922.796-1.978.328-2.824c-.806-1.207-1.49-2.638-1.59-4.183a20 20 0 0 1 0-2.52c.274-4.243 3.613-7.622 7.804-7.9a33 33 0 0 1 2.676-.067M8.5 15h7m-7-5H12" }),
      createBaseVNode("path", { d: "M16.737 5.176v-1.39c0-.206.009-.414.083-.606c.195-.51.715-1.18 1.66-1.18c.944 0 1.484.67 1.68 1.18c.073.192.082.4.082.605v1.39m-3.435 5.823h3.386c.997 0 1.805-.806 1.805-1.801V7.196c0-.995-.808-1.802-1.805-1.802h-3.386c-.997 0-1.805.807-1.805 1.802v2c0 .996.808 1.802 1.805 1.802" })
    ], -1)
  ])]);
}
const __unplugin_components_7 = markRaw({ name: "hugeicons-message-lock01", render: render$2 });
const _hoisted_1$2 = {
  viewBox: "0 0 24 24",
  width: "1.2em",
  height: "1.2em"
};
function render$1(_ctx, _cache) {
  return openBlock(), createElementBlock("svg", _hoisted_1$2, [..._cache[0] || (_cache[0] = [
    createBaseVNode("g", {
      fill: "none",
      stroke: "currentColor"
    }, [
      createBaseVNode("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M14.491 15.5h.009m-5 0h.009"
      }),
      createBaseVNode("path", {
        "stroke-width": "1.5",
        d: "M4.268 18.845c.225 1.67 1.608 2.979 3.292 3.056c1.416.065 2.855.099 4.44.099s3.024-.034 4.44-.1c1.684-.076 3.067-1.385 3.292-3.055c.147-1.09.268-2.207.268-3.345s-.121-2.255-.268-3.345c-.225-1.67-1.608-2.979-3.292-3.056A95 95 0 0 0 12 9c-1.585 0-3.024.034-4.44.1c-1.684.076-3.067 1.385-3.292 3.055C4.12 13.245 4 14.362 4 15.5s.121 2.255.268 3.345Z"
      }),
      createBaseVNode("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "1.5",
        d: "M7.5 9V6.5a4.5 4.5 0 0 1 9 0V9"
      })
    ], -1)
  ])]);
}
const __unplugin_components_6 = markRaw({ name: "hugeicons-square-lock-password", render: render$1 });
const _hoisted_1$1 = {
  viewBox: "0 0 24 24",
  width: "1.2em",
  height: "1.2em"
};
function render(_ctx, _cache) {
  return openBlock(), createElementBlock("svg", _hoisted_1$1, [..._cache[0] || (_cache[0] = [
    createBaseVNode("g", {
      fill: "none",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }, [
      createBaseVNode("path", {
        "stroke-width": "2",
        d: "M12 19h.01"
      }),
      createBaseVNode("path", {
        "stroke-width": "1.5",
        d: "M13.5 2h-3c-2.357 0-3.536 0-4.268.732S5.5 4.643 5.5 7v10c0 2.357 0 3.535.732 4.268S8.143 22 10.5 22h3c2.357 0 3.535 0 4.268-.732c.732-.733.732-1.911.732-4.268V7c0-2.357 0-3.536-.732-4.268C17.035 2 15.857 2 13.5 2"
      })
    ], -1)
  ])]);
}
const __unplugin_components_3 = markRaw({ name: "hugeicons-smart-phone01", render });
const _hoisted_1 = { class: "login-container" };
const _hoisted_2 = {
  key: 0,
  style: { "white-space": "pre-wrap" },
  class: "overflow-y-auto max-h-300px"
};
const _hoisted_3 = {
  key: 1,
  style: { "white-space": "pre-wrap" },
  class: "overflow-y-auto max-h-300px"
};
const _hoisted_4 = { class: "login card" };
const _hoisted_5 = { class: "login-row-qr" };
const _hoisted_6 = { class: "login-qr" };
const _hoisted_7 = {
  key: 1,
  style: { "text-align": "center" },
  class: "text3"
};
const _hoisted_8 = {
  key: 2,
  class: "text2"
};
const _hoisted_9 = { class: "login-row-passwd" };
const _hoisted_10 = { class: "login-passwd" };
const _hoisted_11 = { class: "login-input-container" };
const _hoisted_12 = { class: "login-input-container" };
const _sfc_main = {
  __name: "login",
  setup(__props) {
    let themeStore = useThemeStore();
    let userStore = useUserStore();
    let router = useRouter();
    let qrcode = ref("");
    let qrStatus = ref("等待扫码");
    let check;
    let name = ref("");
    let key = ref("");
    let currentMethod = ref("sms");
    let isApp = ref(false);
    if (window == null ? void 0 : window.isElectron) {
      isApp.value = true;
    }
    onMounted(() => {
      createQRcode();
    });
    onBeforeUnmount(() => {
      clearInterval(check);
    });
    function openOfficialLogin() {
      window.open("https://music.163.com/");
    }
    function getCookieAndLogin() {
      return __async(this, null, function* () {
        if (window == null ? void 0 : window.isElectron) {
          let ck = yield window.api.getCookie();
          if (ck) {
            success("cookie获取成功，已登录");
            userStore.updateByCookie(ck);
          } else {
            error("cookie获取失败：官方页未登录");
          }
        }
      });
    }
    function createQRcode() {
      return __async(this, null, function* () {
        let key2 = yield loginQrKey();
        key2 = key2.data.data.unikey;
        let qr = yield loginQrCreate(key2);
        qrStatus.value = "等待扫码";
        qrcode.value = qr.data.data.qrurl;
        check = setInterval(() => {
          loginQrCheck(key2).then((res) => {
            if (res.data.code == 800) {
              clearInterval(check);
              qrStatus.value = "二维码已失效";
              createQRcode();
            }
            if (res.data.code == 801) {
              qrStatus.value = "等待扫码";
            }
            if (res.data.code == 802) {
              qrStatus.value = "正在授权";
            }
            if (res.data.code == 803) {
              qrStatus.value = "授权成功";
              clearInterval(check);
              afterLogin(res.data.cookie);
            }
          });
        }, 3e3);
      });
    }
    function login2() {
      return __async(this, null, function* () {
        var _a, _b, _c;
        if (name.value.length != 11) {
          error("请输入十一位国内号码");
          return;
        }
        if (key.value == "") {
          return;
        }
        let res;
        if (currentMethod.value == "sms") {
          res = yield verifyCaptcha(name.value, key.value);
          if (((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.code) != 200) {
            console.log(res);
            error(JSON.stringify((_b = res == null ? void 0 : res.data) != null ? _b : res));
            return;
          }
          res = yield loginWithPhone(name.value, null, key.value);
        }
        if (currentMethod.value == "passwd") {
          res = yield loginWithPhone(name.value, key.value);
        }
        if (((_c = res.data) == null ? void 0 : _c.code) == 200) {
          afterLogin(res.data.cookie);
        } else {
          error(JSON.stringify(res.data));
        }
      });
    }
    function sendCaptcha$1() {
      return __async(this, null, function* () {
        if (name.value.length != 11) {
          error("请输入十一位国内号码");
          return;
        }
        let res;
        res = yield sendCaptcha(name.value);
        if (res.data.code == 200) {
          success(res.data.message);
        } else {
          error(JSON.stringify(res.data));
        }
      });
    }
    function afterLogin(cookie) {
      return __async(this, null, function* () {
        success("登陆成功~");
        userStore.updateByCookie(cookie);
        router.push({ "name": "account" });
      });
    }
    return (_ctx, _cache) => {
      const _component_n_button = Button;
      const _component_n_space = Space_default;
      const _component_n_card = Card_default;
      const _component_i_hugeicons_smart_phone_01 = __unplugin_components_3;
      const _component_n_icon = NIcon;
      const _component_n_input = Input_default;
      const _component_i_hugeicons_square_lock_password = __unplugin_components_6;
      const _component_i_hugeicons_message_lock_01 = __unplugin_components_7;
      const _component_n_divider = Divider_default;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_component_n_card, {
          class: "card",
          title: `若内置登录不能正常使用：备用方案`,
          bordered: false,
          size: "huge",
          role: "dialog",
          "aria-modal": "true"
        }, {
          footer: withCtx(() => [
            createVNode(_component_n_space, null, {
              default: withCtx(() => [
                createVNode(_component_n_button, {
                  type: "primary",
                  onClick: openOfficialLogin
                }, {
                  default: withCtx(() => [..._cache[5] || (_cache[5] = [
                    createTextVNode("前往官方登录", -1)
                  ])]),
                  _: 1
                }),
                unref(isApp) ? (openBlock(), createBlock(_component_n_button, {
                  key: 0,
                  secondary: "",
                  onClick: getCookieAndLogin
                }, {
                  default: withCtx(() => [..._cache[6] || (_cache[6] = [
                    createTextVNode("直接登录(若已在官方登陆)", -1)
                  ])]),
                  _: 1
                })) : createCommentVNode("", true)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            unref(isApp) ? (openBlock(), createElementBlock("div", _hoisted_2, " 在客户端中，可通过前往官方页面登录以实现自动抓取cookie登录 ")) : (openBlock(), createElementBlock("div", _hoisted_3, [..._cache[4] || (_cache[4] = [
              createTextVNode(" 您当前为网页版，需自行在官方页面抓取cookie后，在设置页面输入以登录 ", -1),
              createBaseVNode("br", null, null, -1),
              createBaseVNode("br", null, null, -1),
              createTextVNode(" 或者下载客户端自动抓取并登录 ", -1),
              createBaseVNode("a", {
                class: "text3",
                href: "https://github.com/xwzkj/cheesemusic",
                target: "_blank"
              }, "前往GitHub下载", -1)
            ])]))
          ]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_4, [
          createBaseVNode("div", _hoisted_5, [
            createBaseVNode("div", _hoisted_6, [
              unref(qrcode) != "" ? (openBlock(), createBlock(unref(QrCode_default), {
                key: 0,
                value: unref(qrcode),
                size: 200,
                "background-color": "rgba(255,255,255,0)",
                color: unref(themeStore).mainColors[9]
              }, null, 8, ["value", "color"])) : createCommentVNode("", true),
              unref(qrcode) == "" ? (openBlock(), createElementBlock("span", _hoisted_7, [..._cache[7] || (_cache[7] = [
                createTextVNode("等待生成二维码", -1),
                createBaseVNode("br", null, null, -1),
                createTextVNode("若长时间未生成 大概是炸了", -1)
              ])])) : createCommentVNode("", true),
              unref(qrcode) != "" ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(unref(qrStatus)), 1)) : createCommentVNode("", true)
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            createBaseVNode("div", _hoisted_10, [
              _cache[11] || (_cache[11] = createBaseVNode("div", { style: { "width": "100%" } }, [
                createBaseVNode("div", {
                  style: { "font-size": "1.5rem" },
                  class: "text1"
                }, "登录"),
                createBaseVNode("div", {
                  style: { "font-size": "1rem" },
                  class: "text2"
                }, "使用云音乐账号")
              ], -1)),
              createBaseVNode("div", _hoisted_11, [
                createVNode(_component_n_input, {
                  value: unref(name),
                  "onUpdate:value": _cache[0] || (_cache[0] = ($event) => isRef(name) ? name.value = $event : name = $event),
                  class: "login-input",
                  clearable: true,
                  placeholder: "请输入手机号"
                }, {
                  prefix: withCtx(() => [
                    createVNode(_component_n_icon, { size: "1.2rem" }, {
                      default: withCtx(() => [
                        createVNode(_component_i_hugeicons_smart_phone_01)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["value"])
              ]),
              createBaseVNode("div", _hoisted_12, [
                createVNode(_component_n_input, {
                  value: unref(key),
                  "onUpdate:value": _cache[1] || (_cache[1] = ($event) => isRef(key) ? key.value = $event : key = $event),
                  class: "login-input",
                  type: unref(currentMethod) == "passwd" ? "password" : "text",
                  placeholder: unref(currentMethod) == "passwd" ? "请输入密码" : "请输入验证码"
                }, {
                  prefix: withCtx(() => [
                    createVNode(_component_n_icon, { size: "1.2rem" }, {
                      default: withCtx(() => [
                        withDirectives(createVNode(_component_i_hugeicons_square_lock_password, null, null, 512), [
                          [vShow, unref(currentMethod) == "passwd"]
                        ]),
                        withDirectives(createVNode(_component_i_hugeicons_message_lock_01, null, null, 512), [
                          [vShow, unref(currentMethod) == "sms"]
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["value", "type", "placeholder"]),
                withDirectives(createVNode(_component_n_button, { onClick: sendCaptcha$1 }, {
                  default: withCtx(() => [..._cache[8] || (_cache[8] = [
                    createTextVNode("获取验证码", -1)
                  ])]),
                  _: 1
                }, 512), [
                  [vShow, unref(currentMethod) == "sms"]
                ])
              ]),
              createVNode(_component_n_button, {
                style: { "width": "100%" },
                onClick: login2
              }, {
                default: withCtx(() => [..._cache[9] || (_cache[9] = [
                  createTextVNode("登录", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_n_divider, { class: "login-divider" }, {
                default: withCtx(() => [..._cache[10] || (_cache[10] = [
                  createTextVNode("或者", -1)
                ])]),
                _: 1
              }),
              createBaseVNode("div", null, [
                withDirectives(createVNode(_component_n_icon, {
                  size: "1.5rem",
                  class: "login-icon login-method-icon",
                  onClick: _cache[2] || (_cache[2] = ($event) => {
                    isRef(currentMethod) ? currentMethod.value = "passwd" : currentMethod = "passwd";
                    isRef(key) ? key.value = "" : key = "";
                  })
                }, {
                  default: withCtx(() => [
                    createVNode(_component_i_hugeicons_square_lock_password)
                  ]),
                  _: 1
                }, 512), [
                  [vShow, unref(currentMethod) != "passwd"]
                ]),
                withDirectives(createVNode(_component_n_icon, {
                  size: "1.5rem",
                  class: "login-icon login-method-icon",
                  onClick: _cache[3] || (_cache[3] = ($event) => {
                    isRef(currentMethod) ? currentMethod.value = "sms" : currentMethod = "sms";
                    isRef(key) ? key.value = "" : key = "";
                  })
                }, {
                  default: withCtx(() => [
                    createVNode(_component_i_hugeicons_message_lock_01)
                  ]),
                  _: 1
                }, 512), [
                  [vShow, unref(currentMethod) != "sms"]
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
const login = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b56965cd"]]);
export {
  login as default
};
