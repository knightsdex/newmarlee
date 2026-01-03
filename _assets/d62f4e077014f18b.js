(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [22869],
  {
    /***/ 263640: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var yFc = function (a) {
            if (!a) return "";
            a = a.filter((b) => !!b);
            return a.length > 0 ? a.join(" ") : "";
          },
          zFc = __webpack_require__(296713),
          Y5 = zFc.jsx,
          AFc = zFc.jsxs;
        var BFc = __webpack_require__(270531).PA;
        var Z5 = __webpack_require__(978109).useId;
        var EFc, CFc, DFc;
        EFc = BFc(({ element: a, Dn: b, Yi: c }) =>
          Y5(b.role === "img" ? CFc : DFc, { element: a, Dn: b, Yi: c })
        );
        CFc = BFc(({ Dn: a }) => {
          const b = a.id,
            c = a.role,
            d = a.YG,
            e = a.name;
          a = __c.Wx(__c.Xx(Object.values({ ...a.state, ...a.description })));
          return Y5("div", {
            id: b,
            role: c,
            className: "_pFsfA",
            "aria-roledescription": d,
            "aria-label": e,
            ...a,
          });
        });
        DFc = BFc(({ element: a, Dn: b, Yi: c }) => {
          const d = Z5(),
            e = Z5(),
            f = Z5(),
            g = Z5(),
            h = b.id,
            k = b.role,
            l = b.YG;
          var m = b.description;
          b = b.state;
          a = a.C.lb.first()?.text;
          const n = m.hE,
            p = m.vC,
            q = yFc([n ? d : void 0, g, p ? e : void 0]);
          m = { color: m.color, nYa: m.nYa, weight: m.weight };
          return Y5("div", {
            id: h,
            role: k,
            className: "_pFsfA",
            "aria-roledescription": l,
            "aria-describedby": q,
            "aria-labelledby": f,
            children: AFc("div", {
              role: "caption",
              children: [
                n && Y5("span", { id: d, children: n }),
                a && Y5("div", { id: f, children: Y5(c, { text: a }) }),
                p && Y5("span", { id: e, children: p }),
                Y5("div", {
                  id: g,
                  children: Y5("p", {
                    children: __c.Xx(Object.values({ ...b, ...m })),
                  }),
                }),
              ],
            }),
          });
        });
        __c.sMa = { Vlb: EFc };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/d62f4e077014f18b.js.map
