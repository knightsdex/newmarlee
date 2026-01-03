(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [27648],
  {
    /***/ 4265: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var WIc = __webpack_require__(296713),
          J6 = WIc.jsx,
          XIc = WIc.jsxs;
        var YIc = __webpack_require__(270531).PA;
        __webpack_require__(978109);
        var bJc, $Ic, aJc, ZIc;
        bJc = YIc(({ element: a, Dn: b, uqb: c, Yi: d }) => {
          const e = b.id,
            f = b.name,
            g = b.role;
          var h = b.description;
          b = __c.Xx(Object.values(b.state), Object.values(h));
          b = __c.Wx(b);
          const k = a.C,
            l = k.layout.rows.toArray();
          a = k.layout.direction === 2 ? "rtl" : "ltr";
          h = __c.Mn(k);
          const m = __c.Ln(k),
            n = __c.Nn(k);
          return XIc("table", {
            id: e,
            role: g,
            dir: a,
            className: "_pFsfA",
            ...b,
            children: [
              f && J6("caption", { children: f }),
              J6(ZIc, {}),
              J6("tbody", {
                children: h.map((p, q) =>
                  J6(
                    "tr",
                    {
                      children: p.map((r, t) =>
                        J6(
                          $Ic,
                          {
                            table: k,
                            yg: r?.yg,
                            Eqb: m,
                            Vnb: c,
                            rowIndex: q,
                            Arb: t,
                            children: (w, v, x) =>
                              J6(aJc, {
                                element: w,
                                rowSpan: v.rows.length,
                                colSpan: v.columns.length,
                                Dn: x,
                                Yi: d,
                              }),
                          },
                          n(q, t)
                        )
                      ),
                    },
                    k.layout.rows.Jp(l[q])
                  )
                ),
              }),
            ],
          });
        });
        $Ic = ({
          table: a,
          yg: b,
          Eqb: c,
          Vnb: d,
          rowIndex: e,
          Arb: f,
          children: g,
        }) => {
          c = (a = b != null && a.cells.get(b)) && c.get(a);
          b = b && d.get(b);
          e = c && c.rows[0] === e && c.columns[0] === f;
          return b && e ? g(a, c, b) : null;
        };
        aJc = YIc(({ element: a, rowSpan: b, colSpan: c, Dn: d, Yi: e }) => {
          a = a.content.text;
          const f = a.stream.isEmpty,
            g = d.id;
          d = __c.Wx(d.description.color);
          return J6("td", {
            id: g,
            rowSpan: b,
            colSpan: c,
            ...d,
            children: f ? __c.J("ecweuA") : J6(e, { text: a }),
          });
        });
        ZIc = () => J6("thead", {});
        __c.e5b = { cnb: bJc };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/af9c92b07134c652.js.map
