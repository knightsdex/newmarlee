(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [20716],
  {
    /***/ 755775: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(471642);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var G2 = __c.G2;
        var pJc = function (a, b, c = 1) {
            b = Math.min(a.weight, b);
            if (b !== 0) {
              a: {
                var d = a.Cc;
                if (d.length > 0) {
                  if (d[0] === 1) {
                    d = "dotted";
                    break a;
                  }
                  if (d[0] > 1) {
                    d = "dashed";
                    break a;
                  }
                }
                d = "solid";
              }
              return {
                borderWidth: `${b * c}px`,
                borderStyle: d,
                borderColor:
                  a.color ??
                  a.fill.color ??
                  a.fill.cb.ref?.Wh[0]?.color ??
                  "transparent",
              };
            }
          },
          qJc = function (a) {
            if (a.color) return { backgroundColor: a.color };
            if (a.cb.ref && a.cb.ref.type === "linear")
              return {
                backgroundColor: a.cb.ref?.Wh[0]?.color,
                background: `linear-gradient(${
                  a.cb.ref.rotation
                }deg, ${a.cb.ref?.Wh.map((b) => `${b.color}`).join(",")})`,
              };
            if (a.cb.ref && a.cb.ref.type === "radial") {
              const b = a.cb.ref.center.left,
                c = a.cb.ref.center.top,
                d = a.cb.ref?.Wh.map((e) => `${e.color}`).join(",");
              return {
                backgroundColor: a.cb.ref?.Wh[0]?.color,
                background: `radial-gradient(circle at ${`${Math.round(
                  b * 100
                )}%`} ${`${Math.round(c * 100)}%`}, ${d})`,
              };
            }
            return {};
          },
          rJc = __webpack_require__(296713),
          K6 = rJc.jsx,
          sJc = rJc.jsxs;
        __webpack_require__(186901);
        var tJc = __webpack_require__(270531).PA;
        __webpack_require__(978109);
        var uJc = new RegExp(
            /^mailto:(?!$|\/\/$)\S+$|^(https?|ftp|tel|sms|shortcuts):(\/\/|[^/])[^ ]+(\/|$)|^[^: ]+(\/|$)|^[\w.]+:\d+(\/|$)/i
          ),
          vJc = __c.U1({
            C: __c.G1({
              label: G2.jk(1, "Richtext2"),
              link: G2.wy(2, uJc),
              background: G2.jk(3, "Fill"),
              V: G2.bG(4, { min: 0, max: 100 }),
              border: G2.N9a(5, "Stroke"),
            }),
          });
        var wJc = __c.S1()((a) => ({
          createDefault(b) {
            var c = a.kka?.K0b ?? __c.Of.qc["font-family"];
            c = {
              ...(b?.attrs ?? {}),
              "font-family": b?.attrs?.["font-family"] ?? c,
              "font-size": b?.attrs?.["font-size"] ?? 20,
              color: b?.attrs?.color ?? "#ffffff",
              "text-align": b?.attrs?.["text-align"] ?? "center",
            };
            return {
              data: {
                C: {
                  label: {
                    ...__c.bG,
                    stream: __c.Jg.Gb()
                      .attrs(c)
                      .pb(b?.label ?? __c.J("4sGMlw"))
                      .pb("\n")
                      .build(),
                  },
                  link: b?.link,
                  background: b?.background ?? { ...__c.CD, color: "#0ba84a" },
                  V: b?.V ?? 25,
                  border: b?.border,
                },
                document: {},
              },
              S: b?.S ?? { width: 300, height: 50 },
            };
          },
        }));
        var xJc = __c.uc("7f461eea", !1),
          yJc = __c.nw()(() => ({
            metadata: { type: "button", name: __c.J("xdElgQ") },
            C: __c.mw(
              tJc(({ data: { C: a }, jg: b }) =>
                K6(b.Xva, {
                  link: xJc ? a.link : void 0,
                  children: sJc("div", {
                    className: "_2Z_Fmg",
                    children: [
                      K6("div", {
                        className: "_0mvZOQ",
                        style: {
                          borderRadius: `${a.V}px`,
                          border: a.border.ref
                            ? `solid ${a.border.ref.weight}px  ${a.border.ref.color}`
                            : void 0,
                        },
                        children: K6(b.An, { fill: a.background }),
                      }),
                      K6("div", {
                        className: "ZcsBDg",
                        children: K6("div", {
                          className: "vyKiIw",
                          children: K6(b.Xl, { text: a.label }),
                        }),
                      }),
                    ],
                  }),
                })
              )
            ),
            email: {
              type: 2,
              Component: tJc(
                ({ data: { C: a }, jg: b, Ia: { S: c }, scale: d }) => {
                  var e = c.I * d;
                  e = (e = a.border.ref ? pJc(a.border.ref, e / 2, d) : void 0)
                    ? `${e.borderWidth} ${e.borderStyle} ${e.borderColor}`
                    : void 0;
                  const f = a.V ? a.V * d : 0;
                  return K6("a", {
                    href: a.link ?? "#",
                    "ses:no-track": "",
                    target: "_blank",
                    rel: "noopener",
                    style: {
                      display: "table",
                      width: "100%",
                      height: `${c.N * d}px`,
                      textDecoration: "none",
                      borderCollapse: "separate",
                      boxSizing: "border-box",
                      borderSpacing: 0,
                      padding: "8px",
                      ...qJc(a.background),
                      ...(e
                        ? {
                            borderTop: e,
                            borderBottom: e,
                            borderLeft: e,
                            borderRight: e,
                          }
                        : {}),
                      ...(f
                        ? {
                            borderTopLeftRadius: `${f}px`,
                            borderTopRightRadius: `${f}px`,
                            borderBottomLeftRadius: `${f}px`,
                            borderBottomRightRadius: `${f}px`,
                          }
                        : {}),
                    },
                    children: K6(b.Xl, { text: a.label }),
                  });
                }
              ),
            },
            exports: {},
            y_: ["fixed"],
          }));
        __c.Hmc = { dh: wJc, Io: yJc, eh: vJc };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/280bcc4b865e60c3.js.map
