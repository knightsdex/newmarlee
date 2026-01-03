(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [43432],
  {
    /***/ 191943: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(471642);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var G2 = __c.G2;
        var K = __c.K;
        var ENc = async function (a, b) {
            return a.eva(b, async () => {
              const c = (0, __c.wc)()();
              try {
                if (a.ZZa == null)
                  throw Error("Scene document resources are not supported");
                const d = c.r(
                    await c.s(a.ZZa.hs({ id: b, version: 1 }, void 0))
                  ),
                  e = {
                    id: d.id,
                    files: { $1a: d.content.url, XKa: d.ed?.url },
                  };
                (0, __c.Zb)(() => {
                  a.scenes.set(e.id, e);
                });
                return e;
              } finally {
                c.s();
              }
            });
          },
          HNc = function (a, b) {
            if (a.Lh.Sjb && b instanceof FNc) return new GNc(a.Lh.Sjb, b);
            throw Error("GltfResource needs GltfResource");
          },
          JNc = function (a) {
            return INc
              ? new FNc(a)
              : new FNc(a, {
                  environment_sdr:
                    "https://smartmockups-web-assets.s3.us-east-1.amazonaws.com/default_octahedral_packed_sdr.png",
                  environment_gain:
                    "https://smartmockups-web-assets.s3.us-east-1.amazonaws.com/default_octahedral_packed_gain.png",
                });
          },
          KNc = function (a, b, c) {
            let d = b - 1,
              e = 0,
              f = c - 1,
              g = 0;
            for (let h = 0; h < c; h++)
              for (let k = 0; k < b; k++)
                a[3 + (h * b + k) * 4] !== 0 &&
                  ((d = Math.min(d, k)),
                  (e = Math.max(e, k)),
                  (f = Math.min(f, h)),
                  (g = Math.max(g, h)));
            a = g - f + 1;
            return { left: d, top: c - (f + a), width: e - d + 1, height: a };
          },
          LNc = function (a, b, c) {
            const d = a.store.OF ? a.Lh.canvas : a.store.xF;
            if (d) {
              var e = c.getContext("2d");
              if (!e) throw Error("Unable to create 2d context");
              a.store.OF && a.render(!1);
              c.width = b;
              c.height = b;
              e.drawImage(d, 0, 0, b, b);
            }
          },
          MNc = function (a, b) {
            a.store.container = b;
            b.contains(a.Lh.canvas) || b.appendChild(a.Lh.canvas);
          },
          ONc = function (a) {
            if (a.store.df) {
              const b = requestAnimationFrame(NNc.wrap(() => ONc(a)));
              a.store.lha = b;
              a.render(a.store.z_a);
            }
          },
          RNc = function ({ Zla: a, Lh: b }) {
            const c = new PNc();
            return new QNc(c, a, b);
          },
          SNc = function (a) {
            var b = __c.z(a.store.container, "Missing container"),
              c = a.Ig.Z_;
            b.style.width = 2e3 * a.Ig.ea + "px";
            b.style.height = 2e3 * a.Ig.ea + "px";
            b.style.left = `-${c.left * a.Ig.ea}px`;
            b.style.top = `-${c.top * a.Ig.ea}px`;
            b.style.position = "absolute";
            c = new Image();
            {
              var d = a.Ig;
              b = a.E0(b);
              const e = d.store.OF ? d.Lh.canvas : d.store.xF;
              e
                ? (d.store.OF && (G7(d.Lh, b, b), d.render(!1)),
                  (d = e.toDataURL("image/png")))
                : (d = "");
            }
            c.src = d;
            a.store.dO = c;
          },
          UNc = function (a) {
            var b = __c.z(a.store.container, "Missing container");
            b.style.position = "init";
            b.style.left = "0";
            b.style.top = "0";
            b.style.width = "100%";
            b.style.height = "100%";
            const c = document.createElement("canvas");
            var d = a.Ig;
            b = a.E0(b);
            if (d.store.isInitialized) {
              var e = c.getContext("2d");
              if (!e) throw Error("Unable to create 2d context");
              var f = b / 2e3,
                g = d.Q9();
              c.width = f * g.width;
              c.height = f * g.height;
              const h = TNc(d.Lh);
              G7(d.Lh, b, b);
              d.render(!1);
              e.drawImage(
                d.Lh.canvas,
                g.left * f,
                g.top * f,
                g.width * f,
                g.height * f,
                0,
                0,
                g.width * f,
                g.height * f
              );
              G7(d.Lh, h.width, h.height);
            } else if (d.store.xF) {
              e = c.getContext("2d");
              if (!e) throw Error("Unable to create 2d context");
              f = d.store.Mha;
              g = d.store.KT / 2e3;
              b /= 2e3;
              c.width = Math.round(b * f.width);
              c.height = Math.round(b * f.height);
              e.drawImage(
                d.store.xF,
                f.left * g,
                f.top * g,
                f.width * g,
                f.height * g,
                0,
                0,
                c.width,
                c.height
              );
            }
            d = new Image();
            d.src = c.toDataURL("image/png");
            a.store.dO = d;
            c.width = 1;
            c.height = 1;
          },
          VNc = function (a) {
            const b = a.An;
            a = __c.CO.create({
              ...__c.CD,
              image: {
                ...__c.zJb,
                media: { ...__c.gFb, id: a.iK, version: 1 },
                Cb: void 0,
              },
            });
            return H7(b, { fill: a });
          },
          YNc = function ({
            tlb: a,
            omb: b,
            jmb: c,
            qja: d,
            SBb: e,
            An: f,
            Lsa: g,
          }) {
            switch (d) {
              case 1:
                return H7(c, {});
              case 3:
                return H7(WNc, { Y$: e || "" });
              case 0:
                return H7(b, {});
              case 2:
                return H7(VNc, { An: f, iK: g || "" });
              case 4:
                return H7(a, {});
              case 5:
                return H7(XNc, {});
              default:
                throw new __c.A(d);
            }
          },
          eOc = function ({
            oq: a,
            ge: b,
            An: c,
            LA: d,
            Lh: e,
            vra: f,
            exports: g,
            z8: h,
          }) {
            const k = new ZNc(),
              l = new $Nc(k, a, b, d, e, f, h, g.rxa, g.pxa),
              m = aOc(a),
              n = bOc(a),
              p = () => H7("div", { children: "Error" });
            return cOc(() => {
              I7(() => {
                l.initialize();
                return () => {
                  l.destroy();
                };
              }, []);
              return H7(dOc, {
                Xd: l.Xd,
                children: H7(YNc, {
                  qja: l.qja,
                  SBb: l.Y$,
                  selected: l.gi,
                  Lsa: l.Lsa,
                  An: c,
                  jmb: n,
                  omb: m,
                  tlb: p,
                }),
              });
            });
          },
          hOc = function (a) {
            return fOc(({ data: b, jg: { An: c }, Ia: { ge: d } }) => {
              const e = gOc(
                () => eOc({ oq: b, ge: d, An: c, ...a }),
                [b, d, c]
              );
              return H7("div", { className: "N73IPQ", children: H7(e, {}) });
            });
          },
          jOc = function (a, b, c) {
            a = a.startSpan("load_resource", c);
            return iOc(a, b);
          },
          iOc = function (a, b) {
            return (typeof b === "function" ? b() : b)
              .catch(
                NNc.wrap((c) => {
                  a.setStatus("error");
                  throw c;
                })
              )
              .finally(
                NNc.wrap(() => {
                  a.end();
                })
              );
          },
          G7 = function (a, b, c) {
            a.canvas.width = b;
            a.canvas.height = c;
          },
          kOc = function (a, b) {
            a.Uca = a.Uca.filter((c) => c !== b);
          },
          TNc = function (a) {
            return { width: a.canvas.width, height: a.canvas.height };
          },
          mOc = async function (a) {
            const b = J7()();
            try {
              a.CR || (a.CR = K7());
              try {
                const [{ default: c, WebGlRenderer: d }, { default: e }] = b.r(
                  await b.s(
                    Promise.all([
                      __webpack_require__.me(244059),
                      __webpack_require__.me(483894),
                    ])
                  )
                );
                b.r(await b.s(c({ path: e })));
                a.fSa = d;
              } catch (c) {
                throw (
                  (b.r(),
                  (a.i6 = void 0),
                  Error("Failed to initialize renderer", { cause: c }))
                );
              }
              try {
                a.JR = lOc(a);
              } catch (c) {
                a.K.info(`Unable to initialize WebGL context error: ${c}`),
                  L7(() => {
                    a.Pwa = !0;
                  });
              }
            } finally {
              b.s();
            }
          },
          K7 = function () {
            const a = document.createElement("canvas");
            a.width = 1e3;
            a.height = 1e3;
            a.style.width = "100%";
            a.style.visibility = "visible";
            return a;
          },
          lOc = function (a, b = 0) {
            if (b > 5) throw Error("Unable to recreate context");
            const c = nOc(a);
            a.JR = new (__c.z(a.fSa))(c);
            a.JR.onContextLost = () => {
              a.K.info("WebGL context lost for scene widget");
              a.JR = void 0;
              a.i6 = void 0;
              a.iIa = () => {
                const d = a.canvas;
                a.CR = K7();
                a.fSa && lOc(a, b + 1);
                a.Uca.forEach((e) => e(d));
                a.iIa = void 0;
              };
            };
            return a.JR;
          },
          nOc = function (a) {
            a = a.canvas;
            let b;
            const c = (e) => {
              b = e.statusMessage ?? "Unknown";
            };
            a.addEventListener("webglcontextcreationerror", c);
            const d = a.getContext("webgl");
            a.removeEventListener("webglcontextcreationerror", c);
            if (d != null) return d;
            throw Error(b);
          };
        __c.Nq.prototype.eva = __c.ca(27, function (a, b) {
          const c = this.Li.get(__c.Kq(a));
          if (c != null && c.$bb != null) {
            const e = this.nZ.get(__c.Kq(c.ref));
            if (e != null) return Promise.resolve({ ...c, element: e });
          }
          const d = __c.Kq(a);
          if ((a = this.pending.get(d))) return a;
          c != null &&
            c.$bb != null &&
            (b = async () => {
              const e = (0, __c.wc)()();
              try {
                const f = e.r(await e.s(__c.Mq(this, c)));
                return { ...c, element: f };
              } finally {
                e.s();
              }
            });
          b = b().finally(__c.za.wrap(() => this.pending.delete(d)));
          this.pending.set(d, b);
          return b;
        });
        __c.Oq.prototype.eva = __c.ca(26, function (a, b) {
          var c = this.scenes.get(a);
          if (c) return Promise.resolve(c);
          if ((c = this.pending.get(a))) return c;
          b = b().finally(__c.za.wrap(() => this.pending.delete(a)));
          this.pending.set(a, b);
          return b;
        });
        var oOc = __webpack_require__(244059),
          GNc = oOc.GltfRenderer,
          FNc = oOc.GltfResource;
        var M7 = __webpack_require__(186901),
          N7 = M7.EW,
          L7 = M7.h5,
          O7 = M7.mJ,
          P7 = M7.sH,
          Q7 = M7.XI;
        var NNc = __webpack_require__(245307).Fm;
        var J7 = __webpack_require__(75402)._;
        var pOc = __webpack_require__(296713),
          H7 = pOc.jsx,
          qOc = pOc.jsxs;
        var R7 = __webpack_require__(978109),
          fOc = R7.memo,
          I7 = R7.useEffect,
          gOc = R7.useMemo,
          rOc = R7.useRef,
          sOc = R7.useState;
        var cOc = __webpack_require__(270531).PA;
        var INc = __c.uc("1aab289f", !1),
          tOc = class {
            constructor(a) {
              this.Lh = a;
            }
          };
        var uOc = class {
          static G(a) {
            K(a, {
              selected: P7.ref,
              Kua: P7.ref,
              Jua: P7.ref,
              faa: P7.ref,
              qDb: P7.ref,
            });
          }
          constructor(a) {
            this.Ig = a;
            this.selected = (uOc.G(this), !1);
            this.Jua = this.Kua = !1;
            this.faa = 0;
            this.qDb = !1;
          }
        };
        var QNc = class {
          static G(a) {
            K(a, {
              initialize: Q7,
              Zwb: Q7,
              yOa: Q7,
              Aeb: Q7,
              dispose: Q7,
              Q9: Q7,
              gma: Q7,
              Rfb: Q7,
            });
          }
          async initialize(a) {
            const b = J7()();
            try {
              if (!this.store.isInitialized && !this.store.Xd) {
                this.store.Xd = !0;
                var c = JNc(a);
                this.store.$la = c;
                b.r(await b.s(c.load()));
                c === this.store.$la &&
                  ((this.store.OF = HNc(this.Zla, c)),
                  this.Lh.Uca.push(this.gma),
                  this.render(!0),
                  L7(() => {
                    this.store.isInitialized = !0;
                    this.store.Xd = !1;
                  }));
              }
            } finally {
              b.s();
            }
          }
          Zwb(a, b, c = !0) {
            const d = this.Q9();
            this.store.Z_ = d;
            a = Math.round(Math.min((a.width * 2e3) / d.width, 2e3));
            G7(this.Lh, a, a);
            this.store.KT = a;
            this.store.ea = b;
            this.store.z_a = c;
            this.Rfb();
          }
          get KT() {
            return this.store.KT;
          }
          get Z_() {
            return this.store.Z_;
          }
          yOa() {
            this.store.df = !1;
            this.store.lha != null &&
              (cancelAnimationFrame(this.store.lha), (this.store.lha = void 0));
          }
          Aeb(a) {
            this.store.WS = a;
          }
          async dispose() {
            const a = J7()();
            try {
              this.yOa();
              if (
                this.isInitialized &&
                this.store.container?.contains(this.Lh.canvas)
              ) {
                this.store.Mha = this.Q9();
                const c = document.createElement("canvas");
                LNc(this, this.store.KT, c);
                this.store.xF = c;
              }
              this.store.OF?.dispose();
              this.store.OF = void 0;
              this.store.isInitialized = !1;
              kOc(this.Lh, this.gma);
              this.store.Xd = !1;
              const b = this.store.$la;
              this.store.$la = void 0;
              a.r(await a.s(b?.load()));
              b?.dispose();
            } finally {
              a.s();
            }
          }
          Q9() {
            if (this.store.Nha && this.store.WS === this.store.Nha?.dLb)
              return this.store.Nha.la;
            var a = TNc(this.Lh);
            G7(this.Lh, 2e3, 2e3);
            this.render(!1);
            const b = this.Lh.getImageData();
            G7(this.Lh, a.width, a.height);
            a = this.Ryb(b.data, b.width, b.height);
            this.store.Nha = { dLb: this.store.WS, la: a };
            return a;
          }
          get isInitialized() {
            return this.store.isInitialized;
          }
          get Xd() {
            return this.store.Xd;
          }
          get df() {
            return this.store.df;
          }
          get ea() {
            return this.store.ea;
          }
          Rfb() {
            this.yOa();
            this.store.df = !0;
            ONc(this);
          }
          render(a) {
            this.store.OF?.render({
              distance: 1,
              rotationPhi: this.store.WS.rotation.x,
              rotationTheta: this.store.WS.rotation.y,
              enableGrid: a,
            });
          }
          constructor(a, b, c, d = KNc) {
            this.store = a;
            this.Zla = b;
            this.Lh = c;
            this.Ryb = d;
            this.gma =
              (QNc.G(this),
              (e) => {
                L7(() => {
                  const f = this.store.$la,
                    g = this.store.container;
                  g &&
                    this.store.isInitialized &&
                    f &&
                    (g.contains(e) && g.removeChild(e),
                    MNc(this, g),
                    this.store.OF?.dispose(),
                    (this.store.OF = void 0),
                    (this.store.OF = HNc(this.Zla, f)),
                    this.Lh.Uca.push(this.gma),
                    (this.store.isInitialized = !0));
                });
              });
          }
        };
        var PNc = class {
          static G(a) {
            K(a, {
              df: P7.ref,
              WS: P7.ref,
              lha: P7.ref,
              xF: P7.ref,
              Mha: P7.ref,
              Nha: P7.ref,
              isInitialized: P7.ref,
              Xd: P7.ref,
              ea: P7.ref,
              Z_: P7.ref,
            });
          }
          constructor() {
            this.container = (PNc.G(this), void 0);
            this.z_a = this.df = !1;
            this.WS = { rotation: { x: 0, y: 0, z: 0 } };
            this.Mha = { left: 0, top: 0, width: 1, height: 1 };
            this.Xd = this.isInitialized = !1;
            this.ea = 1;
            this.Z_ = { left: 0, top: 0, width: 1, height: 1 };
            this.KT = 0;
          }
        };
        var vOc = ({ ZCb: a }) =>
            qOc("div", {
              className: "Wfem7A",
              children: [
                H7("div", { className: "CSoSRg" }),
                H7("div", {
                  className: "__J59g",
                  style: {
                    width: a ? "100%" : "init",
                    height: a ? "init" : "100%",
                    aspectRatio: "1",
                  },
                  children: H7("div", { className: "tEhdig" }),
                }),
              ],
            }),
          dOc = ({ children: a, Xd: b }) => {
            const c = rOc(null),
              [d, e] = sOc(!1);
            I7(() => {
              c.current && e(c.current.clientWidth >= c.current.clientHeight);
            }, [c]);
            return b
              ? H7("div", {
                  ref: c,
                  className: "uDEnGQ",
                  children: qOc("div", {
                    className: "E8BDLQ",
                    children: [
                      H7("div", { className: "II7r4Q", children: a }),
                      H7(vOc, { ZCb: d }),
                    ],
                  }),
                })
              : a;
          };
        var wOc = ({ fIb: a, eIb: b }) => {
          const c = rOc(null);
          I7(() => {
            const d = c.current;
            c.current && a(c.current);
            return () => {
              d && b();
            };
          }, [c, a, b]);
          return H7("div", {
            ref: c,
            style: { display: "block", position: "absolute" },
          });
        };
        var xOc = class {
          get Ig() {
            return this.local.Ig;
          }
          constructor(a) {
            this.local = a;
            this.iAb = (b) => {
              const c = this.Ig.Z_;
              b.style.width = 2e3 * this.Ig.ea + "px";
              b.style.height = 2e3 * this.Ig.ea + "px";
              b.style.left = `-${c.left * this.Ig.ea}px`;
              b.style.top = `-${c.top * this.Ig.ea}px`;
              MNc(this.Ig, b);
            };
            this.hAb = () => {
              var b = this.Ig;
              if (b.isInitialized && b.store.container?.contains(b.Lh.canvas)) {
                b.store.Mha = b.Q9();
                const c = document.createElement("canvas");
                LNc(b, b.store.KT, c);
                b.store.xF = c;
              }
              b.store.container?.removeChild(b.Lh.canvas);
              b.store.container = void 0;
            };
          }
        };
        var bOc = ({ local: a }) => {
          const b = new xOc(a);
          return () => H7(wOc, { fIb: b.iAb, eIb: b.hAb });
        };
        var yOc = ({ dO: a, FIb: b, onDispose: c }) => {
          const d = rOc(null);
          I7(() => {
            d.current && b(d.current);
            return () => c();
          }, [d, b, c]);
          I7(() => {
            d.current &&
              a &&
              ((a.style.width = "100%"),
              (a.style.height = "100%"),
              d.current.firstChild &&
                d.current.removeChild(d.current.firstChild),
              d.current.appendChild(a));
          }, [d, a]);
          return H7("div", {
            ref: d,
            style: { width: "100%", height: "100%" },
          });
        };
        var zOc = __c.uc("75810be2", !1),
          AOc = class {
            static G(a) {
              K(a, { initialize: Q7.bound, dispose: Q7.bound, NZa: Q7 });
            }
            initialize(a) {
              zOc ||
                ((this.store.container = a),
                (this.store.OZa = O7(
                  () => [this.Ig.store.WS, this.Ig.df],
                  this.nAb,
                  { fireImmediately: !1 }
                )),
                (this.store.LZa = O7(() => this.local.Jua, this.jAb, {
                  fireImmediately: !0,
                })));
            }
            dispose() {
              this.NZa();
              this.store.OZa?.();
              this.store.OZa = void 0;
              this.store.LZa?.();
              this.store.LZa = void 0;
            }
            get dO() {
              return this.store.dO;
            }
            E0(a) {
              a = a.getBoundingClientRect();
              return Math.max(a.width, a.height) > 100 ? this.Ig.KT : 300;
            }
            get Ig() {
              return this.local.Ig;
            }
            NZa() {
              this.store.dO = void 0;
            }
            constructor(a, b) {
              this.store = a;
              this.local = b;
              this.nAb =
                (AOc.G(this),
                () => {
                  this.Ig.df || (this.local.Jua ? SNc(this) : UNc(this));
                });
              this.jAb = () => {
                this.local.Jua ? SNc(this) : UNc(this);
              };
            }
          };
        var BOc = class {
          static G(a) {
            K(a, { dO: P7.ref });
          }
          constructor() {
            this.container = (BOc.G(this), void 0);
          }
        };
        var aOc = ({ local: a }) => {
          const b = new BOc(),
            c = new AOc(b, a);
          return cOc(() =>
            H7(yOc, { FIb: c.initialize, onDispose: c.dispose, dO: c.dO })
          );
        };
        var XNc = () => H7("div", { className: "_7SJjPA" });
        var WNc = ({ Y$: a }) =>
          H7("img", {
            src: a,
            style: {
              maxWidth: "100%",
              maxHeight: "100%",
              width: "auto",
              height: "auto",
            },
          });
        var $Nc = class {
          static G(a) {
            K(a, {
              initialize: Q7,
              destroy: Q7,
              qja: N7,
              Xd: N7,
              isError: N7,
              Y$: N7,
              RC: N7,
              gi: N7,
              k2a: Q7,
              jma: Q7,
              p2a: Q7,
            });
          }
          async initialize() {
            const a = J7()();
            try {
              this.store.Gub = O7(() => this.RC, this.k2a, {
                fireImmediately: !0,
              });
              this.rxa &&
                (this.QZa = O7(
                  () => this.gi && this.Lh.RGa,
                  (c) => c && this.rxa?.(),
                  { fireImmediately: !1 }
                ));
              this.pxa &&
                (this.Fub = O7(
                  () => this.gi && this.m4,
                  (c) => c && this.pxa?.(),
                  { fireImmediately: !0 }
                ));
              const b = a.r(await a.s(ENc(this.LA, this.oq.C.scene.id)));
              L7(() => {
                this.store.scene = b;
              });
            } finally {
              a.s();
            }
          }
          destroy() {
            this.RC && this.oq.local.faa--;
            this.oq.local.faa === 0 && this.Ig.dispose();
            this.store.Gub?.();
            this.store.XBa?.();
            this.store.WBa?.();
            this.store.PZa?.();
            this.QZa?.();
            this.Fub?.();
          }
          get qja() {
            return (this.SGa && this.RC && !this.Ig.df) ||
              (this.RC && this.SGa && !this.gi) ||
              (!this.RC && this.SGa)
              ? 0
              : this.$Cb && this.Ig.df
              ? 1
              : this.Lsa
              ? 2
              : this.Y$
              ? 3
              : this.isError
              ? 4
              : 5;
          }
          get Xd() {
            return this.RC && this.gi && !this.Ig.isInitialized;
          }
          get isError() {
            return !!this.store.scene && !this.store.scene.files.XKa;
          }
          get Y$() {
            return this.store.scene?.files.XKa;
          }
          get SGa() {
            return this.oq.local.Kua;
          }
          get Lsa() {
            return this.oq.C.config.ref.snapshot?.id;
          }
          get RC() {
            return !this.z8 && this.ge === 30 && !this.Lh.RGa;
          }
          get m4() {
            return this.store.m4;
          }
          get gi() {
            return this.oq.local.selected;
          }
          get $Cb() {
            return this.RC && this.gi && this.Ig.isInitialized;
          }
          get Ig() {
            return this.oq.local.Ig;
          }
          get C() {
            return this.oq.C;
          }
          constructor(a, b, c, d, e, f, g, h, k) {
            this.store = a;
            this.oq = b;
            this.ge = c;
            this.LA = d;
            this.Lh = e;
            this.vra = f;
            this.z8 = g;
            this.rxa = h;
            this.pxa = k;
            this.QZa = ($Nc.G(this), void 0);
            this.wAb = () => {
              if (!this.oq.local.Kua) {
                var l = this.Ig;
                l.store.xF &&
                  ((l.store.xF.width = 1),
                  (l.store.xF.height = 1),
                  (l.store.xF = void 0));
              }
            };
            this.k2a = (l, m) => {
              this.store.XBa?.();
              this.store.WBa?.();
              this.store.PZa?.();
              m && this.oq.local.faa--;
              this.RC
                ? (this.oq.local.faa++,
                  (this.store.XBa = O7(
                    () => ({ selected: this.gi, scene: this.store.scene }),
                    ({ selected: n, scene: p }) => this.jma(n, p),
                    { fireImmediately: !0 }
                  )),
                  (this.store.WBa = O7(
                    () => [
                      this.oq.C.config.ref.rotationPhi,
                      this.oq.C.config.ref.rotationTheta,
                    ],
                    this.qAb,
                    { fireImmediately: !0 }
                  )),
                  (this.store.PZa = O7(() => [this.oq.local.Kua], this.wAb, {
                    fireImmediately: !1,
                  })))
                : (this.store.XBa = O7(
                    () => ({ selected: this.gi }),
                    ({ selected: n }) => this.p2a(n),
                    { fireImmediately: !0 }
                  ));
            };
            this.jma = async (l, m) => {
              const n = J7()();
              try {
                if (m != null)
                  if (!l) this.Ig.dispose();
                  else if (!this.Ig.Xd) {
                    var p = __c.z(m.files.$1a);
                    n.r(await n.s(this.Lh.uVb));
                    if (!this.Lh.RGa) {
                      var q = this.vra.startSpan("select");
                      n.r(
                        await n.s(
                          jOc(
                            this.vra,
                            async () => {
                              const r = J7()();
                              try {
                                r.r(await r.s(this.Ig.initialize(p)));
                              } finally {
                                r.s();
                              }
                            },
                            q
                          )
                        )
                      );
                      q.end();
                    }
                  }
              } finally {
                n.s();
              }
            };
            this.p2a = (l) => {
              this.store.m4 = this.z8;
              l || (this.store.m4 = !1);
            };
            this.qAb = () => {
              this.Ig.df ||
                this.Ig.Aeb({
                  rotation: {
                    x: this.oq.C.config.ref.rotationPhi,
                    y: this.oq.C.config.ref.rotationTheta,
                    z: 0,
                  },
                });
            };
          }
        };
        var ZNc = class {
          static G(a) {
            K(a, { scene: P7.ref, m4: P7.ref });
          }
          constructor() {
            this.WBa = (ZNc.G(this), void 0);
            this.m4 = !1;
          }
        };
        var COc = class {
          startSpan(a, b) {
            a = `scene.${a}`;
            return b
              ? this.kb.startSpan(a, b)
              : this.kb.Gi(a, {
                  Ar: { name: `editor.${a}`, performance: { rK: !0 } },
                });
          }
          constructor(a) {
            this.kb = a;
          }
        };
        var DOc = __c.uc("5eb77351", !1),
          EOc =
            (navigator != null &&
              !!navigator.userAgent.match(/iphone|ipad/gi)) ||
            DOc,
          FOc = class {
            static G(a) {
              K(a, { Pwa: P7.ref });
            }
            get RGa() {
              return this.Pwa;
            }
            get uVb() {
              this.iIa && this.iIa();
              this.i6 || (this.i6 = mOc(this));
              return this.i6;
            }
            get canvas() {
              this.CR || (this.CR = K7());
              return this.CR;
            }
            get Sjb() {
              return this.JR;
            }
            getImageData() {
              __c.y(this.JR != null, "WebGlRenderer is not initialized");
              return this.JR.readPixels();
            }
            constructor(a) {
              this.K = a;
              this.CR = (FOc.G(this), void 0);
              this.Uca = [];
              this.Pwa = !1;
              EOc || ((this.CR = K7()), (this.i6 = mOc(this)));
            }
          };
        var GOc = __c.S1()(() => ({
          t0b(a, b, c) {
            return {
              data: {
                C: {
                  scene: { type: "scene", id: a, version: 0 },
                  config: {
                    snapshot: void 0,
                    rotationPhi: 6.02138592,
                    rotationTheta: 0.08726646,
                  },
                },
                document: {},
              },
              S: { width: b, height: c },
            };
          },
          u0b(a, b, c, d) {
            return {
              data: {
                C: {
                  scene: { type: "scene", id: a, version: 0 },
                  config: {
                    snapshot: b,
                    rotationPhi: 6.02138592,
                    rotationTheta: 0.08726646,
                  },
                },
                document: {},
              },
              S: { width: c, height: d },
            };
          },
        }));
        var HOc = __c.U1({
          C: __c.G1({
            scene: G2.jk(1, "SceneRef"),
            config: G2.wVa(2, {
              snapshot: G2.AJb(1, "MediaRef"),
              rotationPhi: G2.b_a(2, { min: 0, max: 6.284 }),
              rotationTheta: G2.b_a(3, { min: -1.571, max: 1.571 }),
            }),
          }),
        });
        var IOc, JOc;
        IOc = __c.uc("646956e3", !1);
        JOc = __c.nw()(({ mi: a, yI: b }) => {
          var c = b.kb;
          b = b.K.vd("scene_widget_rendering");
          c = new COc(c);
          const d = new FOc(b),
            e = new tOc(d),
            f =
              navigator != null &&
              !!navigator.userAgent.match(/iphone|ipad/gi) &&
              !IOc;
          b = { z8: f };
          a = hOc({ LA: a.LA, Lh: d, vra: c, exports: b, z8: f });
          return {
            metadata: {
              type: "scene",
              name: __c.J("6XoKOg"),
              eX: (g) => g.scene.id,
            },
            X7: () => {
              const g = RNc({ Zla: e, Lh: d });
              return new uOc(g);
            },
            C: __c.mw(a),
            exports: b,
          };
        });
        __c.d2 = {};
        __c.d2.bYb = uOc;
        __c.d2.dh = GOc;
        __c.d2.Io = JOc;
        __c.d2.eh = HOc;
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/bcc26044e5213045.js.map
