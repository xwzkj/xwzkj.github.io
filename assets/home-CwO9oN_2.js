import { i as itemCardList } from "./itemCardList-CCFOvqoy.js";
import { u as useUserStore, g as getPersonalizedPlaylist } from "./index-DRSw_6hT.js";
import { aV as _export_sfc, o as openBlock, c as createElementBlock, a as createBaseVNode, f as createVNode, b as unref, r as ref } from "./font-CdyFGSr8.js";
import "./Ellipsis-DXh2BtG9.js";
const _hoisted_1 = { id: "home" };
const _sfc_main = {
  __name: "home",
  setup(__props) {
    let userStore = useUserStore();
    let personalizedPlaylist = ref({ result: [] });
    getPersonalizedPlaylist().then((res) => {
      personalizedPlaylist.value = res.data;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[0] || (_cache[0] = createBaseVNode("div", { class: "home-sub-title" }, "精选歌单", -1)),
        createVNode(unref(itemCardList), {
          data: unref(personalizedPlaylist).result,
          needDaily: unref(userStore).isLogin
        }, null, 8, ["data", "needDaily"])
      ]);
    };
  }
};
const home = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ed139fbc"]]);
export {
  home as default
};
