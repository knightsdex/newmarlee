(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [70386],
  {
    /***/ 195783: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(471642);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var Aa = __c.Aa;
        var K = __c.K;
        var tb = __c.tb;
        var y = __c.y;
        var G2 = __c.G2;
        var uc = __c.uc;
        var CD = __c.CD;
        var ir = __c.ir;
        var J = __c.J;
        var Of = __c.Of;
        var Nf = __c.Nf;
        var u = __c.u;
        var zh = __c.zh;
        var $X = __c.$X;
        var A = __c.A;
        var wm = __c.wm;
        var vm = __c.vm;
        var iKc = function (a, b) {
            return (c) => {
              c = a(c);
              if (typeof c === "boolean") return c ? vm() : wm(b);
              switch (c.state) {
                case "valid":
                  return c;
                case "invalid":
                  return wm(b);
                default:
                  throw new A(c);
              }
            };
          },
          jKc = function (a) {
            return (b) => {
              for (const e of a) {
                var c = e,
                  d = b;
                c = (Array.isArray(c) ? iKc(...c) : c)(d);
                c =
                  typeof c === "boolean"
                    ? c
                      ? vm()
                      : wm()
                    : c.state === "invalid" && c.error == null
                    ? wm()
                    : c;
                if (c.state === "invalid") return c;
              }
              return vm();
            };
          },
          kKc = function (a, b) {
            switch (a.status) {
              case 1:
                return b.VK ? { status: 1, data: b.VK(a.data) } : a;
              case 2:
                return a;
              case 3:
                return b.error ? $X(b.error(a.error)) : a;
              default:
                throw new A(a);
            }
          },
          Y6 = function (a, b) {
            const c = b.VK,
              d = b.loading,
              e = b.error;
            switch (a.status) {
              case 1:
                return c ? c(a.data) : b.default?.();
              case 2:
                return d ? d() : b.default?.();
              case 3:
                return e ? e(a.error) : b.default?.();
              default:
                throw new A(a);
            }
          },
          lKc = function (a) {
            if (a.status === 1) return a.data;
          },
          Z6 = function (a, b, c) {
            if (b)
              switch (b.uF) {
                case "required":
                  return a.fDa();
                case "unknown_option_id":
                  return a.mDa();
                case "invalid_format":
                  return c.type === 5 ? a.aDa() : a.$Ca();
                case "invalid_email":
                  return a.ZCa();
                case "out_of_bounds":
                  switch (c?.type) {
                    case 4:
                      return b.params.exact != null
                        ? a.jDa(b.params.exact)
                        : b.params.$Y != null
                        ? a.lDa(b.params.$Y)
                        : a.kDa(b.params.Rxa);
                    case 1:
                    case 2:
                    case 3:
                      return b.params.exact != null
                        ? a.gDa(b.params.exact)
                        : b.params.$Y != null
                        ? a.iDa(b.params.$Y)
                        : a.hDa(b.params.Rxa);
                    case 5:
                      return b.params.exact != null
                        ? a.cDa(b.params.exact)
                        : b.params.$Y != null
                        ? a.eDa(b.params.$Y)
                        : a.dDa(b.params.Rxa);
                    default:
                      throw new A(c);
                  }
                default:
                  throw new A(b);
              }
          },
          mKc = function (a) {
            a = {
              ...__c.bG,
              stream: __c.Jg.Gb()
                .attrs(a.stream.Pi(0))
                .pb(a.stream.ba.trim() + "*\n")
                .build(),
            };
            return zh.create(a);
          },
          tKc = function (a) {
            const b = a.XGa,
              c = a.gridGap,
              [d, e] = nKc(0),
              f = oKc.count(a.children),
              g = b * f + c * (f - 1),
              h = pKc(null);
            qKc(() => {
              h.current && e(h.current.offsetWidth);
            }, []);
            return $6(rKc, {
              onResize: (k) => e(k.entry?.width ?? 0),
              children: ({ measureRef: k }) =>
                $6("div", {
                  ref: sKc(k, h),
                  className: "lLyTrw",
                  style: {
                    "--7BjzEw": `${b}px`,
                    "--W5t64A": g > d ? 1 : f,
                    "--CEwLjw": `${c}px`,
                  },
                  children: a.children,
                }),
            });
          },
          a7 = function (a, b) {
            return __c.mr(__c.lr(__c.fr(a), b));
          },
          uKc = function (a) {
            const b = a.color;
            a = a.cb;
            return b ? b : a.ref ? a.ref.Wh[0].color : "#ffffff";
          },
          b7 = function (a, b) {
            u(b.length > 0, "zero contrast candidates received");
            const c = new Map();
            return __c.Bo(b, (d) => {
              const e = c.get(d) ?? __c.sB(d, a);
              c.set(d, e);
              return e;
            });
          },
          vKc = function (a, b, c) {
            u(!0);
            u(!0);
            u(!0);
            const { ya: d, a: e, b: f } = __c.$q(a),
              { ya: g, a: h, b: k } = __c.$q(b),
              l = (d + g) / 2;
            var m = (Math.hypot(e, f) + Math.hypot(h, k)) / 2;
            m = 0.5 * (1 - Math.sqrt(m ** 7 / (m ** 7 + 25 ** 7)));
            var n = e * (1 + m),
              p = h * (1 + m),
              q = Math.hypot(n, f),
              r = Math.hypot(p, k);
            m = (q + r) / 2;
            var t = __c.nr((Math.atan2(f, n) * 180) / Math.PI);
            const w = __c.nr((Math.atan2(k, p) * 180) / Math.PI);
            n = Math.abs(t - w) > 180 ? (t + w + 360) / 2 : (t + w) / 2;
            p = r - q;
            q =
              2 *
              Math.sqrt(q * r) *
              Math.sin(
                (((Math.abs(w - t) <= 180
                  ? w - t
                  : w <= t
                  ? w - t + 360
                  : w - t - 360) /
                  2) *
                  Math.PI) /
                  180
              );
            r = 1 + 0.045 * m;
            t =
              1 +
              0.015 *
                m *
                (1 -
                  0.17 * Math.cos(((n - 30) * Math.PI) / 180) +
                  0.24 * Math.cos((2 * n * Math.PI) / 180) +
                  0.32 * Math.cos(((3 * n + 6) * Math.PI) / 180) -
                  0.2 * Math.cos(((4 * n - 63) * Math.PI) / 180));
            return Math.sqrt(
              ((g - d) /
                (1 +
                  (0.015 * (l - 50) ** 2) / Math.sqrt(20 + (l - 50) ** 2))) **
                2 +
                (p / (1 * r)) ** 2 +
                (q / (1 * t)) ** 2 +
                (p / (1 * r)) *
                  (q / (1 * t)) *
                  (-(2 * Math.sqrt(m ** 7 / (m ** 7 + 25 ** 7))) *
                    Math.sin(
                      (30 *
                        Math.exp(-1 * ((n - 275) / 25) ** 2) *
                        2 *
                        Math.PI) /
                        180
                    ))
            ) >= (c ?? 20)
              ? a
              : b7(b, c7);
          },
          wKc = function ({ size: a }) {
            return $6("svg", {
              "aria-hidden": "true",
              width: a,
              height: a,
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              children: $6("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M20.6592 18.1181L13.7952 4.14664C13.6002 3.74964 13.279 3.42849 12.882 3.23346C11.8907 2.7464 10.6921 3.15525 10.2051 4.14664L3.34116 18.1181C3.20634 18.3925 3.13623 18.6942 3.13623 19C3.13623 20.1045 4.03166 21 5.13623 21H18.8641C19.1698 21 19.4715 20.9298 19.746 20.795C20.7374 20.308 21.1462 19.1095 20.6592 18.1181ZM12.2206 4.57976C12.3199 4.62852 12.4002 4.7088 12.4489 4.80805L19.3129 18.7795C19.4346 19.0273 19.3324 19.327 19.0846 19.4487C19.0159 19.4824 18.9405 19.5 18.8641 19.5H5.13623C4.86009 19.5 4.63623 19.2761 4.63623 19C4.63623 18.9235 4.65376 18.8481 4.68746 18.7795L11.5514 4.80805C11.6732 4.56021 11.9728 4.45799 12.2206 4.57976ZM12.0001 18.25C12.6905 18.25 13.2501 17.6903 13.2501 17C13.2501 16.3096 12.6905 15.75 12.0001 15.75C11.3098 15.75 10.7501 16.3096 10.7501 17C10.7501 17.6903 11.3098 18.25 12.0001 18.25ZM13.0001 9.99995C13.0001 9.44767 12.5524 8.99995 12.0001 8.99995C11.4479 8.99995 11.0001 9.44767 11.0001 9.99995V13.5C11.0001 14.0522 11.4479 14.5 12.0001 14.5C12.5524 14.5 13.0001 14.0522 13.0001 13.5V9.99995Z",
                fill: "#db142c",
              }),
            });
          },
          AKc = function (a) {
            const b = a.Swb,
              c = a.vA,
              d = a.mD,
              e = a.gi,
              f = a.Uq,
              [g, h, k] = d7(() => {
                switch (b) {
                  case 4:
                  case 2:
                    return ["#e3fff0", "#00873d", xKc];
                  case 3:
                    return ["#ffd9df", "#c8001e", yKc];
                  case 1:
                    return [c.rn, d.rn];
                  case 0:
                    return e
                      ? [c.selected, d.selected]
                      : f === 3 || f === 2
                      ? [c.rn, d.rn]
                      : [c.default];
                  default:
                    throw new A(b);
                }
              }, [b, c.rn, c.selected, c.default, d.rn, d.selected, e, f]),
              l = b === 0 || b === 1;
            return $6(zKc, {
              ...a,
              gb: k,
              R0: a.Jra === "s" ? void 0 : e ? d.selected : d.default,
              bHa: h,
              backgroundColor: {
                default: g,
                gh: l ? c.gh : g,
                active: l ? c.active : g,
                selected: l ? c.selected : g,
              },
              RAb: !!k,
            });
          },
          zKc = function (a) {
            const b = a.yxb,
              c = a.backgroundColor,
              d = a.bHa,
              e = a.V,
              f = a.gi,
              g = a.label,
              h = a.Emb,
              k = a.onChange;
            var l = a.Jra;
            const m = a.Uq,
              n = a.yKa,
              p = a.gb,
              q = a.R0,
              r = a.RAb,
              t = a.wN,
              w = a.HJb,
              v = a.Xqb,
              x = a.Yqb,
              B = a.xza;
            a = a.Ac;
            const C = e7(),
              D = e7(),
              F = e7(),
              L = pKc(null),
              M = pKc(null),
              N = l === "s" ? "radio" : "checkbox";
            l = d7(() => {
              const S = g.stream.ss(0);
              return n !== void 0
                ? f7(`${n.value}%`, {
                    ...S,
                    "font-weight": "bold",
                    color: n.Hd,
                    "font-size": Nf(Of, S, "font-size") * BKc,
                  })
                : void 0;
            }, [n, g]);
            const Q = m === 0;
            return g7("div", {
              className: h7(
                "VTAQRg",
                !(f || n) && "zt5zlQ",
                Q && "A_ugOA",
                (m === 2 || m === 3) && "zMViSA",
                f && "Buj71Q"
              ),
              style: {
                "--_v6jRQ": c.default,
                "--CGAV4g": c.selected,
                "--6wmixw": c.gh,
                "--LX33kQ": c.active,
                "--T5edVA": `${e}px`,
                "--XYYx_A": `${a / 2}px`,
                padding: `${w}px`,
              },
              onClick: Q
                ? (S) => {
                    M.current?.contains(S.target) ||
                      L.current?.contains(S.target) ||
                      L.current?.click();
                  }
                : void 0,
              children: [
                $6("input", {
                  "aria-invalid": !!t,
                  "aria-checked": f,
                  "aria-labelledby": p ? D : void 0,
                  "aria-describedby":
                    n || t ? `${n ? F : ""} ${t || ""}`.trim() : void 0,
                  id: C,
                  name: b,
                  readOnly: m === 2,
                  disabled: m === 3,
                  type: N,
                  value: g.stream.ba,
                  className: "EP8SeA",
                  onChange: Q ? k : void 0,
                  onClick: Q
                    ? (S) => {
                        N === "radio" && f && (S.preventDefault(), k());
                      }
                    : void 0,
                  checked: f,
                  ref: L,
                }),
                n !== void 0 &&
                  $6("div", {
                    className: "GpAzFg",
                    role: "meter",
                    "aria-valuenow": n.value,
                    "aria-valuemin": 0,
                    "aria-valuemax": 100,
                    "data-percent": n.value,
                    style: { width: `${n.value}%`, "--60vMXA": n.npb },
                  }),
                g7("label", {
                  className: h7(
                    "rSeRzQ",
                    p && "zSZK5w",
                    N === "checkbox" && "bHM4Bw"
                  ),
                  htmlFor: C,
                  ref: M,
                  children: [
                    !r &&
                      N === "checkbox" &&
                      $6("div", {
                        className: h7("n4ooaw", f && "Jw4Eqw"),
                        style: {
                          "--THA9bg": q,
                          "--KBfK1Q": `${B}px`,
                          "--HgMgMg": CKc(c.selected, v, x),
                        },
                      }),
                    $6("div", { children: $6(h, { text: d ? DKc(g, d) : g }) }),
                  ],
                }),
                l && $6("div", { id: F, children: $6(h, { text: l }) }),
                p && $6(p, { id: D, size: a }),
              ],
            });
          },
          CKc = function (a, b, c) {
            a = encodeURIComponent(a);
            return `url("data:image/svg+xml,%3Csvg width='${c}' height='${b}' viewBox='0 0 10 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0.75 4.5L3.25 7L9.25 1' stroke='${a}' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;
          },
          EKc = function (a) {
            return $6("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              width: a.size,
              height: a.size,
              "data-testid": i7.Kxb,
              children: $6("path", {
                d: "M10.5086 3.2223C11.0966 1.95168 12.9027 1.95168 13.4906 3.2223L15.3964 7.34106C15.5158 7.5992 15.7603 7.77718 16.0427 7.81153L20.546 8.35932C21.9319 8.52791 22.4892 10.2389 21.4683 11.1914L18.1397 14.297C17.9325 14.4903 17.8396 14.7768 17.8939 15.055L18.7667 19.5241C19.0347 20.8967 17.5744 21.9552 16.3533 21.2734L12.4001 19.0659C12.1512 18.9269 11.8481 18.9269 11.5992 19.0659L7.64594 21.2734C6.42485 21.9552 4.96453 20.8967 5.23259 19.5241L6.10534 15.055C6.15967 14.7768 6.06675 14.4903 5.85952 14.297L2.53093 11.1914C1.5101 10.2389 2.06735 8.52791 3.45329 8.35932L7.95656 7.81153C8.23892 7.77718 8.48342 7.5992 8.60286 7.34106L10.5086 3.2223Z",
                fill: a.color,
              }),
            });
          },
          FKc = function (a) {
            return $6("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              width: a.size,
              height: a.size,
              "data-testid": i7.TJb,
              children: $6("path", {
                "fill-rule": "evenodd",
                "clip-rule": "evenodd",
                d: "M14.0351 7.97096L12.1293 3.8522C12.1091 3.80853 12.0904 3.79555 12.08 3.78921C12.0636 3.77925 12.0359 3.76933 11.9996 3.76933C11.9634 3.76933 11.9357 3.77925 11.9193 3.78921C11.9089 3.79555 11.8902 3.80853 11.87 3.8522L9.9642 7.97095C9.62663 8.7005 8.93567 9.20348 8.13769 9.30055L3.63442 9.84834C3.58694 9.85412 3.5688 9.86784 3.55948 9.87586C3.54493 9.88838 3.527 9.91162 3.51583 9.94591C3.50467 9.98021 3.50547 10.0095 3.50986 10.0282C3.51267 10.0402 3.51924 10.062 3.55421 10.0946L6.8828 13.2002C7.46846 13.7466 7.73106 14.5564 7.57754 15.3425L6.70478 19.8116C6.69558 19.8587 6.70308 19.8802 6.70782 19.8915C6.71525 19.9092 6.73186 19.9334 6.76115 19.9546C6.79044 19.9759 6.81867 19.9841 6.83778 19.9857C6.84998 19.9867 6.87273 19.9871 6.91464 19.9637L10.8678 17.7563C11.5713 17.3635 12.428 17.3635 13.1314 17.7563L17.0846 19.9637C17.1265 19.9871 17.1493 19.9867 17.1615 19.9857C17.1806 19.9841 17.2088 19.9759 17.2381 19.9546C17.2674 19.9334 17.284 19.9092 17.2914 19.8915C17.2962 19.8802 17.3037 19.8587 17.2945 19.8116L16.4217 15.3425C16.2682 14.5564 16.5308 13.7466 17.1165 13.2002L20.445 10.0946C20.48 10.062 20.4866 10.0402 20.4894 10.0282C20.4938 10.0095 20.4946 9.98021 20.4834 9.94591C20.4723 9.91162 20.4543 9.88838 20.4398 9.87586C20.4305 9.86784 20.4123 9.85412 20.3648 9.84834L15.8616 9.30055C15.0636 9.20348 14.3726 8.7005 14.0351 7.97096ZM13.4906 3.2223C12.9027 1.95168 11.0966 1.95168 10.5086 3.2223L8.60286 7.34105C8.48342 7.5992 8.23892 7.77718 7.95656 7.81153L3.45329 8.35932C2.06735 8.52791 1.5101 10.2389 2.53093 11.1914L5.85952 14.297C6.06675 14.4903 6.15967 14.7768 6.10534 15.055L5.23259 19.5241C4.96453 20.8967 6.42486 21.9552 7.64595 21.2734L11.5992 19.0659C11.8481 18.9269 12.1512 18.9269 12.4001 19.0659L16.3533 21.2734C17.5744 21.9552 19.0347 20.8967 18.7667 19.5241L17.8939 15.055C17.8396 14.7768 17.9325 14.4903 18.1397 14.297L21.4683 11.1914C22.4892 10.2389 21.9319 8.52791 20.546 8.35932L16.0427 7.81153C15.7603 7.77718 15.5158 7.5992 15.3964 7.34106L13.4906 3.2223Z",
                fill: a.color,
              }),
            });
          },
          GKc = function (a, b, c) {
            b ?? (b = 0);
            if (
              c != null &&
              ((c > b && a > b && a <= c) || (c < b && a > c && a <= b))
            )
              return "hover";
            if (a <= b) return "selected";
          },
          HKc = function (a) {
            switch (a) {
              case 1:
                return "email";
              case 2:
                return "text";
              default:
                throw new A(a);
            }
          },
          IKc = function (a) {
            var b = a.theme;
            a = a.footer.Hd;
            var c = b.fontFamily;
            a: switch (((b = b.direction), b)) {
              case "l":
                b = "ltr";
                break a;
              case "r":
                b = "rtl";
                break a;
              default:
                throw new A(b);
            }
            return {
              color: a,
              "font-family": c,
              "text-align": "center",
              direction: b,
              "font-kerning": "normal",
              "font-feature-liga": "on",
              "font-feature-clig": "on",
              "font-feature-calt": "on",
            };
          },
          j7 = function (a, b) {
            a = __c.Jg.Gb().attrs(a).pb(b).Yv();
            return zh.create({ stream: a.build(), Vb: new Map() });
          },
          JKc = function (a, b, c, d) {
            const e = (f) => {
              const g = c();
              return g != null ? `${f} | ${b.TIa(g)}` : f;
            };
            switch (a) {
              case 0:
                return e(d ? b.bza() : b.rRa());
              case 1:
              case 5:
                return e(d ? b.aza() : b.sRa());
              case 2:
                return b.offline();
              case 3:
                return b.loading();
              case 4:
                return b.bDa();
              case 6:
                return e(b.IOa());
              case 7:
                return e(b.TLa());
              default:
                throw new A(a);
            }
          },
          LKc = function (a) {
            const b = KKc(a, a.document.language ?? "en"),
              c = k7((d) => {
                a.AX = d;
              });
            Array.isArray(b)
              ? c(b)
              : b.then(
                  l7.wrap(c),
                  l7.wrap(() => c([]))
                );
          },
          KKc = async function (a, b) {
            const c = m7()();
            try {
              try {
                const { AX: d } = c.r(
                    await c.s(
                      a.$Tb ??
                        (a.$Tb = __webpack_require__
                          .me(114880)
                          .then(() => __c.MKc))
                    )
                  ),
                  e = JSON.parse(d);
                return Object.values(e[b] ?? {});
              } catch {
                return c.r(), [];
              }
            } finally {
              c.s();
            }
          },
          NKc = function (a, b) {
            return a.length === b.length && a.every((c) => b.includes(c));
          },
          QKc = function (a, b) {
            switch (a.type) {
              case 0:
                var c = OKc(a.options, a.xMa);
                if (!c.length) return { B_: "", GU: [] };
                a = OKc(b, a.xMa);
                return {
                  B_: c.map(({ label: d }) => d).join(", "),
                  GU: a.map(({ id: d }) => d),
                };
              case 2:
              case 1:
                return (
                  (c = PKc(b, a.value)), { B_: a.value, GU: c ? [c.id] : [] }
                );
              default:
                throw new A(a);
            }
          },
          RKc = function (a) {
            switch (a.type) {
              case 0:
                return (
                  (a = OKc(a.options, a.xMa)
                    .map(({ label: b }) => b)
                    .join(", ")),
                  { B_: a, GU: a }
                );
              case 2:
              case 1:
                return { B_: a.value, GU: a.value };
              default:
                throw new A(a);
            }
          },
          OKc = function (a, b) {
            const c = [];
            for (const d of a) b.includes(d.id) && c.push(d);
            return c;
          },
          PKc = function (a, b) {
            for (const c of a) if (c.label.trimEnd() === b) return c;
          },
          TKc = function (a) {
            const { min: b = 0, max: c = Infinity } = a;
            if (b !== 0 || c !== Infinity) {
              var d = SKc({ min: b, max: c });
              if (d) return ({ length: e }) => d(e);
            }
          },
          SKc = function (a) {
            const { min: b = -Infinity, max: c = Infinity } = a;
            if (b !== -Infinity || c !== Infinity)
              return (d) => {
                if (b === c) {
                  if (d !== b)
                    return wm({ uF: "out_of_bounds", params: { exact: b } });
                } else {
                  if (d < b)
                    return wm({ uF: "out_of_bounds", params: { $Y: b } });
                  if (d > c)
                    return wm({ uF: "out_of_bounds", params: { Rxa: c } });
                }
                return vm();
              };
          },
          UKc = function (a) {
            return a === void 0 ? 1 : a === 0 ? Infinity : a;
          },
          YKc = function (a, b, c) {
            switch (a.type) {
              case "select":
                return new VKc(a, b, c);
              case "text":
                return new WKc(a, b, c);
              case "number":
                return new XKc(a, b, c);
              default:
                throw new A(a);
            }
          },
          o7 = function (a, b, c) {
            let d = a.CDa.get(b);
            const e = a.form.fields.first(({ id: f }) => f === b);
            if (!e) throw Error(`Field ${b} is not found`);
            if (c != null && e.type !== c)
              throw Error(`Field ${b} is not the expected type (${c})`);
            (d && d.ld === e) ||
              ((c = n7(
                () =>
                  a.ZDa.get()?.getContext(a.form.id)?.H4b?.get(b) ??
                  a.BDa.get(b)
              )),
              (d = YKc(e, a.context, c)),
              a.CDa.set(b, d));
            return d;
          },
          ZKc = function (a) {
            if (!p7(a, "q")) return 0;
            const b = a.form.fields.first().id ?? "",
              c = o7(a, b, "select");
            a = a.BDa.get(b);
            return a?.bN == null ? 0 : NKc(c.vH, a.bN) ? 2 : 1;
          },
          bLc = function (a) {
            let b;
            $Kc(a.K1, () => {
              b = a.kJ?.H7b({ N5b: () => a.form.bt }).subscribe((c) => {
                q7(() => {
                  a.K1.set(c.results);
                });
              });
            });
            aLc(a.K1, () => {
              b?.unsubscribe();
            });
          },
          p7 = function (a, b) {
            if (a.form.fields.count() !== 1) return !1;
            const c = a.form.fields.first();
            return (
              c.type === "select" &&
              (c.variant?.type === b ||
                (c.variant?.type === void 0 &&
                  a.form.type === (b === "q" ? "quiz" : "poll")))
            );
          },
          dLc = function (a, { uF: b, gcb: c }) {
            const d = a.Ug;
            if (d) {
              switch (b) {
                case 5:
                  b = J("STZx7Q");
                  break;
                default:
                  b = J("izckBA");
              }
              c = c
                ? { JM: J("mQhziQ"), onClick: k7(() => void a.submit()) }
                : void 0;
              d.DE({ tG: b, group: cLc, DB: c });
            }
          },
          eLc = function (a) {
            q7(() => {
              for (const b of a.CDa.values()) b.reset();
            });
          },
          fLc = function (a) {
            return a.map((b) => b.result);
          },
          gLc = function (a, b) {
            const c = r7(b);
            b = a.gO.get(c);
            if ((a = a.xea.get(c))) return { status: 1, data: a };
            switch (b) {
              case void 0:
              case "uninitialized":
                return $X();
              case "initializing":
                return { status: 2 };
              case "initialized":
                return { status: 1, data: a };
              default:
                throw new A(b);
            }
          },
          iLc = function (a) {
            return s7(
              () => {
                const b = a.formData.SA,
                  c = a.Oo.getSettings(b);
                return [a.formData.bt, b, c];
              },
              async ([b, c, d]) => {
                const e = m7()();
                try {
                  if (d.status === 1) {
                    var f = d.data.njb,
                      g = r7({ bt: b, submitter: d.data.HOa }),
                      h = a.gO.get(g);
                    if (h !== "initialized" && h !== "initializing")
                      if (f === "multiple") a.gO.set(g, "initialized");
                      else {
                        a.gO.set(g, "initializing");
                        var k = e.r(await e.s(a.kJ.Q4b({ bt: b, SA: c })));
                        q7(() => {
                          a.gO.get(g) !== "initialized" &&
                            (a.gO.set(g, "initialized"),
                            k.ok && k.value && a.xea.set(g, k.value));
                        });
                      }
                  }
                } finally {
                  e.s();
                }
              },
              { equals: hLc.structural }
            );
          },
          r7 = function (a) {
            return [a.bt, JSON.stringify(a.submitter)].join(":");
          },
          kLc = function (a, b, c, d) {
            const e = a !== b,
              f = e ? a : b7(a, c7),
              { h: g, s: h, ya: k } = __c.hr(f);
            var l = new __c.Zq(g, h, k < 10 ? k + 6 : k - 6);
            l = ir(l);
            var m = new __c.Zq(g, h, k < 10 ? k + 10 : k - 10);
            m = ir(m);
            return {
              backgroundColor: b,
              accentColor: f,
              Snb: a7(f, e ? 0.5 : 0.12),
              Rnb: l,
              Qnb: m,
              Tnb: a7(f, 0.4),
              errorColor: vKc("#db142c", b),
              ...(function () {
                const n = b7(f, c7);
                return c
                  ? {
                      E2a: c,
                      j6: c === f ? n : c,
                      wTa: c === f ? n : c,
                      JB: c,
                      Fha: c,
                      oVa: ir(__c.qB(__c.lr(__c.fr(c), 0.8), __c.fr(b))),
                    }
                  : {
                      E2a: d?.Ra === 1 ? b7(b, c7) : b7(a, c7),
                      j6: n,
                      wTa: e ? b7(a, c7) : a,
                      JB: b7(b, c7),
                      Fha: b7(b, jLc),
                      oVa: b7(b, c7),
                    };
              })(),
              Zia: f,
              ...(function () {
                if (c)
                  return {
                    O7: a7(c, 0.12),
                    P7: a7(c, 0.3),
                    Yia: a7(c, 0.5),
                    UZ: a7(c, 0.1),
                  };
                const n = vKc("#000000", b);
                return {
                  O7: a7(n, 0.08),
                  P7: a7(n, 0.12),
                  Yia: a7(n, 0.5),
                  UZ: a7(n, 0.1),
                };
              })(),
              ...(function () {
                if (c)
                  return { lAa: a7(c, 0.6), nAa: a7(c, 0.5), mAa: a7(c, 0.5) };
                const n = vKc("#000000", b, 50),
                  { h: p, s: q, ya: r } = __c.hr(n);
                var t = new __c.Zq(p, q, r < 10 ? r + 6 : r - 6);
                t = ir(t);
                var w = new __c.Zq(p, q, r < 10 ? r + 10 : r - 10);
                w = ir(w);
                return { lAa: a7(n, 0.6), nAa: a7(t, 0.5), mAa: a7(w, 0.5) };
              })(),
            };
          },
          lLc = function (a) {
            switch (a) {
              case "l":
                return "ltr";
              case "r":
                return "rtl";
              default:
                throw new A(a);
            }
          },
          mLc = function (a) {
            return a.some((b) => {
              switch (b.type) {
                case 4:
                  return !0;
                case 5:
                  return b.variant === 1;
                case 1:
                case 2:
                case 3:
                  return !1;
                default:
                  throw new A(b);
              }
            });
          },
          oLc = function (a) {
            return new nLc(a.data.C.value, a.Oo);
          },
          qLc = function (a) {
            return {
              data: { C: { type: "quiz", value: pLc(a) }, document: {} },
              S: { width: a.width, height: a.height },
            };
          },
          pLc = function (a) {
            const b = a.title,
              c = a.fields,
              d = a.yja,
              e = a.Qca,
              f = a.Bda,
              g = a.borderColor,
              h = a.od,
              k = a.V,
              l = a.j5b,
              [m, n] = [e, f].map((r) =>
                typeof r === "string" ? r : r.Wh[0].color || "#ffffff"
              ),
              p = c.length === 1 && !b,
              q = {
                Ba: kLc(m, n, void 0, rLc),
                fontFamily: d,
                Hx: { base: 18, D2a: 1.953, k0a: 1, IJb: 1, Xnb: sLc },
                j0a: p,
              };
            return {
              minHeight: 500,
              minWidth: 368,
              id: __c.ro(),
              bt: __c.ro(),
              SA: void 0,
              type: "quiz",
              aj: 18,
              ck: 18,
              direction: a.direction ?? "l",
              yja: d,
              Qca:
                typeof e === "string" ? { ...CD, color: e } : { ...CD, cb: e },
              Bda:
                typeof f === "string" ? { ...CD, color: f } : { ...CD, cb: f },
              border: { ...__c.AJb, color: g ?? m, weight: h ?? 8 },
              V: k ?? 8,
              DYa: {},
              qFa: void 0,
              title: b ? { label: t7(b, tLc(q)), WJ: "c" } : void 0,
              header: {
                oca: 1.953,
                jr: 1.953,
                kr: 1.953,
                xu: 0.64,
                background: rLc,
              },
              N0: !1,
              Isa: p,
              fields: c
                .map((r) => {
                  a: switch (r.type) {
                    case "select":
                      var t = uLc(r, q);
                      break a;
                    case "text":
                      t = { ...vLc(r, q) };
                      var w = r.placeholder;
                      b: {
                        var v = r.variant;
                        switch (v.type) {
                          case 1:
                            v = { type: "e" };
                            break b;
                          case 2:
                            v = { type: "f", VO: v.g7b ? 1 : 3 };
                            break b;
                          default:
                            throw new A(v);
                        }
                      }
                      t = { ...t, type: "text", placeholder: w, variant: v };
                      break a;
                    case "number":
                      t = { ...vLc(r, q) };
                      w = { type: wLc[r.variant.type] };
                      b: {
                        var x = r.min;
                        v = r.max;
                        r = r.variant;
                        switch (r.type) {
                          case 1:
                            v =
                              v && x && v < x
                                ? { min: v, max: x }
                                : { min: x, max: v };
                            break b;
                          case 2:
                            r = Math.max(1, x ?? 1);
                            v = Math.min(5, v ?? 5);
                            v = { min: Math.min(r, v), max: Math.max(r, v) };
                            break b;
                          case 3:
                            v = {
                              min: 1,
                              max: Math.max(1, Math.min(10, v ?? 10)),
                            };
                            break b;
                          case 4:
                            r = Math.max(1, x ?? 1);
                            v = Math.min(10, v ?? 10);
                            v = { min: Math.min(r, v), max: Math.max(r, v) };
                            break b;
                          default:
                            throw new A(r);
                        }
                      }
                      t = { ...t, type: "number", variant: w, ...v };
                      break a;
                    default:
                      throw new A(r);
                  }
                  return t;
                })
                .slice(0, uc("5684dca7", 10)),
              MT: { kr: 1.953, jr: 1.953, xu: 0.64 },
              footer: {
                label: {
                  type: "text2",
                  text: t7(l.slice(0, uc("f368b7e8", 250)), {
                    color: q.Ba.wTa,
                    "font-size": q.Hx.base * q.Hx.Xnb,
                    "font-family": q.fontFamily,
                    "font-weight": "bold",
                    "text-align": "center",
                    "font-kerning": "normal",
                    "font-feature-liga": "on",
                    "font-feature-clig": "on",
                    "font-feature-calt": "on",
                  }),
                },
                WJ: void 0,
                xu: 1.953,
                jr: 1.953,
                kr: 1.953,
                pca: 0.512,
              },
            };
          },
          uLc = function (a, b) {
            const c = [],
              d = a.options.map((e, f) => {
                e = {
                  id: __c.ro(),
                  label: {
                    type: "text2",
                    text: t7(e.slice(0, uc("f368b7e8", 250)), {
                      color: b.Ba.JB,
                      "font-size": b.Hx.base * b.Hx.IJb,
                      "font-family": b.fontFamily,
                      "font-kerning": "normal",
                      "font-feature-liga": "on",
                      "font-feature-clig": "on",
                      "font-feature-calt": "on",
                    }),
                  },
                };
                a.variant.type === 2 &&
                  a.variant.g0b.includes(f) &&
                  e.id &&
                  c.push(e.id);
                return e;
              });
            return {
              ...vLc(a, b),
              type: "select",
              variant: { type: xLc[a.variant.type] },
              V1: a.hcc ? 0 : 1,
              tAa: c,
              options: d.slice(0, uc("55264882", 10)),
            };
          },
          vLc = function (a, b) {
            var c = b.Hx;
            c = b.j0a ? c.D2a : c.k0a;
            return {
              id: __c.ro(),
              label: {
                type: "text2",
                text: t7(
                  a.label.slice(0, uc("f368b7e8", 250)),
                  b.j0a
                    ? tLc(b)
                    : {
                        color: b.Ba.JB,
                        "font-size": b.Hx.base * b.Hx.k0a,
                        "font-family": b.fontFamily,
                        "font-weight": "semibold",
                        "font-kerning": "normal",
                        "font-feature-liga": "on",
                        "font-feature-clig": "on",
                        "font-feature-calt": "on",
                      }
                ),
              },
              cHa: c,
              WJ: "c",
              V: 8,
              required: a.required,
            };
          },
          tLc = function (a) {
            return {
              color: a.Ba.E2a,
              "font-size": a.Hx.base * a.Hx.D2a,
              "font-family": a.fontFamily,
              "font-weight": "bold",
              "text-align": "start",
              leading: 1200,
              "font-kerning": "normal",
              "font-feature-liga": "on",
              "font-feature-clig": "on",
              "font-feature-calt": "on",
            };
          };
        __c.ez.prototype.yKa = __c.ca(39, function () {
          return __c.$y(this, () => __c.My(this.operators, "%", this.value));
        });
        var yLc = __webpack_require__(296713),
          $6 = yLc.jsx,
          g7 = yLc.jsxs;
        var u7 = __webpack_require__(270531).PA;
        var v7 = __webpack_require__(978109),
          oKc = v7.Children,
          zLc = v7.createElement,
          ALc = v7.useEffect,
          e7 = v7.useId,
          qKc = v7.useLayoutEffect,
          d7 = v7.useMemo,
          pKc = v7.useRef,
          nKc = v7.useState;
        var sKc = __webpack_require__(87387).A;
        var rKc = __webpack_require__(594314).A;
        var BLc = __webpack_require__,
          CLc = BLc(208463),
          h7 = BLc.n_x(CLc)();
        var w7 = __webpack_require__(186901),
          n7 = w7.EW,
          q7 = w7.h5,
          DLc = w7.L3,
          hLc = w7.m3,
          s7 = w7.mJ,
          ELc = w7.O8,
          aLc = w7.q$,
          x7 = w7.sH,
          $Kc = w7.tC,
          k7 = w7.XI;
        var FLc = __webpack_require__(536618),
          GLc = FLc.iB,
          y7 = FLc.uP;
        var l7 = __webpack_require__(245307).Fm;
        var m7 = __webpack_require__(75402)._;
        var HLc = G2.Uh({
            type: G2.hj(46, "text2"),
            text: G2.jk(2423, "Richtext2"),
          }),
          ILc = G2.R4({ type: void 0 }, HLc),
          JLc = {
            id: G2.wy(35),
            cHa: G2.mk(37),
            label: G2.ref(38, ILc),
            WJ: G2.lD(2430, "c", "u"),
            V: G2.mk(29),
            required: G2.gca(2331),
          },
          KLc = G2.Uh({ id: G2.wy(35), label: G2.ref(38, ILc) }),
          LLc = G2.Uh({ type: G2.hj(46, "r") }),
          MLc = G2.Uh({ type: G2.hj(46, "p") }),
          NLc = G2.Uh({ type: G2.hj(46, "q") }),
          OLc = G2.R4({ type: void 0 }, LLc, MLc, NLc),
          PLc = G2.Uh({
            ...JLc,
            type: G2.hj(46, "select"),
            variant: G2.P9a(48, OLc),
            options: G2.listRef(41, KLc),
            V1: G2.BJb(39, { min: 0 }),
            tAa: G2.zUa(1549, G2.hta()),
          }),
          QLc = G2.Uh({ type: G2.hj(46, "e") }),
          RLc = G2.Uh({ type: G2.hj(46, "f"), VO: G2.bG(40, { min: 1 }) }),
          SLc = G2.R4({ type: void 0 }, QLc, RLc),
          TLc = G2.Uh({
            ...JLc,
            type: G2.hj(46, "text"),
            variant: G2.ref(48, SLc),
            placeholder: G2.wy(42),
          }),
          ULc = G2.Uh({ type: G2.hj(46, "a") }),
          VLc = G2.Uh({ type: G2.hj(46, "b") }),
          WLc = G2.Uh({ type: G2.hj(46, "c") }),
          XLc = G2.Uh({ type: G2.hj(46, "d") }),
          YLc = G2.R4({ type: void 0 }, ULc, VLc, WLc, XLc),
          ZLc = G2.Uh({
            ...JLc,
            type: G2.hj(46, "number"),
            variant: G2.ref(48, YLc),
            min: G2.mk(1),
            max: G2.mk(2),
          }),
          $Lc = G2.R4({ type: void 0 }, TLc, PLc, ZLc),
          aMc = G2.Uh({ jr: G2.mk(1), kr: G2.mk(2), xu: G2.mk(3) }),
          bMc = G2.Uh({
            label: G2.ref(38, ILc),
            WJ: G2.lD(2, "c", "u"),
            xu: G2.mk(3),
            jr: G2.mk(4),
            kr: G2.mk(5),
            pca: G2.mk(6),
          }),
          cMc = G2.Uh({
            oca: G2.mk(1),
            xu: G2.mk(2),
            kr: G2.mk(3),
            jr: G2.mk(4),
            background: G2.N9a(5, "Fill"),
          }),
          dMc = G2.Uh({
            aj: G2.mk(4),
            ck: G2.mk(5),
            minHeight: G2.mk(2062),
            minWidth: G2.mk(2077),
            type: G2.hj(46, "poll", "quiz"),
            id: G2.Ou(35),
            bt: G2.Ou(45),
            SA: G2.wy(27),
            direction: G2.lD(44, "l", "r"),
            yja: G2.wy(30),
            Qca: G2.jk(2216, "Fill"),
            Bda: G2.jk(2372, "Fill"),
            border: G2.jk(28, "Stroke"),
            V: G2.mk(29),
            N0: G2.gca(1802),
            qFa: G2.gca(9),
            Isa: G2.gca(52),
            DYa: G2.P9a(34, G2.Uh({})),
            title: G2.hca(36, {
              label: G2.jk(1, "Richtext2"),
              WJ: G2.aoa(2430, "c", "u"),
            }),
            header: G2.hca(1, cMc.fields),
            fields: G2.listRef(32, $Lc),
            MT: G2.hca(6, aMc.fields),
            footer: G2.hca(1705, bMc.fields),
          }),
          eMc = __c.G1({
            type: G2.hj(37, "poll", "quiz"),
            value: G2.ref(48, dMc),
          }),
          fMc = __c.U1({ C: eMc });
        var t7 = (a, b) => ({
            ...__c.bG,
            stream: __c.Jg.Gb()
              .attrs({
                ...b,
                "font-kerning": "normal",
                "font-feature-liga": "on",
                "font-feature-clig": "on",
                "font-feature-calt": "on",
              })
              .pb(a)
              .Yv()
              .build(),
          }),
          f7 = (a, b) => zh.create(t7(a, b)),
          gMc = {
            thin: "thin",
            extralight: "thin",
            light: "thin",
            normal: "extralight",
            medium: "normal",
            semibold: "normal",
            bold: "normal",
            ultrabold: "normal",
            heavy: "normal",
          };
        var sLc = (14 * __c.$U) / 16,
          rLc = { ...CD, Ra: 1 };
        J("GkIGaQ");
        J("5yQScA");
        J("EcbFFg");
        J("zM4EiQ");
        J("EBjOvw");
        J("aVyIDw");
        J("Gq117g");
        J("0ICFJA");
        J("UfSTAw");
        J("lbgHWw");
        J("GM4zjw");
        J("vATrmA");
        J("a2SYrQ");
        J("0ICFJA");
        J("X9QjTA");
        J("RkAUEw");
        J("C5627w");
        J("UKYBZg");
        J("0ICFJA");
        var i7 = __c.lw.Nka
          ? {
              statusText: "1t7jg8u",
              Kxb: "36iimsp",
              TJb: "1a1nvnm",
              label: "32aek6n",
              V1b: "2tk7d5",
              Jgc: "2n1bnv6",
              i5b: "2na0kmu",
              g6b: "3qf811p",
              f6b: "246bpa8",
              Vfc: "3p3qlie",
              W1b: "3tchg28",
            }
          : {};
        var z7 = u7((a) => {
          const { ld: b, jg: c, lu: d, errorMessage: e, wN: f, l$: g = !0 } = a,
            h = c.Xl,
            k = b.label.stream.Dv("font-family")["font-family"];
          var l = b.label.stream.Dv("direction").direction;
          const m = g ? "fieldset" : "div",
            n = g ? "legend" : "label";
          l = l.values().next().value ?? "ltr";
          return g7(m, {
            className: "_4ILOcQ",
            onTouchEnd: (p) => {
              p.stopPropagation();
            },
            dir: l,
            children: [
              b.rfb &&
                $6(n, {
                  htmlFor: g ? void 0 : a.q9,
                  "data-testid": i7.label,
                  style: { paddingBlockEnd: `${b.padding.WDb}px` },
                  children: $6(h, {
                    text: d.required ? mKc(b.label) : b.label,
                  }),
                }),
              a.children,
              e &&
                $6("div", {
                  id: f,
                  className: "o_7gvw",
                  style: { "--wfznTw": b.ck, "--qMNgbA": b.aj * 1.5 },
                  role: "alert",
                  children: $6(h, {
                    text: f7(e ?? "", {
                      "font-family": k.values().next().value,
                      direction: l,
                      "font-size": b.Owb,
                      color: b.errorColor,
                      "text-align": "end",
                    }),
                  }),
                }),
            ],
          });
        });
        var hMc = u7((a) => {
          const b = a.ld,
            c = a.jg,
            d = a.lu,
            e = a.b2,
            f = a.Uq,
            g = d.vH,
            h = e7(),
            k = __c.z(d.min);
          a = __c.z(d.max);
          y(k >= 1);
          y(a <= 10);
          a = Array.from({ length: a - k + 1 }, (n, p) => ({ yNb: p + k }));
          const l = Z6(e, d.KL, b),
            m = e7();
          return $6(z7, {
            ld: b,
            jg: c,
            lu: d,
            errorMessage: l,
            wN: m,
            l$: !0,
            children: $6(tKc, {
              XGa: b.sizes.Nya,
              gridGap: b.gridGap,
              children: a.map(({ yNb: n }) => {
                var p = Number(g);
                const q = `${h}-${n}`,
                  r =
                    f !== 0
                      ? void 0
                      : k7(() => {
                          d.Xt = String(n);
                          d.Px = !0;
                        });
                p = p === n;
                return g7(
                  "label",
                  {
                    htmlFor: q,
                    className: h7(
                      "dAwWRA",
                      f === 0 && !p && "oKt_Cg",
                      (f === 2 || f === 3) && "HLJxlw",
                      p && "kpt6Eg"
                    ),
                    style: {
                      borderRadius: b.V,
                      padding: `${b.padding.Na}px`,
                      "--dayejg": b.backgroundColor.default,
                      "--1PG0Mg": b.backgroundColor.gh,
                      "--9P_0YQ": b.backgroundColor.active,
                      "--1y49lg": b.backgroundColor.selected,
                      "---3Rdqg": b.backgroundColor.rn,
                      "--Cjk51Q": b.accentColor,
                    },
                    onClick: r,
                    children: [
                      $6("input", {
                        "aria-invalid": !!l,
                        "aria-describedby": l ? m : void 0,
                        checked: p,
                        type: "radio",
                        id: q,
                        name: h,
                        value: n,
                        className: "Mh7mQg",
                        onChange: r,
                        disabled: f === 3,
                        readOnly: f === 2,
                      }),
                      $6("div", {
                        className: "_1TTelg",
                        children: $6(c.Xl, {
                          text: f7(String(n), {
                            "font-family": Nf(
                              Of,
                              b.label.stream.Pi(0),
                              "font-family"
                            ),
                            color: p ? b.Hd.selected : b.Hd.default,
                            "text-align": "center",
                            "font-size": b.sizes.J7,
                          }),
                        }),
                      }),
                    ],
                  },
                  n
                );
              }),
            }),
          });
        });
        var iMc = [
            {
              yba: 1,
              gb: ({ size: a, color: b }) =>
                g7("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  width: a,
                  height: a,
                  children: [
                    $6("path", {
                      fill: b,
                      d: "M12 13.25c2.492 0 3.806 1.625 4.545 3.144l.14.301.028.072a.75.75 0 0 1-1.363.606l-.035-.068-.12-.26C14.571 15.762 13.65 14.75 12 14.75c-1.76 0-2.69 1.151-3.314 2.555a.75.75 0 0 1-1.372-.61C8.024 15.1 9.342 13.25 12 13.25ZM9.402 9.548a.749.749 0 1 1 1.196.904c-.449.593-1.655 1.473-3.389 1.269l-.354-.056-.074-.018a.75.75 0 0 1 .287-1.465l.31.047c1.14.135 1.848-.448 2.024-.681Zm4.146-.146a.75.75 0 0 1 1.05.146c.176.233.885.816 2.024.681l.31-.047a.75.75 0 0 1 .287 1.464l-.075.019-.353.056c-1.734.204-2.94-.676-3.389-1.269a.75.75 0 0 1 .146-1.05Z",
                    }),
                    $6("path", {
                      fill: b,
                      "fill-rule": "evenodd",
                      d: "M12.001 2.2c5.405 0 9.8 4.396 9.8 9.801s-4.396 9.8-9.8 9.8c-5.405 0-9.8-4.396-9.8-9.8 0-5.404 4.395-9.8 9.8-9.8Zm0 1.5c-4.577 0-8.3 3.724-8.3 8.301s3.723 8.3 8.3 8.3c4.577 0 8.3-3.723 8.3-8.3 0-4.577-3.723-8.3-8.3-8.3Z",
                      "clip-rule": "evenodd",
                    }),
                  ],
                }),
              label: J("3Spodw"),
            },
            {
              yba: 2,
              gb: ({ size: a, color: b }) =>
                g7("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  width: a,
                  height: a,
                  children: [
                    $6("path", {
                      "fill-rule": "evenodd",
                      "clip-rule": "evenodd",
                      d: "M12.001 21.802c-5.405 0-9.801-4.397-9.801-9.801S6.596 2.2 12 2.2s9.801 4.396 9.801 9.801-4.397 9.801-9.801 9.801ZM16.188 9.97a1.011 1.011 0 1 1-2.022 0 1.011 1.011 0 0 1 2.022 0Zm-7.363 1.011a1.011 1.011 0 1 0 0-2.022 1.011 1.011 0 0 0 0 2.022ZM3.7 12.001C3.7 7.424 7.424 3.7 12 3.7s8.301 3.724 8.301 8.301-3.724 8.301-8.301 8.301S3.7 16.578 3.7 12.001Z",
                      fill: b,
                    }),
                    $6("path", {
                      "fill-rule": "evenodd",
                      "clip-rule": "evenodd",
                      d: "M12.009 14.458c-1.554 0-2.97.817-3.9 2.15a.875.875 0 0 1-1.436-1c1.213-1.74 3.137-2.9 5.336-2.9 2.2 0 4.123 1.16 5.336 2.9a.875.875 0 0 1-1.435 1c-.93-1.333-2.347-2.15-3.901-2.15Z",
                      fill: b,
                    }),
                  ],
                }),
              label: J("bqTQmw"),
            },
            {
              yba: 3,
              gb: ({ size: a, color: b }) =>
                g7("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  width: a,
                  height: a,
                  children: [
                    $6("path", {
                      fill: b,
                      d: "M16 14.25a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5h8ZM8.825 8.959a1.012 1.012 0 1 1 0 2.024 1.012 1.012 0 0 1 0-2.024Zm6.352 0a1.012 1.012 0 1 1 0 2.023 1.012 1.012 0 0 1 0-2.023Z",
                    }),
                    $6("path", {
                      fill: b,
                      "fill-rule": "evenodd",
                      d: "M12.001 2.2c5.405 0 9.8 4.396 9.8 9.801s-4.396 9.8-9.8 9.8c-5.405 0-9.8-4.396-9.8-9.8 0-5.404 4.395-9.8 9.8-9.8Zm0 1.5c-4.577 0-8.3 3.724-8.3 8.301s3.723 8.3 8.3 8.3c4.577 0 8.3-3.723 8.3-8.3 0-4.577-3.723-8.3-8.3-8.3Z",
                      "clip-rule": "evenodd",
                    }),
                  ],
                }),
              label: J("k/uS7g"),
            },
            {
              yba: 4,
              gb: ({ size: a, color: b }) =>
                $6("svg", {
                  viewBox: "0 0 24 24",
                  xmlns: "http://www.w3.org/2000/svg",
                  width: a,
                  height: a,
                  children: $6("path", {
                    "fill-rule": "evenodd",
                    fill: b,
                    d: "M12.001 21.802C6.59595 21.802 2.19995 17.405 2.19995 12.001C2.19995 6.59695 6.59595 2.19995 12.001 2.19995C17.406 2.19995 21.802 6.59595 21.802 12.001C21.802 17.406 17.405 21.802 12.001 21.802ZM16.188 9.96995C16.188 10.5283 15.7353 10.981 15.177 10.981C14.6186 10.981 14.166 10.5283 14.166 9.96995C14.166 9.41159 14.6186 8.95895 15.177 8.95895C15.7353 8.95895 16.188 9.41159 16.188 9.96995ZM8.82495 10.981C9.38331 10.981 9.83595 10.5283 9.83595 9.96998C9.83595 9.41162 9.38331 8.95898 8.82495 8.95898C8.26659 8.95898 7.81395 9.41162 7.81395 9.96998C7.81395 10.5283 8.26659 10.981 8.82495 10.981ZM16.235 13.164C14.498 16.944 9.57695 17.018 7.76595 13.259C7.27595 12.242 5.76695 13.13 6.25495 14.142C8.60795 19.026 15.478 18.984 17.747 14.047C18.215 13.029 16.706 12.139 16.235 13.164ZM3.69995 12.001C3.69995 7.42395 7.42395 3.69995 12.001 3.69995C16.578 3.69995 20.302 7.42395 20.302 12.001C20.302 16.578 16.578 20.302 12.001 20.302C7.42395 20.302 3.69995 16.578 3.69995 12.001Z",
                  }),
                }),
              label: J("ssYkyg"),
            },
            {
              yba: 5,
              gb: ({ size: a, color: b }) =>
                g7("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  width: a,
                  height: a,
                  children: [
                    $6("path", {
                      fill: b,
                      "fill-rule": "evenodd",
                      d: "M17.799 12.277a.752.752 0 0 1 .951.723c0 3.298-3.156 5.75-6.75 5.75S5.25 16.298 5.25 13a.75.75 0 0 1 .951-.723l.005.002.023.006.094.025c.084.021.208.053.366.09.318.076.775.178 1.323.28 1.1.204 2.551.403 3.988.403 1.437 0 2.887-.2 3.988-.403a26.84 26.84 0 0 0 1.689-.37l.093-.025.024-.006.005-.002Zm-1.537 1.877c-1.15.213-2.699.429-4.262.429-1.563 0-3.113-.216-4.262-.429-.31-.057-.594-.116-.842-.17.54 1.804 2.527 3.266 5.104 3.266s4.563-1.462 5.102-3.266c-.247.054-.53.113-.84.17Z",
                      "clip-rule": "evenodd",
                    }),
                    $6("path", {
                      fill: b,
                      d: "M8.55 8.25c.625 0 1.125.166 1.531.444.291.2.51.443.679.664l.154.212.041.065a.75.75 0 0 1-1.223.855l-.046-.06-.119-.161a1.51 1.51 0 0 0-.336-.338c-.14-.097-.34-.181-.681-.181s-.542.084-.682.18c-.157.109-.29.266-.454.5a.75.75 0 0 1-1.228-.86c.186-.266.444-.609.833-.876.405-.278.906-.444 1.53-.444Zm6.9 0c.625 0 1.126.166 1.531.444.291.2.51.443.68.664l.153.212.041.065a.75.75 0 0 1-1.222.855l-.047-.06-.118-.161a1.512 1.512 0 0 0-.336-.338c-.14-.097-.34-.18-.682-.181-.34 0-.541.084-.681.18-.158.109-.29.266-.454.5a.75.75 0 0 1-1.23-.86c.187-.266.446-.609.834-.876.406-.278.906-.444 1.531-.444Z",
                    }),
                    $6("path", {
                      fill: b,
                      "fill-rule": "evenodd",
                      d: "M12.001 2.2c5.405 0 9.8 4.396 9.8 9.801s-4.396 9.8-9.8 9.8c-5.405 0-9.8-4.396-9.8-9.8 0-5.404 4.395-9.8 9.8-9.8Zm0 1.5c-4.577 0-8.3 3.724-8.3 8.301s3.723 8.3 8.3 8.3c4.577 0 8.3-3.723 8.3-8.3 0-4.577-3.723-8.3-8.3-8.3Z",
                      "clip-rule": "evenodd",
                    }),
                  ],
                }),
              label: J("WKDtIg"),
            },
          ],
          jMc = u7((a) => {
            const b = a.ld,
              c = a.jg,
              d = a.lu,
              e = a.b2,
              f = a.Uq,
              g = d.vH;
            y(d.min != null && d.min >= 1);
            y(d.max != null && d.max <= 5);
            a = iMc.slice(d.min - 1, d.max);
            const h = Z6(e, d.KL, b),
              k = e7(),
              l = e7();
            return $6(z7, {
              ld: b,
              jg: c,
              lu: d,
              errorMessage: h,
              wN: k,
              l$: !0,
              children: $6(tKc, {
                XGa: b.sizes.Nya,
                gridGap: b.gridGap,
                children: a.map(({ yba: m, gb: n, label: p }) => {
                  const q = Number(g),
                    r = g === String(m),
                    t = `${l}-${m}`,
                    w =
                      f === 2 || f === 3
                        ? void 0
                        : k7(() => {
                            d.Xt = String(m);
                          });
                  return g7(
                    "label",
                    {
                      htmlFor: t,
                      className: h7(
                        "r4VAMw",
                        r && "jc6y_A",
                        (f === 2 || f === 3) && "UpIThA",
                        f === 0 && !r && "SMPq5g"
                      ),
                      style: {
                        "--hMlWEg": b.backgroundColor.default,
                        "---127VA": b.backgroundColor.gh,
                        "--9x4z1A": b.backgroundColor.active,
                        "--W5Lfog": b.backgroundColor.selected,
                        "--GtGNYg": b.backgroundColor.rn,
                        "--r8_7Tw": b.accentColor,
                        borderRadius: b.V,
                        padding: `${b.padding.Na}px`,
                      },
                      onClick: w,
                      children: [
                        $6("span", { className: "Mh7mQg", children: p }),
                        $6("input", {
                          "aria-invalid": !!h,
                          "aria-describedby": h ? k : void 0,
                          checked: q === m,
                          type: "radio",
                          id: t,
                          name: l,
                          value: m,
                          className: "Mh7mQg",
                          onChange: w,
                          disabled: f === 3,
                          readOnly: f === 2,
                        }),
                        $6("div", {
                          className: "aOiRWQ",
                          style: { width: b.sizes.Ac, height: b.sizes.Ac },
                          children: $6(n, {
                            size: b.sizes.Ac,
                            color: r ? b.R0.selected : b.R0.default,
                          }),
                        }),
                      ],
                    },
                    m
                  );
                }),
              }),
            });
          });
        var c7 = ["#000000", "#ffffff"];
        var kMc = u7((a) => {
          const b = a.ld,
            c = a.jg,
            d = a.lu,
            e = a.Uq;
          var f = a.b2;
          a = d.vH;
          const g = c.sga,
            h = !!d.KL,
            k = e7(),
            l = d7(
              () =>
                h
                  ? {
                      default: b.borderColor.error,
                      gh: b.borderColor.error,
                      focus: b.borderColor.error,
                    }
                  : e === 0 || e === 1
                  ? {
                      default: b.borderColor.default,
                      gh: b.borderColor.gh,
                      focus: b.borderColor.focus,
                    }
                  : {
                      default: b.borderColor.default,
                      gh: b.borderColor.default,
                      focus: b.borderColor.default,
                    },
              [
                b.borderColor.default,
                b.borderColor.error,
                b.borderColor.focus,
                b.borderColor.gh,
                e,
                h,
              ]
            ),
            m = b.label.stream.Pi(0),
            n = gMc[Nf(Of, m, "font-weight")];
          f = Z6(f, d.KL, b);
          const p = e7();
          return $6(z7, {
            ld: b,
            jg: c,
            lu: d,
            errorMessage: f,
            wN: k,
            l$: !1,
            q9: p,
            children: g7("div", {
              className: "ybpBnQ",
              children: [
                $6(g, {
                  boxSizing: "border-box",
                  id: p,
                  type: "text",
                  inputMode: "numeric",
                  SDa: Nf(Of, m, "font-family"),
                  fontSize: `${b.sizes.J7}px`,
                  Ej: b.Hd,
                  fontWeight: n,
                  value: a ?? "",
                  name: b.id,
                  backgroundColor: "transparent",
                  borderStyle: "solid",
                  outline: "none",
                  borderWidth: b.sizes.sya,
                  rya: l,
                  borderRadius: b.V,
                  ariaInvalid: h,
                  paddingInlineEnd: h ? b.sizes.Ac * 1.5 : void 0,
                  Oc: h ? k : void 0,
                  onChange: k7((q) => {
                    d.Xt = q.target.value;
                  }),
                  onBlur: k7(() => {
                    d.Px = !0;
                  }),
                  padding: b.padding.Na,
                  readOnly: e === 2,
                  disabled: e === 3,
                  width: "100%",
                }),
                h &&
                  $6("div", {
                    className: "_3v99oA",
                    style: { "--3tgqzg": `${b.sizes.Ac * 0.4}px` },
                    children: $6(wKc, { size: b.sizes.Ac }),
                  }),
              ],
            }),
          });
        });
        var lMc = (a) => tb("JWYKDQ", [a]),
          mMc = () => J("jh7u2w"),
          nMc = (a) => tb("Jj1O+A", [a]),
          oMc = (a) => tb("sUWUOA", [a]),
          pMc = (a) => tb("Q5Pg4w", [a]),
          qMc = (a) => tb("4EBAAA", [a]),
          rMc = () => J("orPgUw"),
          sMc = () => J("BtJs5g"),
          tMc = () => J("pgYrWw"),
          uMc = () => J("As1GTA"),
          vMc = () => J("xSH8Og"),
          wMc = () => J("wutQEA"),
          xMc = (a) => tb("Qso6Xw", [a]),
          yMc = () => J("z/bN8g"),
          zMc = (a) => tb("Aa3fvQ", [a]),
          AMc = () => J("2Q9Q+A"),
          BMc = (a) => tb("6QpLYA", [a]),
          CMc = (a) => tb("SWeX4Q", [a]),
          DMc = () => J("nFbxIQ"),
          EMc = () => J("ktnWSg"),
          FMc = (a) => tb("U28wGg", [a]),
          GMc = () => J("VGvKlQ"),
          HMc = (a) => tb("kbfbNQ", [a]),
          IMc = () => J("fNQh9A"),
          JMc = () => J("i3mNPA"),
          KMc = () => J("zt/K0Q"),
          LMc = () => J("z/APcw"),
          MMc = () => J("/Y/V2Q"),
          NMc = () => J("Ahvd0w");
        var BKc = 10 / 14,
          OMc = u7((a) => {
            const b = a.ld,
              c = a.jg,
              d = a.lu,
              e = a.Uq,
              f = a.dFa;
            a = a.b2;
            const g = b.options,
              { vH: h = [], feedback: k } = d,
              l = e7(),
              m = e7(),
              n = n7(() => k.get()?.bN),
              p = n7(() => k.get()?.YKb),
              q = Z6(a, d.KL, b),
              r = e === 0 || e === 1;
            return $6(z7, {
              ld: b,
              jg: c,
              lu: d,
              errorMessage: q,
              wN: l,
              children: $6("div", {
                className: "iaCeXQ",
                style: { gridGap: `${b.rowGap}px` },
                children: g.map((t) => {
                  var w = h.includes(t.id);
                  const v = {
                    Jra: b.Jra,
                    yxb: `select-${m}`,
                    V: b.V,
                    label: t.label,
                    background: b.vA,
                    gi: w,
                    Emb: c.Xl,
                    wN: q ? l : void 0,
                    HJb: b.padding.Na,
                    Xqb: b.sizes.Pqb,
                    Yqb: b.sizes.Rqb,
                    xza: b.sizes.xza,
                    Ac: b.sizes.Ac,
                    Uq: e,
                  };
                  switch (b.type) {
                    case 1:
                      var x = p.get();
                      x = x
                        ? Math.round(
                            (100 * (x.cec.get(t.id) ?? 0)) / (x.total || 1)
                          )
                        : void 0;
                      return zLc(zKc, {
                        ...v,
                        key: t.id,
                        backgroundColor: {
                          default: x != null ? b.iQa.track : b.vA.default,
                          gh: b.vA.gh,
                          active: b.vA.active,
                          selected: x != null ? b.bRa.track : b.vA.selected,
                        },
                        bHa: w ? b.mD.selected : r ? void 0 : b.mD.rn,
                        R0: w ? b.mD.selected : b.mD.default,
                        yKa:
                          x != null
                            ? {
                                value: x,
                                npb: w ? b.bRa.xM : b.iQa.xM,
                                Hd: w ? b.bRa.text : b.iQa.text,
                              }
                            : void 0,
                        onChange: k7(() => {
                          d.lPa(t.id);
                          d.Px = !0;
                          f?.();
                        }),
                      });
                    case 2:
                      return (
                        (w = n.get()),
                        (w =
                          w == null
                            ? 0
                            : w.includes(t.id)
                            ? v.gi
                              ? 4
                              : 2
                            : v.gi
                            ? 3
                            : 1),
                        zLc(AKc, {
                          ...v,
                          key: t.id,
                          vA: b.vA,
                          mD: b.mD,
                          Swb: w,
                          onChange: k7(() => {
                            d.lPa(t.id);
                            d.Px = !0;
                          }),
                        })
                      );
                    case 3:
                      return zLc(zKc, {
                        ...v,
                        key: t.id,
                        onChange: k7(() => {
                          d.lPa(t.id);
                          d.Px = !0;
                        }),
                        R0: w ? b.mD.selected : b.mD.default,
                        bHa: w ? b.mD.selected : r ? void 0 : b.mD.rn,
                        backgroundColor: {
                          default: b.vA.default,
                          selected: b.vA.selected,
                          gh: b.vA.gh,
                          active: b.vA.active,
                        },
                      });
                    default:
                      throw new A(b);
                  }
                }),
              }),
            });
          }),
          xKc = (a) =>
            $6("div", {
              id: a.id,
              className: "_5MHe6g",
              "aria-label": J("i3mNPA"),
              children: g7("svg", {
                width: a.size,
                height: a.size,
                viewBox: "0 0 16 16",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                className: "gBYSAw",
                children: [
                  $6("rect", {
                    width: "16",
                    height: "16",
                    rx: "8",
                    fill: "white",
                  }),
                  $6("rect", {
                    width: "16",
                    height: "16",
                    rx: "8",
                    fill: "#00873D",
                  }),
                  $6("path", {
                    d: "M11.9541 5.09249C11.5708 4.70916 10.9493 4.70916 10.5659 5.09249L6.84653 8.8119L5.44784 7.39414C5.23981 7.18328 4.97538 7.08048 4.70513 7.09454C4.44717 7.10796 4.22126 7.22537 4.05972 7.38474C3.89817 7.54411 3.77772 7.76841 3.76081 8.02616C3.74309 8.2962 3.8423 8.562 4.05032 8.77286L6.14306 10.8941C6.35108 11.105 6.61551 11.2078 6.88577 11.1937C7.14372 11.1803 7.36963 11.0629 7.53118 10.9035L7.53918 10.8955L11.9541 6.48064C12.3374 6.09731 12.3374 5.47582 11.9541 5.09249Z",
                    fill: "white",
                  }),
                ],
              }),
            }),
          yKc = (a) =>
            $6("div", {
              id: a.id,
              className: "_5MHe6g",
              "aria-label": J("As1GTA"),
              children: g7("svg", {
                width: a.size,
                height: a.size,
                viewBox: "0 0 16 16",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                className: "gBYSAw",
                children: [
                  $6("rect", {
                    width: "16",
                    height: "16",
                    rx: "8",
                    fill: "white",
                  }),
                  $6("rect", {
                    width: "16",
                    height: "16",
                    rx: "8",
                    fill: "#C8001E",
                  }),
                  $6("path", {
                    d: "M11.6813 5.85778C12.1063 5.43279 12.1063 4.74374 11.6813 4.31875C11.2564 3.89376 10.5673 3.89376 10.1423 4.31875L8.00005 6.46102L5.85777 4.31874C5.43279 3.89375 4.74374 3.89375 4.31874 4.31874C3.89375 4.74374 3.89375 5.43278 4.31874 5.85778L6.46101 8.00005L4.31883 10.1422C3.89384 10.5672 3.89384 11.2563 4.31883 11.6813C4.74383 12.1063 5.43288 12.1063 5.85786 11.6813L8.00005 9.53908L10.1422 11.6813C10.5672 12.1062 11.2563 12.1062 11.6813 11.6813C12.1062 11.2563 12.1062 10.5672 11.6813 10.1422L9.53908 8.00005L11.6813 5.85778Z",
                    fill: "white",
                  }),
                ],
              }),
            });
        var QMc = u7((a) => {
            const b = a.ld,
              c = a.jg,
              d = a.lu,
              e = a.b2,
              f = a.Uq,
              g = d.a5.ok ? d.a5.value : void 0,
              h = e7(),
              k = e7(),
              l = e7(),
              [m, n] = nKc(null);
            y(d.min != null && d.min >= 1);
            y(d.max != null && d.max <= 10);
            const p = Z6(e, d.KL, b),
              q = f === 0,
              r = f === 0 || f === 1;
            return $6(z7, {
              ld: b,
              jg: c,
              lu: d,
              errorMessage: p,
              wN: k,
              l$: !0,
              children: $6(tKc, {
                XGa: b.Ac,
                gridGap: 0,
                children: Array.from({ length: d.max }, (t, w) => {
                  const v = w + 1;
                  t = `${l}-${v}`;
                  w = GKc(v, g, m);
                  const x = q
                    ? k7(() => {
                        d.Xt = v === g ? "" : String(v);
                        d.Px = !0;
                      })
                    : void 0;
                  return g7(
                    "label",
                    {
                      htmlFor: t,
                      className: h7("Rw_cTw", !r && "g0Fw6w"),
                      style: { "--4yIcLg": b.accentColor },
                      onMouseEnter: q ? () => n(v) : void 0,
                      onMouseLeave: q ? () => n(null) : void 0,
                      children: [
                        $6("input", {
                          "aria-invalid": !!p,
                          "aria-describedby": p ? k : void 0,
                          checked: g === v,
                          type: "radio",
                          id: t,
                          name: h,
                          value: v,
                          "aria-label": tb("1aqRWg", [v]),
                          className: "Mh7mQg",
                          onClick: x,
                          onChange: PMc,
                          disabled: f === 3,
                          readOnly: f === 2,
                        }),
                        w != null
                          ? $6(EKc, {
                              size: b.Ac,
                              color: r
                                ? w === "hover"
                                  ? b.fillColor.gh
                                  : b.fillColor.selected
                                : b.fillColor.rn,
                            })
                          : $6(FKc, {
                              size: b.Ac,
                              color: r
                                ? b.borderColor.default
                                : b.borderColor.rn,
                            }),
                      ],
                    },
                    v
                  );
                }),
              }),
            });
          }),
          PMc = () => {};
        var RMc = u7((a) => {
          const b = a.ld,
            c = a.jg,
            d = a.lu,
            e = a.Uq;
          var f = a.b2;
          a = d.vH;
          const g = c.sga,
            h = c.kwa,
            k = !!d.KL,
            l = e7(),
            m = e === 0 || e === 1;
          var n = d7(
            () =>
              k
                ? {
                    default: b.borderColor.error,
                    gh: b.borderColor.error,
                    focus: b.borderColor.error,
                  }
                : m
                ? {
                    default: b.borderColor.default,
                    gh: b.borderColor.gh,
                    focus: b.borderColor.focus,
                  }
                : {
                    default: b.borderColor.default,
                    gh: b.borderColor.default,
                    focus: b.borderColor.default,
                  },
            [
              b.borderColor.default,
              b.borderColor.error,
              b.borderColor.focus,
              b.borderColor.gh,
              m,
              k,
            ]
          );
          const p = b.label.stream.Pi(0),
            q = gMc[Nf(Of, p, "font-weight")],
            r = e7();
          n = {
            boxSizing: "border-box",
            SDa: Nf(Of, p, "font-family"),
            fontSize: `${b.sizes.J7}px`,
            Ej: m ? b.Hd.default : b.Hd.rn,
            fontWeight: q,
            padding: b.padding.Na,
            paddingInlineEnd: k ? b.sizes.Ac * 1.5 : void 0,
            pab: b.placeholder.color,
            width: "100%",
            rya: n,
            backgroundColor: "transparent",
            borderStyle: "solid",
            outline: "none",
            borderRadius: b.V,
            borderWidth: b.sizes.sya,
            ariaInvalid: k,
            Oc: k ? l : void 0,
          };
          f = Z6(f, d.KL, b);
          return $6(z7, {
            ld: b,
            jg: c,
            lu: d,
            errorMessage: f,
            wN: l,
            l$: !1,
            q9: r,
            children: g7("div", {
              className: "DsSAig",
              children: [
                b.VO > 1
                  ? $6(h, {
                      ...n,
                      rows: b.VO,
                      id: r,
                      name: b.id,
                      placeholder: b.placeholder.text,
                      disabled: e === 3,
                      readOnly: e === 2,
                      onBlur: k7(() => {
                        d.Px = !0;
                      }),
                      onChange: k7((t) => {
                        d.Xt = t.target.value;
                      }),
                      resize: "none",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      value: a ?? "",
                    })
                  : $6(g, {
                      ...n,
                      type: HKc(b.variant),
                      id: r,
                      name: b.id,
                      disabled: e === 3,
                      readOnly: e === 2,
                      onChange: k7((t) => {
                        d.Xt = t.target.value;
                      }),
                      onBlur: k7(() => {
                        d.Px = !0;
                      }),
                      value: a ?? "",
                      placeholder: b.placeholder.text,
                    }),
                k &&
                  $6("div", {
                    className: h7("Xz8a5Q", b.VO > 1 && "XsCoFw"),
                    style: { "--ozZJmw": `${b.sizes.Ac * 0.4}px` },
                    children: $6(wKc, { size: b.sizes.Ac }),
                  }),
              ],
            }),
          });
        });
        var TMc = (a) => {
            var b = a.ld;
            return $6("div", {
              className: h7(
                "vhG7mw",
                "wYAs1w",
                !!(
                  b.type === 4 ||
                  (b.type === 5 && b.variant === 3) ||
                  (b.type === 5 && b.variant === 1)
                ) && "_1MkJMA"
              ),
              children: $6(SMc, { ...a }),
            });
          },
          SMc = u7(({ ld: a, jJ: b, ...c }) => {
            switch (a.type) {
              case 4:
                var d = y7(() => o7(b, a.id, "text"));
                return $6(RMc, { ...c, ld: a, lu: d, Uq: b.Uq });
              case 5:
                return (
                  (d = y7(() => o7(b, a.id, "number"))),
                  $6(UMc, { ...c, ld: a, lu: d, Uq: b.Uq })
                );
              case 1:
              case 2:
              case 3:
                d = y7(() => o7(b, a.id, "select"));
                const e = y7(() => (p7(b, "p") ? () => b.dFa(a.id) : void 0));
                return $6(OMc, { ...c, ld: a, lu: d, Uq: b.Uq, dFa: e });
              default:
                throw new A(a);
            }
          }),
          UMc = ({ ld: a, ...b }) => {
            switch (a.variant) {
              case 1:
                return $6(kMc, { ld: a, ...b });
              case 2:
                return $6(jMc, { ld: a, ...b });
              case 4:
                return $6(hMc, { ld: a, ...b });
              case 3:
                return $6(QMc, { ld: a, ...b });
              default:
                throw new A(a);
            }
          };
        var VMc = u7((a) => {
          var b = a.DB;
          const c = a.jJ;
          a = a.S5.Xl;
          const d = c.Uq,
            e = b.backgroundColor,
            f = b.label;
          b = b.padding;
          return $6("button", {
            className: h7(
              "oA1OOg",
              d === 0 && "MkpYkA",
              (d === 2 || d === 3) && "RUKPJg"
            ),
            style: {
              "--fS0DFQ": e.default,
              "--MD0Pqg": e.gh,
              "--DFILqA": e.active,
              "--Fr9rFw": e.rn,
              paddingInlineStart: b.ta,
              paddingInlineEnd: b.Pa,
              paddingBlockStart: b.na,
              paddingBlockEnd: b.za,
            },
            disabled: d !== 0,
            onClick: k7(() => c.submit()),
            onTouchEnd: (g) => {
              g.stopPropagation();
            },
            children: $6(a, { text: f }),
          });
        });
        var WMc = u7(({ form: a, S5: b, $Da: c, xub: d, jJ: e }) => {
          const f = a.footer,
            g = a.qla,
            h = a.DB,
            k = b.Xl,
            l = ZKc(e),
            m = e.A_,
            n = e.Vq,
            p = e.YTa,
            q = IKc(a);
          return g7("footer", {
            className: "GuCAHg",
            style: {
              paddingInlineStart: `${g.ta}px`,
              paddingInlineEnd: `${g.Pa}px`,
              paddingBlockEnd: `${g.za}px`,
            },
            children: [
              !!h && (n || l === 0) && $6(VMc, { DB: h, S5: b, jJ: e }),
              !n &&
                l !== 0 &&
                $6("div", {
                  style: {
                    paddingBlockStart: `${a.qla.NLb}px`,
                    paddingBlockEnd: `${a.qla.MLb}px`,
                  },
                  children: $6(k, {
                    text: j7(
                      { ...q, "font-size": f.LAb, "font-weight": "bold" },
                      l === 2 ? c.sAa() : c.CFa()
                    ),
                  }),
                }),
              g7("div", {
                style: { paddingBlockStart: `${a.qla.vGb}px` },
                children: [
                  $6("div", {
                    "data-testid": i7.statusText,
                    children: $6(k, {
                      text: j7(
                        { ...q, "font-size": f.jAa },
                        JKc(
                          m,
                          c,
                          () => {
                            var r = p7(e, "p")
                              ? e.K1.get()?.fields.get(
                                  e.form.fields.first().id ?? ""
                                )?.total ?? 0
                              : void 0;
                            return r;
                          },
                          f.APb
                        )
                      ),
                    }),
                  }),
                  f.GAb &&
                    m !== 2 &&
                    $6("div", {
                      className: "Wql4tQ",
                      children: $6("a", {
                        onClick: (r) => {
                          d.onClick && (d.onClick(), r.preventDefault());
                        },
                        href: d.href,
                        target: "_blank",
                        onTouchEnd: (r) => {
                          r.stopPropagation();
                        },
                        children: $6(k, {
                          text: j7(
                            {
                              ...q,
                              "font-size": f.jAa,
                              decoration: "underline",
                            },
                            c.AKa()
                          ),
                        }),
                      }),
                    }),
                  p &&
                    m === 7 &&
                    $6("div", {
                      className: "J8N9SA",
                      children: $6("a", {
                        role: "button",
                        href: "#",
                        onClick: k7((r) => {
                          r.preventDefault();
                          e.Cpb();
                        }),
                        onTouchEnd: (r) => {
                          r.stopPropagation();
                        },
                        children: $6(k, {
                          text: j7(
                            {
                              ...q,
                              "font-size": f.jAa,
                              decoration: "underline",
                            },
                            c.GOa()
                          ),
                        }),
                      }),
                    }),
                ],
              }),
            ],
          });
        });
        var XMc = u7((a) => {
          const b = a.header,
            c = a.jg;
          return g7("div", {
            className: "FnpX4Q",
            style: {
              paddingInlineStart: `${b.padding.ta}px`,
              paddingInlineEnd: `${b.padding.Pa}px`,
              paddingBlockStart: `${b.padding.na}px`,
              paddingBlockEnd: `${b.padding.za}px`,
            },
            id: a.JAb,
            children: [
              b.background &&
                $6("div", {
                  className: "n9ICbQ",
                  children: $6(c.An, { fill: b.background }),
                }),
              $6("div", {
                role: "heading",
                "aria-level": 1,
                children: $6(c.Xl, { text: b.label }),
              }),
            ],
          });
        });
        var YMc = u7(function (a) {
            const b = a.state,
              c = a.$Da,
              d = a.jJ,
              e = a.S5;
            a = a.pyb;
            var f = b.theme;
            const g = b.header,
              h = b.fields,
              k = f.background,
              l = f.V;
            f = f.border;
            const m = e.An,
              n = e7();
            return g7("div", {
              "aria-labelledby": n,
              role: "form",
              className: "_9sCIzQ",
              style: {
                borderRadius: l,
                border: `${f.weight}px solid ${f.color}`,
              },
              children: [
                $6("div", {
                  className: "wNGpBA",
                  children: $6(m, { fill: k }),
                }),
                g7("div", {
                  className: "_6i3kwQ",
                  children: [
                    g && $6(XMc, { header: g, JAb: n, jg: e }),
                    $6("div", {
                      className: "xIuERA",
                      role: "group",
                      style: {
                        rowGap: b.r9.rowGap,
                        paddingBlockStart: `${b.r9.na}px`,
                        paddingInlineStart: `${b.r9.ta}px`,
                        paddingBlockEnd: `${b.r9.za}px`,
                        paddingInlineEnd: `${b.r9.Pa}px`,
                      },
                      children: h.map((p) =>
                        $6(TMc, { ld: p, jJ: d, jg: e, b2: c }, p.id)
                      ),
                    }),
                    $6(WMc, { form: b, $Da: c, S5: e, xub: a, jJ: d }),
                  ],
                }),
              ],
            });
          }),
          DKc = (a, b) => {
            const c = a.stream.ss(0);
            a = {
              ...__c.bG,
              stream: __c.Jg.Gb()
                .attrs({ ...c, color: b })
                .pb(a.stream.ba)
                .build(),
            };
            return zh.create(a);
          };
        var A7 = 0,
          B7 = {
            eDa: A7++,
            $Ca: A7++,
            gDa: A7++,
            GOa: A7++,
            dcb: A7++,
            lDa: A7++,
            dDa: A7++,
            bza: A7++,
            bDa: A7++,
            CFa: A7++,
            aza: A7++,
            TLa: A7++,
            IOa: A7++,
            rRa: A7++,
            jDa: A7++,
            ZCa: A7++,
            cDa: A7++,
            loading: A7++,
            TIa: A7++,
            kDa: A7++,
            offline: A7++,
            fDa: A7++,
            iDa: A7++,
            sRa: A7++,
            hDa: A7++,
            aDa: A7++,
            sAa: A7++,
            mDa: A7++,
            AKa: A7++,
          },
          ZMc = class {
            static G(a) {
              K(a, { AX: x7.shallow });
            }
            getText(a, b, c) {
              a = this.AX?.[a];
              c?.length
                ? a
                  ? ((b = this.document.language),
                    (c = new __c.ub(a, b ? __c.Laa(b) : void 0, __c.Maa, {
                      ignoreTag: !0,
                    }).format(Object.fromEntries(Object.entries(c)))))
                  : (c = b(...c))
                : (c = a || b());
              return c;
            }
            hDa(...a) {
              return this.getText(B7.hDa, HMc, a);
            }
            bDa() {
              return this.getText(B7.bDa, rMc);
            }
            sAa() {
              return this.getText(B7.sAa, JMc);
            }
            CFa() {
              return this.getText(B7.CFa, uMc);
            }
            TLa() {
              return this.getText(B7.TLa, vMc);
            }
            TIa(...a) {
              return this.getText(B7.TIa, BMc, a);
            }
            dcb(...a) {
              return this.getText(B7.dcb, oMc, a);
            }
            offline() {
              return this.getText(B7.offline, DMc);
            }
            loading() {
              return this.getText(B7.loading, AMc);
            }
            IOa() {
              return this.getText(B7.IOa, wMc);
            }
            sRa() {
              return this.getText(B7.sRa, LMc);
            }
            rRa() {
              return this.getText(B7.rRa, sMc);
            }
            aza() {
              return this.getText(B7.aza, MMc);
            }
            bza() {
              return this.getText(B7.bza, tMc);
            }
            AKa() {
              return this.getText(B7.AKa, GMc);
            }
            fDa() {
              return this.getText(B7.fDa, EMc);
            }
            mDa() {
              return this.getText(B7.mDa, KMc);
            }
            aDa() {
              return this.getText(B7.aDa, IMc);
            }
            $Ca() {
              return this.getText(B7.$Ca, mMc);
            }
            jDa(...a) {
              return this.getText(B7.jDa, xMc, a);
            }
            lDa(...a) {
              return this.getText(B7.lDa, pMc, a);
            }
            kDa(...a) {
              return this.getText(B7.kDa, CMc, a);
            }
            cDa(...a) {
              return this.getText(B7.cDa, zMc, a);
            }
            eDa(...a) {
              return this.getText(B7.eDa, lMc, a);
            }
            dDa(...a) {
              return this.getText(B7.dDa, qMc, a);
            }
            gDa(...a) {
              return this.getText(B7.gDa, nMc, a);
            }
            iDa(...a) {
              return this.getText(B7.iDa, FMc, a);
            }
            ZCa() {
              return this.getText(B7.ZCa, yMc);
            }
            GOa() {
              return this.getText(B7.GOa, NMc);
            }
            constructor(a) {
              this.document = a;
              this.AX = (ZMc.G(this), void 0);
              s7(
                () => a.language,
                () => LKc(this),
                { fireImmediately: !0 }
              );
            }
          };
        var $Mc = class extends ZMc {};
        var aNc = {
          xe: "form_widget_interacted",
          Kf(a) {
            return __c.Qo({
              form_id: a.FN,
              form_type: a.aEa,
              action_group: a.Vga,
              action: a.action,
              location: a.location,
              linked_design_id: a.G7b,
              toggle_value: a.uL,
              editing_context: a.Od == null ? void 0 : __c.Ro(a.Od),
              performance_context: a.he == null ? void 0 : __c.So(a.he),
              question_type: a.sfc,
            });
          },
        };
        var C7 = class {
          static G(a) {
            K(a, { b5: n7, Px: x7.ref, a5: n7, VTa: n7, Wdb: n7, KL: n7 });
          }
          reset() {
            this.Px = !1;
            this.Xt = this.empty;
          }
          get b5() {}
          get vH() {
            return this.context.mode === "edit" ? this.empty : this.Xt;
          }
          get a5() {
            if (this.isEmpty())
              return this.required ? Aa({ uF: "required" }) : (0, __c.xa)();
            const a = this.hMa(this.vH);
            if (a.ok) {
              const b = this.VTa(a.value);
              if (b.state === "invalid") return Aa(b.error);
            }
            return a;
          }
          get VTa() {
            const a = this.b5?.filter((b) => !!b);
            return a?.length ? jKc(a) : vm;
          }
          get Wdb() {
            return this.a5.map(() =>
              this.isEmpty() ? void 0 : this.serialize(this.vH)
            );
          }
          get KL() {
            return this.Px && !this.a5.ok && this.context.mode === "interact"
              ? this.a5.error
              : void 0;
          }
          get required() {
            return !!this.ld.required;
          }
          isEmpty() {
            const a = this.vH;
            return a.length === 0
              ? !0
              : typeof a === "string"
              ? (a != null && a.trim().length > 0 ? vm() : wm()).state ===
                "invalid"
              : !1;
          }
          constructor(a, b, c) {
            this.ld = a;
            this.context = b;
            this.feedback = c;
            this.Px = (C7.G(this), !1);
            s7(
              () => lKc(this.context.Una),
              (d) => {
                d &&
                  ((this.Xt = (d = d.vob.get(this.ld.id ?? ""))
                    ? this.ua(d)
                    : this.empty),
                  (this.Px = !1));
              }
            );
          }
        };
        var bNc = /^\s*-?(?:\d+[, ])*(?:\d*\.)?\d*\s*$/,
          cNc = /[\s,]+/g,
          XKc = class extends C7 {
            static G(a) {
              K(a, { Xt: x7.ref });
            }
            get min() {
              return this.ld.min;
            }
            get max() {
              return this.ld.max;
            }
            get b5() {
              return [SKc({ min: this.ld.min, max: this.ld.max })];
            }
            hMa(a) {
              return a.length <= 50 &&
                bNc.test(a) &&
                ((a = a.replace(cNc, "")),
                (a = Number(a)),
                !isNaN(a) && isFinite(a))
                ? (0, __c.xa)(a)
                : Aa({ uF: "invalid_format" });
            }
            serialize(a) {
              return {
                type: 2,
                q9: this.ld.id ?? "",
                On: this.ld.label.text.stream.ba,
                value: a,
              };
            }
            ua(a) {
              return RKc(a).GU;
            }
            constructor(...a) {
              super(...a);
              this.type = (XKc.G(this), "number");
              this.Xt = this.empty = "";
            }
          };
        var VKc = class extends C7 {
          static G(a) {
            K(a, {
              Xt: x7.ref,
              Q9a: n7({ equals: hLc.shallow }),
              b5: n7,
              TJa: n7,
            });
          }
          get Q9a() {
            return new Set(this.ld.options.map(({ id: a }) => a ?? ""));
          }
          get b5() {
            return [TKc({ max: UKc(this.ld.V1) })];
          }
          hMa(a) {
            return a.every((b) => this.Q9a.has(b))
              ? (0, __c.xa)(a.slice())
              : Aa({ uF: "unknown_option_id" });
          }
          serialize(a) {
            return {
              type: 0,
              q9: this.ld.id ?? "",
              On: this.ld.label.text.stream.ba,
              xMa: a,
              options: this.TJa,
            };
          }
          ua(a) {
            return QKc(a, this.TJa).GU;
          }
          get TJa() {
            return this.ld.options.map((a) => ({
              id: a.id ?? "",
              label: a.label.text.stream.ba,
            }));
          }
          constructor(...a) {
            super(...a);
            this.type = (VKc.G(this), "select");
            this.empty = [];
            this.Xt = [];
            this.lPa = (b) => {
              const c = this.vH;
              this.Xt = c?.includes(b)
                ? c.filter((d) => d !== b)
                : UKc(this.ld.V1) > 1 && c?.length
                ? [...c, b]
                : [b];
            };
          }
        };
        var WKc = class extends C7 {
          static G(a) {
            K(a, { Xt: x7.ref });
          }
          get b5() {
            const a = uc("b9892c2d", 500);
            return [
              a != null ? TKc({ min: 0, max: a }) : void 0,
              this.ld.variant.type === "e"
                ? iKc(__c.pIb, { uF: "invalid_email" })
                : void 0,
            ];
          }
          hMa(a) {
            return (0, __c.xa)(a.trim());
          }
          serialize(a) {
            return {
              type: 1,
              q9: this.ld.id ?? "",
              On: this.ld.label.text.stream.ba,
              value: a,
            };
          }
          ua(a) {
            return RKc(a).GU;
          }
          constructor(...a) {
            super(...a);
            this.type = (WKc.G(this), "text");
            this.Xt = this.empty = "";
          }
        };
        var dNc = class {
          static G(a) {
            K(a, { Una: n7, fN: n7 });
          }
          get Una() {
            if (!this.FF || !this.Oo) return { status: 1, data: void 0 };
            const a = this.Oo.getSettings(this.formData.SA);
            switch (a.status) {
              case 2:
              case 3:
                return a;
              case 1:
                return gLc(this.FF, {
                  bt: this.formData.bt,
                  submitter: a.data.HOa,
                });
              default:
                throw new A(a);
            }
          }
          get fN() {
            if (!this.Oo) return $X();
            const a = this.Oo.getSettings(this.formData.SA);
            return kKc(a, {
              VK: (b) => ({ bt: this.formData.bt, submitter: b.HOa }),
            });
          }
          get mode() {
            return this.ZDa.get()?.getContext(this.formData.id)
              ? "edit"
              : "interact";
          }
          constructor(a, b, c, d) {
            this.formData = a;
            this.Oo = b;
            this.FF = c;
            this.ZDa = d;
            dNc.G(this);
          }
        };
        var cLc = Symbol(),
          eNc = class {
            static G(a) {
              K(a, {
                RU: x7.ref,
                pgb: n7,
                XJ: x7.ref,
                bN: n7,
                BDa: n7({ equals: hLc.structural }),
                rQ: n7,
                A_: n7,
                Uq: n7,
                WTa: n7,
                YTa: n7,
              });
            }
            get pgb() {
              if (!this.Oo) return "upsert";
              const a = this.Oo.getSettings(this.form.SA);
              return Y6(a, {
                VK: ({ njb: b }) => {
                  switch (b) {
                    case "single":
                      return "upsert";
                    case "multiple":
                      return "create";
                    default:
                      throw new A(b);
                  }
                },
                loading: () => "upsert",
                error: () => "upsert",
              });
            }
            get bN() {
              const a = this.Oo?.getSettings(this.form.SA);
              return a?.status === 1 ? a.data.bN : void 0;
            }
            get BDa() {
              var a = lKc(this.context.Una);
              if (a) {
                {
                  var b = this.XJ;
                  a = a != null ? this.K1.get() : void 0;
                  var c = this.bN;
                  b = b?.ok ? b.value.zxb : b?.error.zxb;
                  const g = new Map();
                  if (b?.size || a?.fields?.size || c?.size) {
                    var d = new Set([
                      ...(b?.keys() || []),
                      ...(a?.fields.keys() || []),
                      ...(c?.keys() || []),
                    ]);
                    for (f of d) {
                      d = b?.get(f)?.feedback;
                      var e = a?.fields.get(f);
                      e = e ? { YKb: e } : void 0;
                      const h = c?.get(f);
                      d = { ...d, ...e, ...(h ? { bN: h } : void 0) };
                      Object.keys(d).length > 0 && g.set(f, d);
                    }
                  }
                  var f = g;
                }
              } else f = new Map();
              return f;
            }
            get rQ() {
              return this.RU
                ? 2
                : Y6(this.context.Una, {
                    VK: (a) => (a == null ? 1 : 3),
                    loading: () => 4,
                    error: () => 1,
                  });
            }
            get A_() {
              return this.eb?.status === 2
                ? 2
                : this.kJ && this.Oo && this.FF
                ? this.rQ === 2
                  ? 6
                  : this.rQ === 3
                  ? 7
                  : this.rQ === 4
                  ? 3
                  : Y6(this.context.fN, {
                      VK: ({ submitter: a }) => (a?.type === "USER" ? 0 : 1),
                      loading: () => 3,
                      error: () => 4,
                    })
                : 5;
            }
            get Uq() {
              return this.A_ === 6 || (this.A_ === 7 && !p7(this, "p"))
                ? 2
                : this.A_ === 5
                ? 1
                : this.WTa
                ? 0
                : 3;
            }
            get WTa() {
              if (!this.kJ || this.context.mode !== "interact") return !1;
              switch (this.A_) {
                case 1:
                case 0:
                  return !0;
                case 7:
                  return p7(this, "p");
                default:
                  return !1;
              }
            }
            get YTa() {
              if (!uc("dfc8e58c", !1) || p7(this, "p")) return !1;
              const a = this.Oo?.getSettings(this.form.SA);
              return a?.status === 1 ? a.data.njb === "multiple" : !1;
            }
            get Vq() {
              return this.context.mode === "edit";
            }
            constructor(a, b, c, d, e, f, g, h) {
              this.form = a;
              this.kJ = b;
              this.Oo = c;
              this.FF = d;
              this.ZDa = e;
              this.eb = f;
              this.ma = g;
              this.Ug = h;
              this.CDa = (eNc.G(this), new Map());
              this.RU = !1;
              this.K1 = x7.box();
              this.submit = DLc(function () {
                const k = this,
                  l = m7(!0)();
                return (function* () {
                  l.r();
                  try {
                    var m = k.kJ;
                    const t = k.FF;
                    var n = k.context;
                    const w = k.ma,
                      v = k.form.fields,
                      x = k.form.SA,
                      B = k.form.bt,
                      C = k.form.id,
                      D = k.form.type;
                    var p =
                      (k.rQ === 1 || (p7(k, "p") && k.rQ === 3)) &&
                      k.context.mode === "interact";
                    if (m && p && t && n.fN.status === 1) {
                      p = !0;
                      var q = n.fN.data;
                      n = [];
                      for (const F of v) {
                        const L = o7(k, F.id ?? "");
                        L.Px = !0;
                        const M = L.Wdb;
                        M.ok
                          ? p && M.value != null && n.push(M.value)
                          : (p = !1);
                      }
                      if (p)
                        if (n.length === 0) k.XJ = Aa({ uF: 5, gcb: !1 });
                        else {
                          k.RU = !0;
                          try {
                            const F = l.r(
                              yield l.s(
                                m.a8b({ SA: x, bt: B, vob: n, mode: k.pgb })
                              )
                            );
                            k.XJ = fLc(F);
                            if (F.ok) {
                              m = t;
                              var r = F.value.Ghc;
                              const L = r7(q);
                              m.xea.set(L, r);
                              m.gO.set(L, "initialized");
                              w?.track(aNc, {
                                FN: C,
                                aEa: D,
                                Vga: "interacted",
                                action: "form_submitted",
                                location: "in_form",
                              });
                            }
                          } finally {
                            l.r(), (k.RU = !1);
                          }
                        }
                      else k.XJ = Aa({ uF: 6, gcb: !1 });
                      k.XJ.ok || dLc(k, k.XJ.error);
                    }
                  } finally {
                    l.s();
                  }
                })();
              });
              this.Cpb = () => {
                this.FF &&
                  this.context.fN.status === 1 &&
                  ((this.XJ = void 0),
                  this.FF.s3(this.context.fN.data),
                  eLc(this));
              };
              this.s3 = DLc(function () {
                const k = this,
                  l = m7(!0)();
                return (function* () {
                  l.r();
                  try {
                    const m = k.kJ,
                      n = k.FF,
                      p = k.context,
                      q = k.form.bt,
                      r =
                        (k.rQ === 1 || (p7(k, "p") && k.rQ === 3)) &&
                        k.context.mode === "interact";
                    if (m && r && n && p.fN.status === 1) {
                      k.RU = !0;
                      try {
                        l.r(yield l.s(m.s3({ bt: q }))).ok
                          ? (k.ma?.track(aNc, {
                              FN: k.form.id,
                              aEa: "poll",
                              Vga: "interacted",
                              action: "response_unsubmitted",
                              location: "in_form",
                            }),
                            n.s3(p.fN.data),
                            (k.XJ = void 0))
                          : k.Ug?.DE({
                              tG: J("kgHTHw"),
                              group: cLc,
                              DB: {
                                JM: J("mQhziQ"),
                                onClick: k7(() => k.s3()),
                              },
                            });
                      } finally {
                        l.r(), (k.RU = !1);
                      }
                    }
                  } finally {
                    l.s();
                  }
                })();
              });
              this.dFa = DLc(function (k) {
                const l = this,
                  m = m7(!0)();
                return (function* () {
                  m.r();
                  try {
                    o7(l, k, "select").isEmpty()
                      ? (l.ma?.track(aNc, {
                          FN: l.form.id,
                          aEa: "poll",
                          Vga: "interacted",
                          action: "response_unsubmitted",
                          location: "in_form",
                        }),
                        m.r(yield m.s(l.s3())))
                      : m.r(yield m.s(l.submit()));
                  } finally {
                    m.s();
                  }
                })();
              });
              s7(
                () => a.bt,
                () => {
                  this.XJ = void 0;
                  this.K1.set(void 0);
                  p7(this, "p") && eLc(this);
                }
              );
              this.context = new dNc(a, c, d, e);
              bLc(this);
            }
          };
        var fNc = class {
          static G(a) {
            K(a, { xea: x7.shallow, gO: x7.shallow });
          }
          s3(a) {
            a = r7(a);
            this.xea.delete(a);
          }
          constructor(a, b, c) {
            this.kJ = a;
            this.Oo = b;
            this.formData = c;
            this.xea = (fNc.G(this), new Map());
            this.gO = new Map();
          }
        };
        var D7 = Object.freeze({
          aj: 16,
          ck: 16,
          I4b: 1.5625,
          MT: { kr: 1.25, jr: 1.25, xu: 1 },
          footer: {
            fKb: 0.625,
            gKb: 1.25,
            kr: 1.25,
            jr: 1.25,
            pca: 0.5,
            mec: 0.5,
            lec: 1.25,
          },
          header: { oca: 1.25, xu: 1, kr: 1.25, jr: 1.25 },
        });
        var jLc = ["#cccccc", "#333333"];
        var gNc = uc("4073adf", !1),
          nLc = class {
            get header() {
              if (!this.Xa.N0) return new hNc(this.formData, this.Xa);
            }
            get fields() {
              const a = this.formData.type;
              return this.formData.fields.map((b) => {
                switch (b.type) {
                  case "select":
                    switch (b.variant?.type) {
                      case "p":
                        return new iNc(b, this.Xa);
                      case "q":
                        return new jNc(b, this.Xa);
                      case void 0:
                        switch (a) {
                          case "quiz":
                            return new jNc(b, this.Xa);
                          case "poll":
                            return new iNc(b, this.Xa);
                          default:
                            throw new A(a);
                        }
                      case "r":
                        return new kNc(b, this.Xa);
                      default:
                        throw new A(b.variant);
                    }
                  case "text":
                    switch (b.variant.type) {
                      case "f":
                        return new lNc(b, this.Xa);
                      case "e":
                        return new mNc(b, this.Xa);
                      default:
                        throw new A(b.variant);
                    }
                  case "number":
                    switch (b.variant.type) {
                      case "a":
                        return new nNc(b, this.Xa);
                      case "b":
                        return new oNc(b, this.Xa);
                      case "c":
                        return new pNc(b, this.Xa);
                      case "d":
                        return new qNc(b, this.Xa);
                      default:
                        throw new A(b.variant);
                    }
                  default:
                    throw new A(b);
                }
              });
            }
            get DB() {
              if (
                (this.fields.length !== 1 || this.fields[0].type !== 1) &&
                this.formData.footer.ref
              )
                return {
                  backgroundColor: {
                    default: this.Xa.Ba.accentColor,
                    gh: this.Xa.Ba.Rnb,
                    active: this.Xa.Ba.Qnb,
                    rn: this.Xa.Ba.Tnb,
                  },
                  label: this.formData.footer.ref?.label.text,
                  padding: {
                    na: this.Xa.ck * 0.64,
                    za: this.Xa.ck * 0.64,
                    ta: this.Xa.ck * 0.64,
                    Pa: this.Xa.ck * 0.64,
                  },
                };
            }
            get Wf() {
              return kKc(this.Xa.Wf, { VK: (a) => ({ submitter: a.HOa }) });
            }
            get footer() {
              const a =
                  gNc &&
                  Y6(this.Xa.Wf, { VK: (c) => !!c.Nfc, default: () => !1 }),
                b = this.Xa.aj;
              return {
                LAb: b * sLc,
                jAa: b * 0.625,
                GAb: a,
                APb: mLc(this.fields),
                Hd: this.Xa.Ba.oVa,
              };
            }
            get r9() {
              const a = this.Xa.ck,
                b = this.formData.MT?.ref;
              return {
                na: a * 1,
                ta: a * (b?.kr ?? D7.MT.kr),
                Pa: a * (b?.jr ?? D7.MT.jr),
                za: a * (b?.xu ?? D7.MT.xu),
                rowGap: a * 2,
              };
            }
            get qla() {
              const a = !!this.DB,
                b = this.Xa.ck;
              return {
                za:
                  b *
                  (this.formData.footer.ref?.xu ??
                    (a ? D7.footer.fKb : D7.footer.gKb)),
                ta: b * (this.formData.footer.ref?.kr ?? D7.footer.kr),
                Pa: b * (this.formData.footer.ref?.jr ?? D7.footer.jr),
                vGb:
                  b *
                  (this.formData.footer.ref?.pca ?? (a ? D7.footer.pca : 0)),
                NLb: b * 0.64,
                MLb: b * 0.64,
              };
            }
            constructor(a, b) {
              this.formData = a;
              this.Xa = new rNc(a, b);
              this.theme = new sNc(a, this.Xa);
            }
          },
          rNc = class {
            static G(a) {
              K(a, { Ba: n7 });
            }
            get Ba() {
              return kLc(
                this.BP,
                this.Dra,
                this.RUb,
                this.formData.header.ref?.background?.ref
              );
            }
            get BP() {
              return uKc(this.formData.Qca);
            }
            get Dra() {
              return uKc(this.formData.Bda);
            }
            get direction() {
              return this.formData.direction === "r" ? "r" : "l";
            }
            get Wf() {
              return this.Oo
                ? this.Oo.getSettings(this.formData.SA)
                : { status: 2 };
            }
            get CHb() {
              return this.formData.fields.count();
            }
            get N0() {
              return this.formData.N0
                ? !0
                : (this.formData.qFa ||
                    this.formData.title.ref?.label == null) &&
                    this.formData.Isa === !1;
            }
            get KDa() {
              return this.CHb === 1 && (this.formData.Isa ?? !0);
            }
            get aj() {
              if (this.formData.aj) return this.formData.aj;
              const a = Nf(Of, this.dla.label.text.stream.Pi(0), "font-size");
              return this.KDa ? a / (this.dla.cHa ?? 1.5625) : a;
            }
            get ck() {
              return this.formData.ck ?? 16;
            }
            get RUb() {
              return this.dla.WJ === "u"
                ? Nf(Of, this.dla.label.text.stream.Pi(0), "color")
                : void 0;
            }
            get dla() {
              return __c.z(this.formData.fields.first(), "Malformed form data");
            }
            constructor(a, b) {
              this.formData = a;
              this.Oo = b;
              rNc.G(this);
            }
          },
          sNc = class {
            get background() {
              return this.formData.Bda;
            }
            get border() {
              return this.formData.border;
            }
            get V() {
              return this.formData.V ?? 0;
            }
            get fontFamily() {
              return this.formData.yja;
            }
            get direction() {
              return this.formData.direction === "r" ? "r" : "l";
            }
            constructor(a, b) {
              this.formData = a;
              this.Xa = b;
            }
          },
          hNc = class {
            get background() {
              return (
                this.formData.header?.ref?.background.ref ?? this.formData.Qca
              );
            }
            get label() {
              var a = this.formData.fields.first();
              return (a = this.Xa.KDa
                ? a.label.text
                : this.formData.title?.ref?.label)
                ? tNc(a, this.Xa.direction)
                : f7("", {
                    "font-size": this.Xa.aj * 1.953,
                    direction: lLc(this.Xa.direction),
                  });
            }
            get padding() {
              const a = this.formData.header.ref;
              return {
                na: this.Xa.ck * (a?.oca ?? D7.header.oca),
                za: this.Xa.ck * (a?.xu ?? D7.header.xu),
                ta: this.Xa.ck * (a?.kr ?? D7.header.kr),
                Pa: this.Xa.ck * (a?.jr ?? D7.header.jr),
              };
            }
            constructor(a, b) {
              this.formData = a;
              this.Xa = b;
            }
          },
          uNc = class {
            get id() {
              return this.ld.id || "";
            }
            get label() {
              return tNc(this.ld.label.text, this.Xa.direction);
            }
            get rfb() {
              return !this.Xa.KDa;
            }
            get accentColor() {
              return this.Xa.Ba.accentColor;
            }
            get errorColor() {
              return this.Xa.Ba.errorColor;
            }
            get Owb() {
              return this.Xa.aj * 0.8;
            }
            get aj() {
              return this.Xa.aj;
            }
            get ck() {
              return this.Xa.ck;
            }
            get padding() {
              return { WDb: this.Xa.ck * 0.512, Na: this.Xa.ck * 0.64 };
            }
            constructor(a, b) {
              this.ld = a;
              this.Xa = b;
            }
          },
          vNc = class extends uNc {
            get placeholder() {
              return {
                color: a7(this.Xa.Ba.JB, 0.5),
                text: this.ld.placeholder || "",
              };
            }
            get V() {
              return this.ld.V ?? 8;
            }
            get borderColor() {
              return {
                default: this.Xa.Ba.lAa,
                gh: this.Xa.Ba.nAa,
                focus: this.Xa.Ba.mAa,
                error: this.Xa.Ba.errorColor,
              };
            }
            get Hd() {
              return { default: this.Xa.Ba.JB, rn: this.Xa.Ba.Fha };
            }
            get sizes() {
              return {
                J7: this.Xa.aj * 1,
                Ac: this.Xa.aj * 1.5,
                sya: this.Xa.aj * 0.0625,
              };
            }
            constructor(...a) {
              super(...a);
              this.type = 4;
            }
          },
          lNc = class extends vNc {
            get VO() {
              return this.ld.variant.VO;
            }
            constructor(...a) {
              super(...a);
              this.variant = 2;
            }
          },
          mNc = class extends vNc {
            constructor(...a) {
              super(...a);
              this.VO = this.variant = 1;
            }
          },
          E7 = class extends uNc {
            get V() {
              return this.ld.V ?? 8;
            }
            constructor(...a) {
              super(...a);
              this.type = 5;
            }
          },
          nNc = class extends E7 {
            get borderColor() {
              return {
                default: this.Xa.Ba.lAa,
                gh: this.Xa.Ba.nAa,
                focus: this.Xa.Ba.mAa,
                error: this.Xa.Ba.errorColor,
              };
            }
            get Hd() {
              return this.Xa.Ba.JB;
            }
            get sizes() {
              return {
                J7: this.Xa.aj * 1,
                Ac: this.Xa.aj * 1.5,
                sya: this.Xa.aj * 0.0625,
              };
            }
            get gridGap() {
              return this.Xa.ck * 0.41;
            }
            constructor(...a) {
              super(...a);
              this.variant = 1;
            }
          },
          oNc = class extends E7 {
            get backgroundColor() {
              return {
                default: this.Xa.Ba.O7,
                gh: this.Xa.Ba.P7,
                active: this.Xa.Ba.Yia,
                selected: this.Xa.Ba.Zia,
                error: this.Xa.Ba.errorColor,
                rn: this.Xa.Ba.UZ,
              };
            }
            get R0() {
              return { default: this.Xa.Ba.JB, selected: this.Xa.Ba.j6 };
            }
            get sizes() {
              return { Nya: this.Xa.aj * 2.5, Ac: this.Xa.aj * 1.953 };
            }
            get gridGap() {
              return this.Xa.ck * 0.41;
            }
            constructor(...a) {
              super(...a);
              this.variant = 2;
            }
          },
          pNc = class extends E7 {
            get borderColor() {
              return { default: this.Xa.Ba.JB, rn: this.Xa.Ba.Fha };
            }
            get fillColor() {
              return {
                gh: this.Xa.Ba.P7,
                selected: this.Xa.Ba.Zia,
                rn: this.Xa.Ba.UZ,
              };
            }
            get Ac() {
              return this.Xa.aj * 2.2;
            }
            get gridGap() {
              return this.Xa.ck * 0.41;
            }
            constructor(...a) {
              super(...a);
              this.variant = 3;
            }
          },
          qNc = class extends E7 {
            get backgroundColor() {
              return {
                default: this.Xa.Ba.O7,
                gh: this.Xa.Ba.P7,
                active: this.Xa.Ba.Yia,
                selected: this.Xa.Ba.Zia,
                error: this.Xa.Ba.errorColor,
                rn: this.Xa.Ba.UZ,
              };
            }
            get Hd() {
              return { default: this.Xa.Ba.JB, selected: this.Xa.Ba.j6 };
            }
            get sizes() {
              return { Nya: this.Xa.aj * 2.5, J7: this.Xa.aj * 1 };
            }
            get gridGap() {
              return this.Xa.ck * 0.41;
            }
            constructor(...a) {
              super(...a);
              this.variant = 4;
            }
          },
          xNc = class extends uNc {
            get options() {
              return this.ld.options.map((a) => new wNc(a, this.Xa));
            }
            get vA() {
              return {
                default: this.Xa.Ba.O7,
                gh: this.Xa.Ba.P7,
                active: this.Xa.Ba.Yia,
                selected: this.Xa.Ba.Zia,
                error: this.Xa.Ba.errorColor,
                rn: this.Xa.Ba.UZ,
              };
            }
            get mD() {
              return {
                default: this.Xa.Ba.JB,
                selected: this.Xa.Ba.j6,
                rn: this.Xa.Ba.Fha,
              };
            }
            get Jra() {
              return this.ld.V1 !== void 0 && this.ld.V1 !== 1 ? "m" : "s";
            }
            get V() {
              return this.ld.V ?? 8;
            }
            get rowGap() {
              return 0.512 * this.Xa.ck;
            }
            get sizes() {
              return {
                Ac: this.Xa.aj * 1,
                xza: this.Xa.aj * 1,
                Pqb: this.Xa.aj * 0.5,
                Rqb: this.Xa.aj * 0.625,
              };
            }
          },
          jNc = class extends xNc {
            static G(a) {
              K(a, { Wf: n7 });
            }
            get Wf() {
              return Y6(this.Xa.Wf, {
                VK: (a) =>
                  (a = a.bN.get(this.id) ?? [])
                    ? { status: 1, data: { tAa: a } }
                    : $X(),
                loading: () => ({ status: 2 }),
                error: () => $X(),
              });
            }
            constructor(...a) {
              super(...a);
              this.type = (jNc.G(this), 2);
            }
          },
          iNc = class extends xNc {
            get bRa() {
              return {
                text: this.Xa.Ba.j6,
                track: this.Xa.Ba.Snb,
                xM: this.Xa.Ba.accentColor,
              };
            }
            get iQa() {
              return {
                text: this.Xa.Ba.JB,
                track: this.Xa.Ba.UZ,
                xM: this.Xa.Ba.O7,
              };
            }
            constructor(...a) {
              super(...a);
              this.type = 1;
            }
          },
          kNc = class extends xNc {
            constructor(...a) {
              super(...a);
              this.type = 3;
            }
          },
          wNc = class {
            get id() {
              return this.option.id || "";
            }
            get label() {
              return tNc(this.option.label.text, this.Xa.direction);
            }
            constructor(a, b) {
              this.option = a;
              this.Xa = b;
            }
          },
          tNc = GLc((a, b) => {
            const c = zh.create(zh.snapshot(a));
            ELc(() => {
              c.stream.setAttributes({ direction: lLc(b) });
            });
            return c;
          });
        var yNc = class {
          static G(a) {
            K(a, { rZ: x7.shallow });
          }
          getSettings(a) {
            const b = a || "",
              c = this.rZ.get(b);
            if (c) return c;
            q7(() => this.rZ.set(b, { status: 2 }));
            this.kJ.M5b(a).then(
              l7.wrap((d) => {
                q7(() => {
                  this.rZ.set(b, d.ok ? { status: 1, data: d.value } : $X());
                });
              }),
              l7.wrap(() => {
                q7(() => {
                  this.rZ.set(b, $X());
                });
              })
            );
            return __c.z(this.rZ.get(b));
          }
          constructor(a) {
            this.kJ = a;
            this.rZ = (yNc.G(this), new Map());
          }
        };
        var xLc = { [1]: "p", [2]: "q", [3]: "r" },
          wLc = { [1]: "a", [2]: "b", [3]: "c", [4]: "d" };
        var zNc = __c.S1()(() => ({ createForm: qLc }));
        var ANc;
        ANc = __c.nw()(
          ({ yI: { ma: a, Ug: b, eb: c }, mi: { a1: d, Cj: e } }) => {
            function f({ FN: l, Rh: m }) {
              u(!0);
              l = __c.wB(
                __c.wB(
                  new __c.DOa("/form-data-processing"),
                  "formUrl",
                  window.location.href
                ),
                "formId",
                l
              );
              m && __c.wB(l, "designId", m);
              const n = window.location.origin + __c.xB(l);
              return {
                href: encodeURIComponent(n),
                onClick: e
                  ? () => {
                      e.Toa(new __c.Vx({ uri: n, target: 1 }));
                    }
                  : void 0,
              };
            }
            const g = x7.box(),
              h = d?.(),
              k = new WeakMap();
            return {
              metadata: {
                type: "form",
                eX: (l) => l.value.id,
                name: J("w/Qzlg"),
              },
              C: __c.mw(
                u7(({ data: l, jg: m, Ia: n }) => {
                  const p = n.page.container,
                    q = l.C.value,
                    r = q.id,
                    t = p.id;
                  n = d7(() => new $Mc(p), [p]);
                  const [w, v] = nKc();
                  ALc(() => {
                    h && h.then(l7.wrap((F) => v(F)));
                  }, []);
                  var x = d7(() => {
                    var F = k.get(q);
                    if (F && F.FN === r && F.Rh === t) return F;
                    let L, M, N;
                    w &&
                      t &&
                      ((L = w.n5b.get({ FN: r, Rh: t, w4b: p.extension })),
                      (M = new yNc(L)),
                      (N = new fNc(L, M, q)));
                    F = new eNc(q, L, M, N, g, c, a, b);
                    F = { FN: r, Rh: t, Oo: M, FF: N, jJ: F };
                    L && M && N && k.set(q, F);
                    return F;
                  }, [w, r, t, q, p.extension]);
                  const B = x.Oo,
                    C = x.jJ,
                    D = x.FF;
                  ALc(() => {
                    if (D) return iLc(D);
                  }, [D]);
                  l = oLc({ data: l, Oo: B });
                  x = f({ FN: r, Rh: t });
                  return $6(YMc, {
                    jJ: C,
                    S5: { Xl: m.Xl, An: m.An, sga: m.sga, kwa: m.kwa },
                    state: l,
                    $Da: n,
                    pyb: x,
                  });
                })
              ),
              y_: ["responsive"],
              exports: { hvb: g },
            };
          }
        );
        __c.Fmc = { dh: zNc, Io: ANc, eh: fMc };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/38f94f9fa5d06d7f.js.map
