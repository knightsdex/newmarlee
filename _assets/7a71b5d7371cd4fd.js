(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [16476],
  {
    /***/ 39757: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var zGc = __webpack_require__(296713),
          e6 = zGc.jsx,
          AGc = zGc.jsxs;
        var BGc = __webpack_require__(270531).PA;
        var CGc = __webpack_require__(978109).useId;
        var FGc, DGc, EGc;
        FGc = BGc(({ element: a, Dn: b, Yi: c }) =>
          e6(b.role === "img" ? DGc : EGc, { element: a, Dn: b, Yi: c })
        );
        DGc = BGc(({ Dn: a }) => {
          const b = a.id,
            c = a.role,
            d = a.YG,
            e = a.name;
          a = __c.Wx(
            Object.values(a.description)
              .filter((f) => !!f)
              .join(", ")
          );
          return e6("div", {
            id: b,
            role: c,
            className: "_pFsfA",
            "aria-roledescription": d,
            "aria-label": e,
            ...a,
          });
        });
        EGc = BGc(({ element: a, Dn: b, Yi: c }) => {
          const d = CGc(),
            e = CGc(),
            f = b.id,
            g = b.role,
            h = b.YG,
            k = b.state;
          b = b.description;
          a = a.C.lb.first()?.text;
          return e6("div", {
            id: f,
            role: g,
            className: "_pFsfA",
            "aria-roledescription": h,
            "aria-labelledby": d ? d : "",
            "aria-describedby": e,
            children: AGc("div", {
              role: "caption",
              children: [
                a && e6("div", { id: d, children: e6(c, { text: a }) }),
                e6("div", {
                  id: e,
                  children: Object.values({ ...k, ...b })
                    .filter((l) => !!l)
                    .join(", "),
                }),
              ],
            }),
          });
        });
        __c.RPa = { Lmb: FGc };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/7a71b5d7371cd4fd.js.map
