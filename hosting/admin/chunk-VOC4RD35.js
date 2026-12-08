import {
  findClosestIonContent,
  scrollToTop
} from "./chunk-BJCYSWDP.js";
import {
  componentOnReady
} from "./chunk-UOSJQV36.js";
import "./chunk-KD7SVZKO.js";
import {
  readTask,
  writeTask
} from "./chunk-NFWBV43W.js";
import {
  __async
} from "./chunk-VKXDQDEG.js";

// node_modules/@ionic/core/dist/esm/status-tap-T9c8H-no.js
var startStatusTap = () => {
  const win = window;
  win.addEventListener("statusTap", () => {
    readTask(() => {
      const width = win.innerWidth;
      const height = win.innerHeight;
      const el = document.elementFromPoint(width / 2, height / 2);
      if (!el) {
        return;
      }
      const contentEl = findClosestIonContent(el);
      if (contentEl) {
        new Promise((resolve) => componentOnReady(contentEl, resolve)).then(() => {
          writeTask(() => __async(null, null, function* () {
            contentEl.style.setProperty("--overflow", "hidden");
            yield scrollToTop(contentEl, 300);
            contentEl.style.removeProperty("--overflow");
          }));
        });
      }
    });
  });
};
export {
  startStatusTap
};
/*! Bundled license information:

@ionic/core/dist/esm/status-tap-T9c8H-no.js:
  (*!
   * (C) Ionic http://ionicframework.com - MIT License
   *)
*/
//# sourceMappingURL=chunk-VOC4RD35.js.map
