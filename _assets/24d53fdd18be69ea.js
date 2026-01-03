(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [6712],
  {
    /***/ 471642: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var Oa = __c.Oa;
        var wJ = __c.wJ;
        var G = __c.G;
        var X = __c.X;
        var V = __c.V;
        var H = __c.H;
        var G1;
        var G2;
        var K = __c.K;
        var J = __c.J;
        var Aa = __c.Aa;
        var y = __c.y;
        var z = __c.z;
        var Ed = __c.Ed;
        var A = __c.A;
        var AD = __c.AD;
        var u = __c.u;
        var id = __c.id;
        var Oic,
          Pic,
          Ric,
          f1,
          h1,
          Tic,
          Uic,
          Vic,
          Xic,
          Wic,
          Zic,
          j1,
          kjc,
          ljc,
          mjc,
          njc,
          ojc,
          o1,
          p1,
          qjc,
          rjc,
          sjc,
          q1,
          vjc,
          tjc,
          r1,
          zjc,
          xjc,
          yjc,
          s1,
          Bjc,
          Djc,
          Ejc,
          Gjc,
          v1,
          Hjc,
          Ujc,
          Vjc,
          Wjc,
          Xjc,
          z1,
          Ijc,
          Kjc,
          Ojc,
          Rjc,
          Tjc,
          x1,
          Qjc,
          Yjc,
          Fjc,
          $jc,
          akc,
          bkc,
          Zjc,
          B1,
          dkc,
          ekc,
          fkc,
          gkc,
          hkc,
          C1,
          D1,
          E1,
          ikc,
          F1,
          jkc,
          lkc,
          mkc,
          okc,
          H1,
          Dkc,
          Akc,
          xkc,
          zkc,
          pkc,
          skc,
          rkc,
          ykc,
          qkc,
          Ekc,
          wkc,
          ukc,
          tkc,
          I1,
          Kkc,
          Ikc,
          Lkc,
          Nkc,
          Mkc,
          Okc,
          Rkc,
          Tkc,
          Skc,
          Vkc,
          M1,
          Xkc,
          Zkc,
          Ykc,
          Q1,
          dlc,
          hlc,
          klc,
          tlc,
          flc,
          xlc,
          Alc,
          Dlc,
          Jlc,
          vlc,
          Llc,
          Pkc,
          R1,
          Rlc,
          T1,
          Tlc,
          Ulc,
          Vlc,
          Wlc,
          Ylc,
          Zlc,
          amc,
          cmc,
          fmc,
          Xlc,
          V1,
          bmc,
          dmc,
          emc,
          W1,
          $lc,
          gmc,
          hmc,
          X1,
          Y1,
          $1,
          imc,
          jmc,
          kmc,
          mmc,
          nmc,
          pmc,
          Imc,
          Omc,
          knc,
          e2,
          mnc,
          Smc,
          Tmc,
          Umc,
          onc,
          pnc,
          qnc,
          rnc,
          snc,
          wnc,
          ync,
          f2,
          g2,
          h2,
          i2,
          Cnc,
          Enc,
          Dnc,
          Gnc,
          Fnc,
          Hnc,
          Inc,
          Jnc,
          Nnc,
          Onc,
          Qnc,
          Rnc,
          Snc,
          Tnc,
          Unc,
          Vnc,
          Xnc;
        Oic = function (a, b) {
          b = a.Li.get(__c.Kq(b));
          return b != null ? a.nZ.get(__c.Kq(b.ref)) : void 0;
        };
        Pic = function (a, b) {
          if (a.Y1a != null) throw Error();
          a.Y1a = b;
        };
        Ric = function (a) {
          return new Qic(typeof a === "function" ? e1(a) : a);
        };
        f1 = function (a) {
          return typeof a === "function";
        };
        h1 = function (a) {
          return new __c.g1(
            () => a.get(),
            (b) => a.set(b)
          );
        };
        Tic = function (a) {
          return { get: () => a, set: Sic };
        };
        Uic = function (...a) {
          const b = new Set(),
            c = new Set();
          for (const d of a) for (const e in d) b.has(e) ? c.add(e) : b.add(e);
          if (c.size)
            throw Error(
              `keys not disjoint: ${[...c].map((d) => `'${d}'`).join(", ")}`
            );
        };
        Vic = function (a, b) {
          return () => b(id(a, (c) => c()));
        };
        Xic = function (a) {
          u(a.length === 1);
          let b;
          return (c) => {
            if (b != null && Wic(b[0], c)) return b[1];
            const d = a(c);
            b = [c, d];
            return d;
          };
        };
        Wic = function (a, b) {
          if (a === b) return !0;
          if (a == null || b == null) return !1;
          const c = Object.keys(a),
            d = Object.keys(b);
          if (c.length !== d.length) return !1;
          for (const e of c) if (a[e] !== b[e]) return !1;
          return !0;
        };
        Zic = function (a) {
          var b = Yic;
          return {
            pY: b({
              Fk: a.pY,
              args: {},
              Ub: {
                P: { image: void 0, video: void 0, cb: void 0 },
                attributes: {
                  gk: void 0,
                  color: void 0,
                  Ra: void 0,
                  locked: void 0,
                  kh: void 0,
                  lm: void 0,
                  Zc: void 0,
                  flipX: void 0,
                  flipY: void 0,
                },
              },
            }),
            iwa: b({
              Fk: a.iwa,
              args: {},
              Ub: {
                P: { fill: void 0 },
                attributes: {
                  weight: void 0,
                  color: void 0,
                  Cc: void 0,
                  ye: void 0,
                },
              },
            }),
            bM: b({
              Fk: a.bM,
              args: { d: void 0 },
              Ub: {
                P: { fill: void 0, stroke: void 0 },
                attributes: { V: void 0 },
              },
            }),
            K5: b({
              Fk: a.K5,
              args: {},
              Ub: {
                P: { fill: void 0, stroke: void 0 },
                attributes: { ...i1, V: void 0 },
              },
            }),
            L5: b({
              Fk: a.L5,
              args: {},
              Ub: {
                P: {
                  lb: void 0,
                  resizeMode: void 0,
                  slice: void 0,
                  fb: void 0,
                },
                attributes: { ...i1, ci: void 0, viewBox: void 0 },
              },
            }),
            O5: b({
              Fk: a.O5,
              args: {},
              Ub: {
                P: { text: void 0 },
                attributes: {
                  ...i1,
                  ov: void 0,
                  Vg: void 0,
                  Ha: void 0,
                  I: void 0,
                  N: void 0,
                  Ff: void 0,
                },
              },
            }),
            URa: b({
              Fk: a.URa,
              args: { url: void 0, I: void 0, N: void 0 },
              Ub: { P: {}, attributes: i1 },
            }),
            Lva: b({
              Fk: a.Lva,
              args: {},
              Ub: {
                P: { cells: void 0 },
                attributes: { ...i1, layout: void 0 },
              },
            }),
            Kva: b({
              Fk: a.Kva,
              args: {},
              Ub: {
                P: { fill: void 0, stroke: void 0 },
                attributes: { V: void 0 },
              },
            }),
            Tva: b({
              Fk: a.Tva,
              args: {},
              Ub: {
                P: {
                  start: void 0,
                  end: void 0,
                  fill: void 0,
                  geometry: void 0,
                  lb: void 0,
                },
                attributes: {
                  ...i1,
                  weight: void 0,
                  color: void 0,
                  Cc: void 0,
                  ye: void 0,
                },
              },
            }),
            Uva: b({
              Fk: a.Uva,
              args: {},
              Ub: {
                P: {},
                attributes: {
                  marker: void 0,
                  anchor: void 0,
                  position: void 0,
                },
              },
            }),
            Vva: b({
              Fk: a.Vva,
              args: {},
              Ub: {
                P: { text: void 0 },
                attributes: {
                  width: void 0,
                  height: void 0,
                  position: void 0,
                  orientation: void 0,
                  Ff: void 0,
                  Vg: void 0,
                  Zc: void 0,
                },
              },
            }),
            TRa: b({
              Fk: a.TRa,
              args: {},
              Ub: { P: { fh: void 0 }, attributes: { V: void 0 } },
            }),
            IRa: b({
              Fk: a.IRa,
              args: {},
              Ub: { P: {}, attributes: { depth: void 0, yr: void 0 } },
            }),
          };
        };
        j1 = function (a, b) {
          return (c) => b({ ...a, ...c });
        };
        kjc = function () {
          return Zic({
            pY: j1(k1, (a) => __c.CO.qm(a)),
            iwa: j1($ic, (a) => __c.EO.qm(a)),
            bM: j1(ajc, (a) => __c.sS.qm(a)),
            K5: j1(l1, (a) => __c.zD.qm({ ...a, id: AD.generate() })),
            L5: j1(m1, (a) =>
              __c.MH.qm({
                ...a,
                fb: [],
                viewBox: { top: 0, left: 0, width: 1, height: 1 },
                id: AD.generate(),
              })
            ),
            O5: j1(bjc, (a) => __c.GS.qm({ ...a, id: AD.generate() })),
            URa: j1(cjc, (a) => __c.HS.qm({ ...a, id: AD.generate() })),
            Uva: j1(djc, (a) => __c.IS.qm(a)),
            Tva: j1(ejc, (a) => __c.LS.qm({ ...a, id: AD.generate() })),
            Vva: j1(fjc, (a) => __c.KS.qm(a)),
            TRa: j1(gjc, (a) => __c.JS.qm(a)),
            IRa: j1(hjc, (a) => __c.JS.qm(a)),
            Lva: j1(ijc, (a) => __c.MS.qm({ ...a, id: AD.generate() })),
            Kva: j1(jjc, (a) => __c.LH.qm(a)),
          });
        };
        ljc = function (a) {
          var b = { document: void 0, C: void 0 };
          const c = new Map();
          for (const d in b) a[d].WM.forEach((e, f) => c.set(f, e));
          return {
            WM: c,
            decode: (d) => {
              const e = new Map(),
                f = {};
              for (const g in d) {
                const h = a[g].decode(d[g]);
                h.gMa.forEach((k, l) => e.set(l, k));
                f[g] = h.data;
              }
              return { gMa: e, data: f };
            },
            Al: (d) => id(b, (e, f) => a[f].Al(d[f])),
            Ho: (d) => {
              const e = {};
              for (const f in d) {
                const g = a[f].Ho(d[f]);
                e[f] = g;
              }
              return e;
            },
          };
        };
        mjc = function (a) {
          return () => a;
        };
        njc = function (a) {
          return a();
        };
        ojc = function (a, b, c) {
          return new n1([a], b, c);
        };
        o1 = function (a, b, c, d) {
          return new n1([a, b], c, d);
        };
        p1 = function (a, b, c, d) {
          return new pjc(a, b, c, d);
        };
        qjc = function (a, b) {
          return b(a);
        };
        rjc = function (a) {
          return (b, c) => ({ kind: 2, name: a, args: [b, c] });
        };
        sjc = function (a) {
          return (b) => ({ kind: 3, name: a, args: b });
        };
        q1 = function (a, b) {
          return a === b || b.map((c) => a.iGa(tjc(c)));
        };
        vjc = function (a, b) {
          return a.AIa(b).map((c) => new ujc(c, (d) => d.props[b]));
        };
        tjc = function (a) {
          u(a instanceof wjc);
          return a;
        };
        r1 = function (a) {
          const b = new WeakMap();
          return function (c) {
            let d = b.get(c);
            d == null && ((d = a.call(this, c)), b.set(c, d));
            return d;
          };
        };
        zjc = function (a, b) {
          if (a === b) return !0;
          switch (typeof a) {
            case "string":
            case "number":
            case "boolean":
            case "undefined":
              return !1;
            case "object":
              if (typeof b !== "object" || a.kind !== b.kind) return !1;
              switch (a.kind) {
                case "array":
                  return b.kind === "array" && xjc(a.items, b.items);
                case "set":
                  var c;
                  if ((c = b.kind === "set"))
                    (a = a.items),
                      (b = b.items),
                      (c =
                        a === b
                          ? !0
                          : a.size !== b.size
                          ? !1
                          : xjc([...a], [...b]));
                  return c;
                case "map":
                  if ((c = b.kind === "map"))
                    (a = a.items),
                      (b = b.items),
                      (c =
                        a === b
                          ? !0
                          : a.size !== b.size
                          ? !1
                          : xjc(
                              [...a.keys(), ...a.values()],
                              [...b.keys(), ...b.values()]
                            ));
                  return c;
                case "record":
                  return b.kind === "record" && yjc(a.fields, b.fields);
                case "instance":
                  return b.kind === "instance" && a.instance === b.instance;
                default:
                  throw new A(a);
              }
            default:
              throw new A(a);
          }
        };
        xjc = function (a, b) {
          if (a === b) return !0;
          if (a.length !== b.length) return !1;
          for (let c = 0; c < a.length; c++) if (!zjc(a[c], b[c])) return !1;
          return !0;
        };
        yjc = function (a, b) {
          if (a === b) return !0;
          const c = Object.keys(a),
            d = Object.keys(b),
            e = new Set([...c, ...d]);
          if (c.length !== e.size || d.length !== e.size) return !1;
          for (const f of e) if (!zjc(a[f], b[f])) return !1;
          return !0;
        };
        s1 = function (a) {
          return typeof a === "string" ? JSON.stringify(a) : String(a);
        };
        Bjc = function (a, b) {
          return a.map((c) => b.map((d) => Ajc[0](c, d)));
        };
        Djc = function (a, b, c) {
          return b.map((d) => Cjc[a](d, c));
        };
        Ejc = function (a, b) {
          return new t1(new u1(new Map(b), a.vars), a.O9);
        };
        Gjc = function (a, b, c) {
          for (const [e, f] of c.O9) {
            var d = f.params.map(([g, h]) => [g, a.types.evaluate(h)]);
            d = Fjc(b, d, (g) => v1(a, g, f.body));
            b = new t1(b.vars, b.O9.define(e, d));
          }
          return v1(a, b, c.body);
        };
        v1 = function (a, b, c) {
          switch (c.kind) {
            case 1:
              return Hjc(c.value);
            case 2:
              const f = c.args.map((q) => v1(a, b, q));
              c = c.name;
              return typeof c === "string"
                ? b.O9.resolve(c).map((q) => Ijc(q, f))
                : Jjc[c].map((q) => Kjc(q, f));
            case 3:
              const g = c.args.map((q) =>
                q.kind !== 13 ? new Ljc(v1(a, b, q)) : new Mjc(v1(a, b, q.j7b))
              );
              c = c.name;
              switch (c) {
                case 0:
                case 1:
                  var d = g.map((q) =>
                    q.MDa(
                      (r) => r.type,
                      (r) => r.type.YU()
                    )
                  );
                  return w1
                    .union(...d)
                    .map(Njc[c])
                    .map((q) => Ojc(q, g));
                default:
                  return Pjc[c].map((q) => Ojc(q, g));
              }
            case 4:
              d = c.name;
              var e = c.param;
              const h = c.body,
                k = v1(a, b, c.KZ);
              c = k.type.YU();
              const l = Fjc(b, [[e, c]], (q) => v1(a, q, h));
              return Djc(d, c, l.resultType).map((q) => Qjc(q, k, l));
            case 5:
              const m = c.entries.map(([q, r]) => [v1(a, b, q), v1(a, b, r)]);
              c = w1.union(...m.map(([q]) => q.type));
              d = w1.union(...m.map(([, q]) => q.type));
              if (!q1(c, w1.primitive))
                throw Error(`key type is not a primitive: ${c}`);
              return Bjc(c, d).map((q) => Rjc(q, m));
            case 6:
              const n = id(c.fields, (q) => v1(a, b, q));
              c = id(n, (q) => q.type);
              return (0, Sjc[0])(c).map((q) => Tjc(q, n));
            case 7:
              d = a.types.resolve(c.name);
              if (!d) throw Error(`cannot instantiate unknown type: ${c.name}`);
              const p = v1(a, b, { kind: 6, fields: c.args });
              return d.kHb.map((q) => Kjc(q, [p], { Qp: !0 }));
            case 8:
              return (d = v1(a, b, c.base)), Ujc(d, c.kfc);
            case 9:
              return Vjc(b, c.name);
            case 10:
              return (d = Ed(c.defs, (q) => v1(a, b, q))), Wjc(a, b, d, c.body);
            case 11:
              return (
                (d = v1(a, b, c.test).as(w1.de)),
                (e = v1(a, b, c.X_b)),
                (c = v1(a, b, c.alternate)),
                Xjc(d, e, c)
              );
            case 12:
              return v1(a, b, c.body).computed();
            default:
              throw new A(c);
          }
        };
        Hjc = function (a) {
          switch (typeof a) {
            case "string":
              return x1(w1.string, a);
            case "number":
              return x1(w1.number, a);
            case "boolean":
              return x1(w1.de, a);
            case "undefined":
              return x1(w1.undefined, a);
            default:
              throw new A(a);
          }
        };
        Ujc = function (a, b) {
          return a.map((c) =>
            vjc(c, b).map(({ type: d, get: e }) => Kjc(new n1([c], d, e), [a]))
          );
        };
        Vjc = function (a, b) {
          return a.vars.resolve(b).map((c) => y1.of(c, (d) => d.resolve(b)));
        };
        Wjc = function (a, b, c, d) {
          const e = Ed(c, (g) => g.type),
            f = Ed(c, (g) => g.evaluate);
          return Yjc(v1(a, Ejc(b, e), d), (g) => {
            const h = Ed(f, (k) => k(g));
            return new u1(new Map(h), g);
          });
        };
        Xjc = function (a, b, c) {
          return b.map((d, e) =>
            c.map((f, g) => {
              f = w1.union(d, f);
              return y1.of(f, (h) => {
                const k = a(h),
                  l = e(h),
                  m = g(h);
                return () => (k() ? l() : m());
              });
            })
          );
        };
        z1 = function (a) {
          return (b) => b(a);
        };
        Ijc = function ({ eqa: a, resultType: b, evaluate: c }, d) {
          if (d.length !== a.length)
            throw Error(`expected ${a.length} arguments, but got ${d.length}`);
          const e = Zjc(a, (f, g) => d[g].as(f));
          return y1.of(b, (f) => {
            const g = e.map(z1(f));
            return c(f)(...g);
          });
        };
        Kjc = function ({ eqa: a, resultType: b, apply: c }, d, e) {
          if (d.length !== a.length)
            throw Error(`expected ${a.length} arguments, but got ${d.length}`);
          const f = Zjc(a, (g, h) => d[h].as(g));
          return y1.of(b, (g) => {
            g = f.map(z1(g));
            return $jc(e?.Qp ? akc(c) : c, g);
          });
        };
        Ojc = function ({ GKb: a, resultType: b, apply: c }, d) {
          let e;
          const f = d.map((g) =>
            g.kya(
              (h) => h.as(a),
              (h) => h.as(e ?? (e = w1.KZ(a)))
            )
          );
          return new y1(b, (g) => {
            const h = z1(g),
              k = f.map((l) => l.kya(h, h));
            return () => {
              const l = [];
              k.forEach((m) => {
                m.MDa(
                  (n) => l.push(n()),
                  (n) => l.push(...n())
                );
              });
              return c(l);
            };
          });
        };
        Rjc = function (
          { keyType: a, valueType: b, resultType: c, apply: d },
          e
        ) {
          const f = e.map(([g, h]) => [g.as(a), h.as(b)]);
          return new y1(c, (g) => {
            const h = f.map(([k, l]) => [k(g), l(g)]);
            return () => d(h.map(([k, l]) => [k(), l()]));
          });
        };
        Tjc = function ({ Fob: a, resultType: b, apply: c }, d) {
          const e = Object.keys(a).filter((g) => !d.hasOwnProperty(g));
          if (e.length) throw Error(`too few arguments (missing ${e})`);
          const f = bkc(a, (g, h) => d[h].as(g));
          return new y1(b, (g) => {
            const h = id(f, z1(g));
            return () => {
              var k = id(h, njc);
              return c(k);
            };
          });
        };
        x1 = function (a, b) {
          const c = mjc(b);
          return new y1(a, () => c);
        };
        Qjc = function (
          { itemType: a, bpb: b, resultType: c, reduce: d },
          e,
          f
        ) {
          const g = f.as([a], b),
            h = e.as(w1.KZ(a));
          return new y1(c, (k) => {
            const l = h(k),
              m = g(k),
              n = akc((p) => {
                p = p.map(mjc);
                return [p, p.map(m)];
              });
            return () => {
              const [p, q] = n(l());
              return d(p, q);
            };
          });
        };
        Yjc = function (a, b) {
          const c = a.evaluate;
          return new y1(a.type, (d) => c(b(d)));
        };
        Fjc = function (a, b, c) {
          const d = b.map((f) => f[0]),
            e = b.map((f) => f[1]);
          return qjc(e, (f) =>
            c(Ejc(a, new Map(b))).map(
              (g, h) =>
                new ckc(f, g, (k) => (...l) => {
                  const m = new Map(d.map((n, p) => [n, l[p]]));
                  return h(new u1(new Map(m), k));
                })
            )
          );
        };
        $jc = function (a, b) {
          switch (b.length) {
            case 0:
              return a;
            case 1:
              const [c] = b;
              return () => a(c());
            case 2:
              const [d, e] = b;
              return () => a(d(), e());
            default:
              return () => {
                var f = b.map(njc);
                return a(...f);
              };
          }
        };
        akc = function (a) {
          let b;
          return (...c) => {
            if (
              b &&
              b.ejb.length === c.length &&
              b.ejb.every((e, f) => A1.qh(e, c[f]))
            )
              return b.v;
            const d = a(...c);
            b = { ejb: c, v: d };
            return d;
          };
        };
        bkc = function (a, b) {
          return id(a, b);
        };
        Zjc = function (a, b) {
          return a.map(b);
        };
        B1 = function (a) {
          return { kind: 0, Bf: a };
        };
        dkc = function () {
          return { kind: 1 };
        };
        ekc = function (a) {
          return { kind: 3, range: a };
        };
        fkc = function (a) {
          return { kind: 2, range: a };
        };
        gkc = function (...a) {
          return { kind: 4, values: new Set(a) };
        };
        hkc = function (a) {
          return { kind: 5, itemType: a };
        };
        C1 = function (a) {
          return { kind: 7, name: a };
        };
        D1 = function (a) {
          return { kind: 8, itemType: a };
        };
        E1 = function (a) {
          return { kind: 10, fields: a };
        };
        ikc = function (a, ...b) {
          return { kind: 11, FZa: a, ai: b };
        };
        F1 = function (a, b, c) {
          return (d, ...e) => ({ key: d, HNa: a, CA: b, type: c(...e) });
        };
        G1 = __c.G1 = function (a) {
          const b = new Set();
          for (const c of Object.values(a))
            u(!b.has(c.key), "duplicate key: {}", c.key), b.add(c.key);
          return a;
        };
        jkc = function (a) {
          switch (a.kind) {
            case 0:
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
            case 6:
              return !1;
            case 7:
            case 8:
            case 9:
            case 10:
            case 11:
              return !0;
            default:
              throw new A(a);
          }
        };
        lkc = function (a, b, c) {
          return new kkc(a, b, c);
        };
        mkc = function (a, b) {
          return [...a].map(b)[Symbol.iterator]();
        };
        okc = function (a, b, c) {
          return new nkc(a, b, c);
        };
        H1 = function (a, b, c, d) {
          if (d == null) throw a.error(b.EF(c), "not found");
          return d;
        };
        Dkc = function (a) {
          function b(v) {
            return q[v.kind](v);
          }
          const c = a.Sk,
            d = a.lRa,
            e = a.K,
            f = c.types,
            g = c.values;
          class h {
            static of(v, x, B, C, D, F, L) {
              return new h(
                v,
                B,
                C,
                pkc(D, qkc(x)),
                rkc(F, qkc(x)),
                pkc(L, qkc(x))
              );
            }
            map(v) {
              return v(this);
            }
            validate(v) {
              return v
                ? new h(
                    this.dataType,
                    this.yfa,
                    this.Xea,
                    skc(this.decode, v),
                    pkc(this.Al, v),
                    skc(this.Ho, v)
                  )
                : this;
            }
            constructor(v, x, B, C, D, F) {
              this.dataType = v;
              this.yfa = x;
              this.Xea = B;
              this.decode = C;
              this.Al = D;
              this.Ho = F;
            }
          }
          const k = h.of(
              { kind: 0 },
              "string",
              f.string,
              (v) => v,
              (v, x, B) => B.value,
              (v, x, B) => ({ type: "string", value: B }),
              (v, x, B) => B.value
            ),
            l = h.of(
              { kind: 1 },
              "boolean",
              f.de,
              (v) => v,
              (v, x, B) => B.value,
              (v, x, B) => ({ type: "boolean", value: B }),
              (v, x, B) => B.value
            ),
            m = h
              .of(
                { kind: 2 },
                "double",
                f.number,
                (v) => v,
                (v, x, B) => B.value,
                (v, x, B) => ({ type: "double", value: B }),
                (v, x, B) => B.value
              )
              .validate((v, x, B) => {
                if (!Number.isFinite(B))
                  throw v.error(x, `number is not finite: ${B}`);
              }),
            n = h
              .of(
                { kind: 3 },
                "int32",
                f.number,
                (v) => v,
                (v, x, B) => B.value,
                (v, x, B) => ({ type: "int32", value: B }),
                (v, x, B) => B.value
              )
              .validate((v, x, B) => {
                if (!Number.isInteger(B) || B < -2147483648 || B > 2147483647)
                  throw v.error(x, `number is not an int32: ${B}`);
              }),
            p = {
              FontRef: h.of(
                { kind: 7, name: "FontRef" },
                "ref",
                f.instance("FontRef"),
                (v) => g.instance("FontRef", v),
                I1("font"),
                (v, x, B) => ({ type: "ref", value: B }),
                I1("font")
              ),
              MediaRef: h.of(
                { kind: 7, name: "MediaRef" },
                "ref",
                f.instance("MediaRef"),
                (v) => g.instance("MediaRef", v),
                I1("media"),
                (v, x, B) => ({ type: "ref", value: B }),
                I1("media")
              ),
              VideoRef: h.of(
                { kind: 7, name: "VideoRef" },
                "ref",
                f.instance("VideoRef"),
                (v) => g.instance("VideoRef", v),
                I1("video"),
                (v, x, B) => ({ type: "ref", value: B }),
                I1("video")
              ),
              AudioRef: h.of(
                { kind: 7, name: "AudioRef" },
                "ref",
                f.instance("AudioRef"),
                (v) => g.instance("AudioRef", v),
                I1("audio"),
                (v, x, B) => ({ type: "ref", value: B }),
                I1("audio")
              ),
              EmbedRef: h.of(
                { kind: 7, name: "EmbedRef" },
                "ref",
                f.instance("EmbedRef"),
                (v) => g.instance("EmbedRef", v),
                I1("embed"),
                (v, x, B) => ({ type: "ref", value: B }),
                I1("embed")
              ),
              SceneRef: h.of(
                { kind: 7, name: "SceneRef" },
                "ref",
                f.instance("SceneRef"),
                (v) => g.instance("SceneRef", v),
                I1("scene"),
                (v, x, B) => ({ type: "ref", value: B }),
                I1("scene")
              ),
              BlueprintRef: h.of(
                { kind: 7, name: "BlueprintRef" },
                "ref",
                f.instance("BlueprintRef"),
                (v) => g.instance("BlueprintRef", v),
                I1("blueprint"),
                (v, x, B) => ({ type: "ref", value: B }),
                I1("blueprint")
              ),
              Fill: h.of(
                { kind: 7, name: "Fill" },
                "fill",
                f.instance("Fill"),
                (v) => g.instance("Fill", v),
                (v, x, B) => B.value,
                (v, x, B) => ({ type: "fill", value: B }),
                (v, x, B) => B.value
              ),
              Stroke: h.of(
                { kind: 7, name: "Stroke" },
                "stroke",
                f.instance("Stroke"),
                (v) => g.instance("Stroke", v),
                (v, x, B) => B.value,
                (v, x, B) => ({ type: "stroke", value: B }),
                (v, x, B) => B.value
              ),
              Richtext2: h.of(
                { kind: 7, name: "Richtext2" },
                "text2",
                f.instance("Richtext2"),
                (v) => g.instance("Richtext2", v),
                (v, x, B) => B.value,
                (v, x, B) => ({ type: "text2", value: B }),
                (v, x, B) => B.value
              ),
            },
            q = {
              [0]: (v) => k.validate(tkc(v.Bf)),
              [1]: () => l,
              [2]: (v) => m.validate(ukc(v.range)),
              [3]: (v) => n.validate(ukc(v.range)),
              [4]: (v) =>
                h
                  .of(
                    { kind: 4, values: v.values },
                    vkc,
                    f.primitive,
                    (x) => x,
                    (x, B, C) => C.value,
                    (x, B, C) => {
                      a: switch (typeof C) {
                        case "string":
                          x = { type: "string", value: C };
                          break a;
                        case "boolean":
                          x = { type: "boolean", value: C };
                          break a;
                        case "number":
                          x = { type: "int32", value: C };
                          break a;
                        default:
                          throw new A(C);
                      }
                      return x;
                    },
                    (x, B, C) => C.value
                  )
                  .validate(wkc(v.values)),
              [5]: (v) => {
                const {
                  dataType: x,
                  yfa: B,
                  Xea: C,
                  decode: D,
                  Al: F,
                  Ho: L,
                } = b(v.itemType);
                return h.of(
                  { kind: 5, itemType: x },
                  "list",
                  f.array(B),
                  (M) => g.array(M.map(C)),
                  (M, N, Q) =>
                    Q.value.toArray().map((S, R) => D(M, N.iJ(R), S)),
                  (M, N, Q) => ({
                    type: "list",
                    value: Q.map((S, R) => F(M, N.iJ(R), S)),
                  }),
                  (M, N, Q) => __c.hf(Q.value).map((S, R) => L(M, N.iJ(R), S))
                );
              },
              [6]: (v) => {
                const {
                  dataType: x,
                  yfa: B,
                  Xea: C,
                  decode: D,
                  Al: F,
                  Ho: L,
                } = b(v.itemType);
                return h.of(
                  { kind: 6, itemType: x },
                  "dict",
                  f.map(f.string, B),
                  (M) => g.map(Ed(M, C)),
                  (M, N, Q) => Ed(Q.value.Xh(), (S, R) => D(M, N.WT(R), S)),
                  (M, N, Q) => ({
                    type: "dict",
                    value: Ed(Q, (S, R) => F(M, N.WT(R), S)),
                  }),
                  (M, N, Q) => Ed(Q.value, (S, R) => L(M, N.WT(R), S))
                );
              },
              [7]: (v) => p[v.name],
              [8]: (v) => {
                const { dataType: x, decode: B, Al: C, Ho: D } = b(v.itemType);
                return h.of(
                  { kind: 8, itemType: x },
                  "list",
                  f.undefined,
                  () => {},
                  (F, L, M) =>
                    okc(
                      M.value,
                      (N) => C(F, L.iJ("*"), N),
                      xkc(B, F, L.iJ("*"))
                    ),
                  (F, L, M) => ({
                    type: "list",
                    value: M.map((N, Q) => C(F, L.iJ(Q), N)),
                  }),
                  (F, L, M) => M.value.map((N, Q) => D(F, L.iJ(Q), N))
                );
              },
              [9]: (v) => {
                const { dataType: x, decode: B, Al: C, Ho: D } = b(v.itemType);
                return h.of(
                  { kind: 9, itemType: x },
                  "dict",
                  f.undefined,
                  () => {},
                  (F, L, M) =>
                    lkc(
                      M.value,
                      (N) => C(F, L.WT("*"), N),
                      xkc(B, F, L.iJ("*"))
                    ),
                  (F, L, M) => ({
                    type: "dict",
                    value: Ed(M, (N, Q) => C(F, L.WT(Q), N)),
                  }),
                  (F, L, M) => Ed(M.value, (N, Q) => D(F, L.WT(Q), N))
                );
              },
              [10]: (v) => {
                const { decode: x, Al: B, Ho: C } = t.T5a(v.fields);
                return h.of(
                  { kind: 10, fields: v.fields },
                  "dict",
                  f.undefined,
                  () => {},
                  x,
                  B,
                  C
                );
              },
              [11]: (v) => {
                function x(R, W, Y, aa) {
                  Y = Y.get(aa);
                  if (Y == null)
                    throw R.error(
                      W,
                      `unknown case for discriminator value: ${aa}`
                    );
                  return Y;
                }
                const B = v.FZa;
                v = v.ai;
                var C = Object.keys(B);
                u(C.length >= 1, "missing discriminator props");
                u(C.length <= 1, "too many discriminator props: {}", C);
                const D = C[0];
                u(v.length >= 1, "discriminated union has no cases");
                C = new Map();
                for (const R of v) {
                  const W = R.fields[D].type.values,
                    Y = b(R);
                  for (const aa of W)
                    u(
                      !C.has(aa),
                      "discriminator values are not unique across cases: {}",
                      aa
                    ),
                      C.set(aa, Y);
                }
                const {
                    decode: F,
                    Al: L,
                    Ho: M,
                  } = b({ kind: 4, values: new Set(C.keys()) }),
                  N = Ed(C, (R) => R.decode),
                  Q = Ed(C, (R) => R.Al),
                  S = Ed(C, (R) => R.Ho);
                return h.of(
                  { kind: 11, FZa: B, ai: v },
                  "dict",
                  f.undefined,
                  () => {},
                  (R, W, Y) => {
                    var aa = H1(R, W, "k", Y.value.get("k"));
                    Y = H1(R, W, "v", Y.value.get("v"));
                    ykc(R, W, "dict", Y);
                    aa = F(R, W, aa);
                    return x(R, W, N, aa)(R, W, Y);
                  },
                  (R, W, Y) => {
                    const aa = Y[D],
                      la = x(R, W, Q, aa);
                    return {
                      type: "dict",
                      value: new Map([
                        ["k", L(R, W, aa)],
                        ["v", la(R, W, Y)],
                      ]),
                    };
                  },
                  (R, W, Y) => {
                    var aa = H1(R, W, "k", Y.value.get("k"));
                    Y = H1(R, W, "v", Y.value.get("v"));
                    ykc(R, W, "dict", Y);
                    aa = M(R, W, aa);
                    return x(R, W, S, aa)(R, W, Y);
                  }
                );
              },
            },
            r = Symbol("$impl");
          class t {
            static T5a(v) {
              v = id(v, (C) => w.of(C));
              const x = id(v, (C) => C.JRb()),
                B = Object.entries(v);
              return {
                WM: new Map(B.map(([, C]) => C.ERb())),
                KRb: (C) => {
                  const D = C[r];
                  return new Map(B.map(([, F]) => F.LRb(D)));
                },
                decode: (C, D, F) => {
                  const L = Object.create(null, x);
                  Object.defineProperty(L, r, {
                    enumerable: !1,
                    writable: !1,
                    value: new t(C, D, F.value),
                  });
                  return L;
                },
                Al: (C, D, F) => {
                  const L = B.map(([M, N]) => N.Al(C, D, F[M]));
                  return { type: "dict", value: new Map(L.filter(__c.qb)) };
                },
                Ho: (C, D, F) => {
                  const L = {};
                  for (const [M, N] of B) {
                    const Q = N.Ho(C, D, F.value.get(N.key));
                    L[M] = Q;
                  }
                  return L;
                },
              };
            }
            IEa(v, x) {
              const B = H1(this.e, this.p, x, this.data.get(x));
              return zkc(this.i0a, v.decode, this.e, this.p.EF(x), B);
            }
            GEa(v, x) {
              const B = this.data.get(x);
              if (B != null)
                return zkc(this.i0a, v.decode, this.e, this.p.EF(x), B);
            }
            Feb(v, x, B) {
              const C = this.p.EF(x);
              this.dkb(C) && this.data.set(x, v.Al(this.e, C, B));
            }
            yeb(v, x, B) {
              const C = this.p.EF(x);
              this.dkb(C) &&
                (B != null
                  ? this.data.set(x, v.Al(this.e, C, B))
                  : this.data.delete(x));
            }
            dkb(v) {
              return d()
                ? !0
                : (e.error(
                    this.e.error(
                      v,
                      "Attempt to write when writes are disabled."
                    )
                  ),
                  !1);
            }
            constructor(v, x, B) {
              this.e = v;
              this.p = x;
              this.data = B;
              this.i0a = new WeakMap();
              this.vVa = new Map();
              this.Hzb = Akc(this.vVa, (C, D) => {
                const F = this;
                return {
                  get ref() {
                    return F.IEa(D, C);
                  },
                  set(L) {
                    F.Feb(D, C, L);
                  },
                };
              });
              this.vzb = Akc(this.vVa, (C, D) => {
                const F = this;
                return {
                  get ref() {
                    return F.GEa(D, C);
                  },
                  set(L) {
                    F.yeb(D, C, L);
                  },
                };
              });
            }
          }
          class w {
            static of(v) {
              return new w(v, b(v.type));
            }
            ERb() {
              const v = this.key,
                x = this.Jb,
                B = this.type;
              switch (x.CA) {
                case 0:
                  return [v, B.yfa];
                case 1:
                  return [v, f.optional(B.yfa)];
                default:
                  throw new A(x.CA);
              }
            }
            LRb(v) {
              const x = this.key,
                B = this.Jb,
                C = this.type;
              switch (B.CA) {
                case 0:
                  return [x, () => C.Xea(v.IEa(C, x))];
                case 1:
                  return [
                    x,
                    () => {
                      const D = v.GEa(C, x);
                      return D != null ? C.Xea(D) : void 0;
                    },
                  ];
                default:
                  throw new A(B.CA);
              }
            }
            JRb() {
              const v = this.key;
              var x = this.Jb;
              const B = this.type;
              if (jkc(B.dataType) && x.HNa === 1) {
                switch (x.CA) {
                  case 0:
                    x = function () {
                      return this[r].Hzb(v, B);
                    };
                    break;
                  case 1:
                    x = function () {
                      return this[r].vzb(v, B);
                    };
                    break;
                  default:
                    throw new A(x.CA);
                }
                return { enumerable: !0, get: x };
              }
              let C;
              switch (x.CA) {
                case 0:
                  C = {
                    enumerable: !0,
                    get() {
                      return this[r].IEa(B, v);
                    },
                    set(D) {
                      this[r].Feb(B, v, D);
                    },
                  };
                  break;
                case 1:
                  C = {
                    enumerable: !0,
                    get() {
                      return this[r].GEa(B, v);
                    },
                    set(D) {
                      this[r].yeb(B, v, D);
                    },
                  };
                  break;
                default:
                  throw new A(x.CA);
              }
              switch (x.HNa) {
                case 0:
                  C.set = void 0;
                  break;
                case 1:
                  break;
                default:
                  throw new A(x.HNa);
              }
              return C;
            }
            Al(v, x, B) {
              const C = this.key,
                D = this.Jb,
                F = this.type;
              switch (D.CA) {
                case 0:
                  return [C, F.Al(v, x.EF(C), H1(v, x, C, B))];
                case 1:
                  return B != null ? [C, F.Al(v, x.EF(C), B)] : void 0;
                default:
                  throw new A(D.CA);
              }
            }
            Ho(v, x, B) {
              const C = this.key,
                D = this.Jb,
                F = this.type;
              switch (D.CA) {
                case 0:
                  return F.Ho(v, x.EF(C), H1(v, x, C, B));
                case 1:
                  return B != null ? F.Ho(v, x.EF(C), B) : void 0;
                default:
                  throw new A(D.CA);
              }
            }
            constructor(v, x) {
              this.Jb = v;
              this.type = x;
              v = v.key;
              u(v > 0 && Number.isInteger(v));
              if (v <= 52)
                v = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"[
                  v - 1
                ];
              else {
                for (x = ""; v > 0; )
                  v--,
                    (x =
                      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"[
                        v % 52
                      ] + x),
                    (v = Math.floor(v / 52));
                v = x;
              }
              this.key = v;
            }
          }
          return (v, x) => {
            const B = new Bkc(v),
              C = new Ckc(),
              { WM: D, KRb: F, decode: L, Al: M, Ho: N } = t.T5a(x);
            return {
              WM: D,
              decode: (Q) => {
                Q = L(B, C, { type: "dict", value: Q });
                return { gMa: F(Q), data: Q };
              },
              Al: (Q) => M(B, C, Q).value,
              Ho: (Q) => N(B, C, { type: "dict", value: Q }),
            };
          };
        };
        Akc = function (a, b) {
          return (c, ...d) => {
            a.has(c) || a.set(c, b(c, ...d));
            return a.get(c);
          };
        };
        xkc = function (a, b, c) {
          const d = new WeakMap();
          return (e) => zkc(d, a, b, c, e);
        };
        zkc = function (a, b, c, d, e) {
          let f = a.get(e);
          f == null && ((f = b(c, d, e)), a.set(e, f));
          return f;
        };
        pkc = function (a, b) {
          return (c, d, e) => {
            b(c, d, e);
            return a(c, d, e);
          };
        };
        skc = function (a, b) {
          return (c, d, e) => {
            e = a(c, d, e);
            b(c, d, e);
            return e;
          };
        };
        rkc = function (a, b) {
          var c = Ekc();
          return (d, e, f) => {
            f = a(d, e, f);
            b(d, e, f);
            c(d, e, f);
            return f;
          };
        };
        ykc = function (a, b, c, d) {
          if (d.type !== c)
            throw a.error(b, `type error: expected ${c}, was ${d.type}`);
        };
        qkc = function (a) {
          return typeof a === "string"
            ? (b, c, d) => ykc(b, c, a, d)
            : (b, c, d) => {
                if (!a.has(d.type))
                  throw b.error(
                    c,
                    `type error: expected one of ${[...a].join(" or ")}, was ${
                      d.type
                    }`
                  );
              };
        };
        Ekc = function () {
          return (a, b, c) => {
            if (typeof c.value !== Fkc[c.type])
              throw a.error(
                b,
                `type error: expected ${c.type}, was ${typeof c.value}`
              );
          };
        };
        wkc = function (a) {
          return (b, c, d) => {
            if (!a.has(d))
              throw b.error(
                c,
                `expected one of ${[...a].join(" or ")}, was ${d}`
              );
          };
        };
        ukc = function (a) {
          if (a) {
            var b = a.min,
              c = a.max;
            u(b == null || c == null || b <= c);
            return (d, e, f) => {
              if (b != null && f < b)
                throw d.error(e, `value below min ${b}: ${f}`);
              if (c != null && f > c)
                throw d.error(e, `value above max ${b}: ${f}`);
            };
          }
        };
        tkc = function (a) {
          if (a)
            return (b, c, d) => {
              if (!a.test(d))
                throw b.error(c, `value does not match regex ${a}: '${d}'`);
            };
        };
        I1 = function (a) {
          return (b, c, d) => {
            if (d.value.type !== a)
              throw b.error(
                c,
                `expected ${Gkc[a]} resource type, got ${Gkc[d.value.type]}`
              );
            return { ...d.value, type: a };
          };
        };
        Kkc = function () {
          return new Hkc({})
            .add((a, b) => ({
              FontRef: new a(
                "FontRef",
                { id: b.string, version: b.number },
                (c) => ({ type: "font", id: c.id, version: c.version })
              ),
            }))
            .add((a, b) => ({
              MediaRef: new a(
                "MediaRef",
                { id: b.string, version: b.number },
                (c) => ({ type: "media", id: c.id, version: c.version })
              ),
            }))
            .add((a, b) => ({
              VideoRef: new a("VideoRef", { id: b.string }, (c) => ({
                type: "video",
                id: c.id,
                version: 0,
              })),
            }))
            .add((a, b) => ({
              AudioRef: new a("AudioRef", { id: b.string }, (c) => ({
                type: "audio",
                id: c.id,
                version: 0,
              })),
            }))
            .add((a, b) => ({
              EmbedRef: new a("EmbedRef", { id: b.string }, (c) => ({
                type: "embed",
                id: c.id,
                version: 0,
              })),
            }))
            .add((a, b) => ({
              SceneRef: new a("SceneRef", { id: b.string }, (c) => ({
                type: "scene",
                id: c.id,
                version: 0,
              })),
            }))
            .add((a, b) => ({
              BlueprintRef: new a(
                "BlueprintRef",
                { id: b.string, version: b.number },
                (c) => ({ type: "blueprint", id: c.id, version: c.version })
              ),
            }))
            .add((a, b) => ({
              Fill: new a("Fill", { color: b.string }, (c) =>
                __c.CO.create({ ...k1, color: c.color })
              ),
            }))
            .add((a, b) => ({
              Stroke: new a(
                "Stroke",
                {
                  color: b.string,
                  weight: b.number,
                  Cc: b.array(b.number),
                  ye: b.de,
                },
                (c) =>
                  __c.EO.create({
                    ...$ic,
                    color: c.color,
                    weight: c.weight,
                    Cc: c.Cc.items,
                    ye: c.ye,
                  })
              ),
            }))
            .add((a, b) => ({
              Richtext2: new a(
                "Richtext2",
                {
                  Cyb: b.array(
                    b.X({ pb: b.string, attrs: b.map(b.string, b.string) })
                  ),
                },
                (c) => {
                  c = c.Cyb;
                  const d = __c.Jg.Gb();
                  c.items.forEach((e) => {
                    const f = e.fields.pb;
                    d.attrs(__c.Rf(e.fields.attrs.items));
                    d.pb(f);
                  });
                  return __c.zh.create({ ...__c.bG, stream: d.build() });
                }
              ),
            }))
            .add((a, b) => ({
              Path: new a(
                "Path",
                {
                  d: b.string,
                  fill: b.instance("Fill"),
                  stroke: b.union(b.instance("Stroke"), b.undefined),
                },
                (c) => {
                  const d = c.stroke,
                    e = c.fill;
                  c = __c.sS.create({ ...ajc, d: c.d, fill: k1 });
                  Object.defineProperties(c, {
                    fill: { value: e.instance },
                    stroke: { value: Ikc(d) },
                  });
                  return c;
                }
              ),
            }))
            .add((a, b) => ({
              RectElement: new a(
                "RectElement",
                {
                  top: b.number,
                  left: b.number,
                  width: b.number,
                  height: b.number,
                  rotation: b.union(b.number, b.undefined),
                  fill: b.instance("Fill"),
                  V: b.union(b.array(b.number), b.undefined),
                  stroke: b.union(b.instance("Stroke"), b.undefined),
                },
                (c) => {
                  const d = c.stroke,
                    e = __c.zD.create({
                      ...l1,
                      id: AD.generate(),
                      top: c.top,
                      left: c.left,
                      width: c.width,
                      height: c.height,
                      rotation: c.rotation ?? l1.rotation,
                      fill: k1,
                      V: c.V?.items ?? l1.V,
                    });
                  Object.defineProperties(e, {
                    fill: { value: c.fill.instance },
                    stroke: { value: Ikc(d) },
                  });
                  return e;
                }
              ),
            }))
            .add((a, b) => ({
              ShapeElement: new a(
                "ShapeElement",
                {
                  top: b.number,
                  left: b.number,
                  width: b.number,
                  height: b.number,
                  rotation: b.union(b.number, b.undefined),
                  Ra: b.union(b.number, b.undefined),
                  viewBox: b.X({
                    top: b.number,
                    left: b.number,
                    width: b.number,
                    height: b.number,
                  }),
                  fb: b.array(b.instance("Path")),
                },
                (c) => {
                  const d = __c.MH.create({
                    ...m1,
                    id: AD.generate(),
                    top: c.top,
                    left: c.left,
                    width: c.width,
                    height: c.height,
                    rotation: c.rotation ?? m1.rotation,
                    Ra: c.Ra ?? m1.Ra,
                    fb: [],
                    viewBox: c.viewBox.fields,
                  });
                  Object.defineProperties(d, {
                    fb: {
                      value: new Jkc(
                        c.fb.items.map((e) => e1(() => e.instance))
                      ),
                    },
                  });
                  return d;
                }
              ),
            }));
        };
        Ikc = function (a) {
          return (
            a && {
              ref: a.instance,
              set() {
                throw Error(
                  "Replacing of stroke on a model unit is not yet supported"
                );
              },
            }
          );
        };
        Lkc = function (a, b, c) {
          return id(b, (d) => (...e) => {
            const {
              data: f,
              S: { width: g, height: h },
            } = d(...e);
            e = c.C.Al(f.C);
            const k =
              c.document.WM.size > 0 ? c.document.Al(f.document) : void 0;
            return {
              mc: { ...__c.fFb, app: { id: a, version: 1 } },
              J1b: k,
              nd: e,
              Gf: { width: g, height: h },
            };
          });
        };
        Nkc = function (a) {
          return { WM: a.WM, decode: Mkc(a.decode), Al: a.Al, Ho: a.Ho };
        };
        Mkc = function (a) {
          const b = new WeakMap();
          return (c) => {
            let d = b.get(c);
            d || ((d = a(c)), b.set(c, d));
            return d;
          };
        };
        Okc = function (a) {
          a = new DOMParser().parseFromString(a, "text/html");
          a = z(a.querySelector("iframe"));
          return {
            id: a.id,
            src: z(a.getAttribute("src")),
            sandbox: a.sandbox.toString(),
            allow: a.allow,
            allowFullscreen: a.allowFullscreen,
          };
        };
        Rkc = function ({ Hza: a, ge: b, bs: c, Bx: d, eb: e }) {
          const f = a.ID,
            g = a.qrb,
            h = a.K,
            k = (l, m) =>
              h.error(l, {
                Ne: "codelet: ",
                extra: new Map(Object.entries(m)),
              });
          return J1((l) => {
            const { vLa: m, XPa: n } = K1(
                () => ({
                  vLa: (q) =>
                    Pkc(g, q, { fL: l.fL, d4: l.d4, c4: l.c4, e4: l.e4 }),
                  XPa: (q) => {
                    const r = g.PZ.get(q);
                    if (r) {
                      for (const v of r.keys()) {
                        var t = r.get(v);
                        if (t?.handler) {
                          var w = g.I$;
                          t = t.handler;
                          y(!w.disposed, "IFrameHostConnector disposed");
                          w.E7.delete(t);
                        }
                      }
                      g.PZ.delete(q);
                    }
                  },
                }),
                [l.fL, l.d4, l.c4, l.e4]
              ),
              p = K1(
                () => (q) =>
                  L1(Qkc, {
                    className: q.className,
                    ID: f,
                    url: l.url,
                    embed: q.embed,
                    Z3: q.Z3,
                    vLa: m,
                    XPa: n,
                  }),
                [m, n, l.url]
              );
            return L1(__c.fy, {
              url: l.url,
              store: c,
              Sk: d,
              tF: k,
              eb: e,
              lW: b > 10,
              dk: l.dk || !1,
              yG: l.yG,
              plb: p,
            });
          });
        };
        Tkc = function (a, b) {
          b = Skc(b);
          return a.origin !== b.zQa
            ? {
                valid: !1,
                error: {
                  message: "Message origin does not match iframe src origin",
                  extra: new Map([
                    ["msg.origin", a.origin],
                    ["iframe.origin", b.zQa],
                  ]),
                },
              }
            : { valid: !0, Eda: b.Eda };
        };
        Skc = function ({ src: a, srcdoc: b, sandbox: c }) {
          if (b.length !== 0 || !c.contains("allow-same-origin")) return Ukc;
          a = new URL(a).origin;
          return a === "null" ? Ukc : { zQa: a, Eda: a };
        };
        Vkc = function (a, b) {
          if (!a) return Aa("missing 'data' field in MessageEvent");
          const c = a.sandboxCommsSource ?? a.source;
          return c
            ? c !== "iframe"
              ? Aa("invalid source")
              : a.clientId !== b
              ? Aa("unknown client id")
              : (0, __c.xa)()
            : Aa("'source' is missing in MessageEvent data object");
        };
        M1 = function (a, b) {
          y(!a.disposed, "IFrameHostConnector disposed");
          y(!a.E7.has(b), "Callback already registered");
          a.E7.add(b);
        };
        Xkc = function (a) {
          a.Ae = setTimeout(
            N1.wrap(() => {
              a.Hbb(new Wkc());
            }),
            500
          );
        };
        Zkc = async function (a, b) {
          const c = O1()();
          try {
            const f = b.requestId,
              g = b.path,
              h = b.payload,
              k = a.x3.get(g);
            if (k) {
              a.vba.b7.send({ type: "ack", requestId: f });
              var d = setInterval(
                N1.wrap(() => a.vba.b7.send({ type: "ack", requestId: f })),
                9e3
              );
              try {
                const l = c.r(await c.s(k(h)));
                clearInterval(d);
                a.vba.b7.send({ type: "response", requestId: f, payload: l });
              } catch (l) {
                c.r();
                clearInterval(d);
                b = "internal_error";
                d =
                  "Something went wrong on our end, if this issue persists please contact us.";
                if (l instanceof P1) {
                  var e = l;
                  l.code === "internal_error"
                    ? a.K.Yb(l, {
                        Ne: "Internal error in comms handler",
                        tags: new Map([
                          ["type", "request"],
                          ["path", g],
                        ]),
                      })
                    : ((b = l.code), (d = l.ULb));
                } else
                  a.MMb
                    ? a.K.Yb(l, {
                        Ne: "Unexpected error type thrown from comms handler",
                        tags: new Map([
                          ["type", "request"],
                          ["path", g],
                        ]),
                      })
                    : a.kub.error(l);
                const m = Ykc(a.vba, f, b, d);
                m.ok ||
                  a.K.TS(m.error, {
                    Ne: "unable to send error response",
                    tags: new Map([
                      ["type", "request"],
                      ["path", g],
                    ]),
                  });
              }
              if (e != null)
                for (const l of a.Pwb)
                  try {
                    l(e);
                  } catch (m) {
                    a.K.BH(m, { Ne: "Error executing errorObserver" });
                  }
            } else {
              const l = Ykc(
                a.vba,
                f,
                "internal_error",
                `No request handler configured for path: "${g}".`
              );
              l.ok ||
                a.K.TS(l.error, {
                  Ne: "unable to send error response",
                  tags: new Map([
                    ["type", "request"],
                    ["path", g],
                  ]),
                });
            }
          } finally {
            c.s();
          }
        };
        Ykc = function (a, b, c, d) {
          return a.b7.send({
            type: "error",
            requestId: b,
            code: c,
            message: d,
          });
        };
        Q1 = function (a, b, c, d, e) {
          a.handle(b, async (f) => {
            const g = O1()();
            try {
              if (f === void 0)
                throw new P1({
                  code: "internal_error",
                  message: `${b}: request cannot be undefined.`,
                });
              var h = c.ua(f);
              const k = g.r(await g.s(d(h)));
              if (e) return e.serialize(k);
            } finally {
              g.s();
            }
          });
        };
        dlc = function (a, b) {
          Q1(a, "INIT_DATA", $kc, (c) => b.j2a(c), alc);
          Q1(a, "DATA_RENDER_READY", blc, (c) => b.o2a(c), clc);
        };
        hlc = async function (a, b) {
          const c = O1()();
          try {
            const d = c.r(
                await c.s(
                  a.HS.request("INTERACTION_MODE_CHANGED", elc.serialize(b))
                )
              ),
              e = flc(d, "INTERACTION_MODE_CHANGED");
            glc.ua(e);
          } finally {
            c.s();
          }
        };
        klc = async function (a) {
          var b = new ilc({ Lka: "background" });
          const c = O1()();
          try {
            const d = c.r(
                await c.s(a.HS.request("REQUEST_SELECTION", ilc.serialize(b)))
              ),
              e = flc(d, "REQUEST_SELECTION");
            jlc.ua(e);
          } finally {
            c.s();
          }
        };
        tlc = function (a, b) {
          Q1(a, "LAYOUT_SHIFT_EVENT", llc, (c) => b.mAb(c), mlc);
          Q1(a, "SELECTION_CHANGE", nlc, (c) => b.jma(c), olc);
          Q1(a, "HOVER_ELEMENT_CHANGED", plc, (c) => b.kAb(c), qlc);
          Q1(a, "TEXT_CONTENT_CHANGED", rlc, (c) => b.vAb(c), slc);
        };
        flc = function (a, b) {
          if (!a.ok)
            throw Error(
              `Encountered an error while sending ${b} request: ${a.error}`
            );
          if (a.value == null) throw Error(`${b}: Result cannot be empty`);
          return a.value;
        };
        xlc = async function (a, b) {
          const c = O1()();
          try {
            const d = c.r(
                await c.s(a.HS.request("RENDER_ELEMENT", ulc.serialize(b)))
              ),
              e = vlc(d, "RENDER_ELEMENT");
            return wlc.ua(e);
          } finally {
            c.s();
          }
        };
        Alc = async function (a, b) {
          const c = O1()();
          try {
            const d = c.r(
                await c.s(a.HS.request("SET_CAPABILITY", ylc.serialize(b)))
              ),
              e = vlc(d, "SET_CAPABILITY");
            return zlc.ua(e);
          } finally {
            c.s();
          }
        };
        Dlc = async function (a, b) {
          const c = O1()();
          try {
            const d = c.r(
                await c.s(
                  a.HS.request("SET_EDIT_PANEL_VALUE", Blc.serialize(b))
                )
              ),
              e = vlc(d, "SET_EDIT_PANEL_VALUE");
            return Clc.ua(e);
          } finally {
            c.s();
          }
        };
        Jlc = function (a, b) {
          Q1(a, "INIT_ELEMENT", Elc, (c) => b.ZEa(c), Flc);
          Q1(a, "SET_CONFIG", Glc, (c) => b.uAb(c), Hlc);
          Q1(a, "RESIZE_EVENT", Ilc, (c) => b.bFa(c));
        };
        vlc = function (a, b) {
          if (!a.ok)
            throw Error(
              `Encountered an error while sending ${b} request: ${a.error}`
            );
          if (a.value == null) throw Error(`${b}: Result cannot be empty`);
          return a.value;
        };
        Llc = function (a, b) {
          Q1(a, "RESIZE_EVENT", Klc, (c) => b.bFa(c));
        };
        Pkc = function (a, b, { fL: c, d4: d, c4: e, e4: f }) {
          a.PZ.has(b) ||
            (a.PZ.set(b, new Map()),
            M1(
              a.I$,
              R1(a, b, {
                clientId: "canva-code-data-sdk",
                Pia: (g) => {
                  const { oYa: h } = c();
                  dlc(g, h);
                },
              })
            ),
            d &&
              M1(
                a.I$,
                R1(a, b, {
                  clientId: "canva-code-element-sdk",
                  Pia: (g) => {
                    const { rvb: h } = d(new Mlc(g));
                    Jlc(g, h);
                  },
                })
              ),
            e &&
              M1(
                a.I$,
                R1(a, b, {
                  clientId: "canva-code-editing-sdk",
                  Pia: (g) => {
                    const { jvb: h } = e(new Nlc(g));
                    tlc(g, h);
                  },
                })
              ),
            f &&
              M1(
                a.I$,
                R1(a, b, {
                  clientId: "canva-code-resizing-sdk",
                  Pia: (g) => {
                    const { ZMb: h } = f();
                    Llc(g, h);
                  },
                })
              ));
        };
        R1 = function (a, b, c) {
          const d = ({ Qrb: e }) => {
            var f = e.clientId;
            e = e.BLb;
            if (f !== c.clientId || e !== b)
              return Promise.resolve({
                type: "connection_request_not_matched",
              });
            e = z(a.PZ.get(b));
            f = z(e.get(f));
            if (f.connected)
              return Promise.resolve({ type: "already_connected" });
            const { port1: g, port2: h } = new MessageChannel();
            e = new Olc(g, a.K);
            c.Pia(e);
            f.connected = !0;
            return Promise.resolve({
              type: "connection_request_matched",
              port: h,
            });
          };
          z(a.PZ.get(b)).set(c.clientId, { handler: d, connected: !1 });
          return d;
        };
        Rlc = function ({ VQb: a, K: b, yQa: c, zab: d }) {
          a = `${a}-codelet`;
          b = b.vd(a);
          c = new Plc({ ID: a }, b, c);
          return { Hza: { ID: a, zab: d, qrb: new Qlc(c, b), K: b } };
        };
        __c.S1 = function () {
          return (a) => a;
        };
        T1 = function (a, b) {
          return b.map((c) => ({ type: a, id: c.id, version: c.version }));
        };
        __c.U1 = function (a) {
          return () => ({ ...Slc, ...a });
        };
        Tlc = function (a, b) {
          a = { ...a.g_ };
          b.fb.every((c) => !!c.fill.Ub.ref?.image && !!c.fill.Ub.ref?.video) &&
            (a.Hq = !0);
          return a;
        };
        Ulc = function (a, b) {
          a = { ...a.g_ };
          b.lb.every((c) => !!c.Ub.ref?.text) && (a.Hq = !0);
          return a;
        };
        Vlc = function (a, b) {
          a = { ...a.g_ };
          b.cells.every(
            (c) => !!c.fill.Ub.ref?.image && !!c.fill.Ub.ref?.video
          ) && (a.Hq = !0);
          return a;
        };
        Wlc = function (a, b) {
          switch (b.type) {
            case "rect":
              return (
                (a = { ...a.g_ }),
                b.fill.Ub.ref?.image && b.fill.Ub.ref?.video && (a.Hq = !0),
                a
              );
            case "shape":
              return Tlc(a, b);
            case "text":
              return (
                (a = { ...a.g_ }),
                b.Ub.ref?.text && ((a.Hq = !0), (a.gB = !0)),
                a
              );
            case "chart":
              return { ...a.g_ };
            case "line":
              return Ulc(a, b);
            case "grid":
              return Vlc(a, b);
            default:
              throw new A(b);
          }
        };
        Ylc = function (a, b) {
          return a.e.classes.K5.create(
            {},
            {
              P: { fill: Xlc(a, b.fill) },
              attributes: { ...V1(a, b), V: () => b.V },
            }
          );
        };
        Zlc = function (a, b) {
          return a.e.classes.L5.create(
            {},
            {
              P: {
                fb: a.e.list(b.fb.map((c) => a.createPath(c))),
                lb: b.lb,
                resizeMode: b.resizeMode,
                slice: b.slice,
              },
              attributes: {
                ...V1(a, b),
                width: h1(W1(a.Ub, b.width, b.Ub.ref?.width)),
                height: h1(W1(a.Ub, b.height, b.Ub.ref?.height)),
                ci: () => b.ci,
                viewBox: () => b.viewBox,
              },
            }
          );
        };
        amc = function (a, b) {
          return a.e.classes.O5.create(
            {},
            {
              P: {
                text: a.e.computed(() => {
                  var c = a.Ub;
                  var d = b.text,
                    e = b.Ub.ref?.text;
                  e
                    ? ((c = z(
                        c.Ub.get(e),
                        "Text overrides must always have an associated value"
                      )),
                      (c = X1(c, "richtext2")?.text))
                    : (c = d);
                  return c;
                }),
              },
              attributes: {
                ...V1(a, b),
                width: h1(W1(a.Ub, b.width, b.Ub.ref?.width)),
                height: h1(W1(a.Ub, b.height, b.Ub.ref?.height)),
                I: h1(W1(a.Ub, b.I, b.Ub.ref?.I)),
                N: h1(W1(a.Ub, b.N, b.Ub.ref?.N)),
                ov: h1($lc(a.Ub, b.ov, b.Ub.ref?.ov)),
              },
            }
          );
        };
        cmc = function (a, b) {
          return a.e.classes.Lva.create(
            {},
            {
              P: {
                cells: a.e.qd(
                  Object.fromEntries(
                    Array.from(b.cells.entries()).map(([c, d]) => [
                      c,
                      bmc(a, d),
                    ])
                  )
                ),
              },
              attributes: { ...V1(a, b), layout: () => b.layout },
            }
          );
        };
        fmc = function (a, b) {
          return a.e.classes.Tva.create(
            {},
            {
              P: {
                lb: a.e.list(b.lb.map((c) => dmc(a, c))),
                start: emc(a, b.start),
                end: emc(a, b.end),
                fill: b.fill,
                geometry: b.geometry,
              },
              attributes: {
                ...V1(a, b),
                weight: () => b.weight,
                color: () => b.color,
                Cc: () => b.Cc,
                ye: () => b.ye,
              },
            }
          );
        };
        Xlc = function (a, b) {
          const c = { ref: void 0, set: () => {} };
          return a.e.classes.pY.create(
            {},
            {
              P: {
                image: a.e.computed(() =>
                  gmc(a.Ub, c, b.Ub.ref?.video).ref == null
                    ? hmc(a.Ub, b.image, b.Ub.ref?.image)
                    : c
                ),
                video: a.e.computed(() =>
                  hmc(a.Ub, c, b.Ub.ref?.image).ref == null
                    ? gmc(a.Ub, b.video, b.Ub.ref?.video)
                    : c
                ),
                cb: b.cb,
              },
              attributes: {
                gk: () => b.gk,
                color: () => b.color,
                Ra: () => b.Ra,
                locked: () => b.locked,
                kh: () => b.kh,
                lm: () => b.lm,
                Zc: () => b.Zc,
                flipX: () => b.flipX,
                flipY: () => b.flipY,
              },
            }
          );
        };
        V1 = function (a, b) {
          return {
            height: () => b.height,
            width: () => b.width,
            top: h1(W1(a.Ub, b.top, b.Ub.ref?.top)),
            left: h1(W1(a.Ub, b.left, b.Ub.ref?.left)),
            rotation: () => b.rotation,
            Yg: () => Wlc(a.O5a, b),
            locked: !0,
          };
        };
        bmc = function (a, b) {
          return a.e.classes.Kva.create(
            {},
            {
              P: { fill: Xlc(a, b.fill), stroke: b.stroke },
              attributes: { V: () => b.V },
            }
          );
        };
        dmc = function (a, b) {
          return a.e.classes.Vva.create(
            {},
            {
              P: { text: b.text },
              attributes: {
                position: () => b.position,
                width: () => b.width,
                height: () => b.height,
                Vg: () => b.Vg,
                Ff: () => b.Ff,
                orientation: () => b.orientation,
              },
            }
          );
        };
        emc = function (a, b) {
          return a.e.classes.Uva.create(
            {},
            {
              attributes: {
                position: () => b.position,
                anchor: () => b.anchor,
                marker: () => b.marker,
              },
            }
          );
        };
        W1 = function (a, b, c) {
          return {
            get: () => {
              var d = c ? a.Ub?.get(c) : void 0;
              d = d && X1(d, "double");
              return d != null ? d : b;
            },
            set: (d) => Y1(a, { type: "double", value: d }, c),
          };
        };
        $lc = function (a, b, c) {
          return {
            get: () => {
              var d = c ? a.Ub?.get(c) : void 0;
              d = d && X1(d, "boolean");
              return d != null ? d : b;
            },
            set: (d) => Y1(a, { type: "boolean", value: d }, c),
          };
        };
        gmc = function (a, b, c) {
          const d = c ? a.Ub?.get(c) : void 0;
          return {
            ref: (d && X1(d, "video_fill"))?.video.ref ?? b.ref,
            set: (e) =>
              Y1(a, { type: "video_fill", value: { ...__c.CD, video: e } }, c),
          };
        };
        hmc = function (a, b, c) {
          const d = c ? a.Ub?.get(c) : void 0;
          return {
            ref: (d && X1(d, "image_fill"))?.image.ref ?? b.ref,
            set: (e) =>
              Y1(a, { type: "image_fill", value: { ...__c.CD, image: e } }, c),
          };
        };
        X1 = function (a, b) {
          if (a.type !== b)
            throw Error(`Expected override type ${b} but got ${a.type}`);
          return a.value;
        };
        Y1 = function (a, b, c) {
          if (!c)
            throw Error(
              "No override key is available, but this is being set on an instance. This is likely an error with the locking logic."
            );
          a.Ub.set(c, b);
        };
        $1 = async function (a, b) {
          const c = O1()();
          try {
            const [d] = c.r(await c.s(a.Qka([b])));
            return new Z1({ id: b.id, url: d.fonts[0].files[0].url });
          } finally {
            c.s();
          }
        };
        imc = async function (a, b, c) {
          const d = O1()();
          try {
            const e = d.r(await d.s($1(a, c)));
            return Alc(b, e);
          } finally {
            d.s();
          }
        };
        jmc = async function (a, b, c, d, e, f, g) {
          const h = O1()();
          try {
            try {
              const k = b.pla.ref?.first(),
                l = a.Ca,
                m = h.r(
                  await h.s(
                    xlc(c, {
                      config: b.config,
                      ST:
                        l != null && k != null
                          ? h.r(await h.s($1(l, k)))
                          : void 0,
                    })
                  )
                );
              a.config.$t?.Eua({ ...m, eJ: m.eJ?.size }, b, d, e, f, g);
            } catch (k) {
              h.r(), a.K.BH(k);
            } finally {
              a.jNa();
            }
          } finally {
            h.s();
          }
        };
        kmc = function (a) {
          var [, b] = a.match(/^#?([a-fA-F0-9]{3,8})$/) ?? ["", ""];
          switch (b.length) {
            case 3:
              return `#${b.charAt(0).repeat(2)}${b.charAt(1).repeat(2)}${b
                .charAt(2)
                .repeat(2)}`.toLowerCase();
            case 6:
              return `#${b}`.toLowerCase();
            case 8:
              return `#${b.substring(0, 6)}`.toLowerCase();
          }
          const [, c, d, e] = a.match(
            /^rgba?\(\s*(\d{1,3}%?)\s*,\s*(\d{1,3}%?)\s*,\s*(\d{1,3}%?)\s*(?:,\s*([\d.]+)?%?\s*)?\)$/
          ) ?? ["", "", "", ""];
          b = parseInt(c, 10);
          const f = parseInt(d, 10),
            g = parseInt(e, 10);
          if (b >= 0 && b <= 255 && f >= 0 && f <= 255 && g >= 0 && g <= 255)
            return `#${b.toString(16).padStart(2, "0")}${f
              .toString(16)
              .padStart(2, "0")}${g.toString(16).padStart(2, "0")}`;
          throw Error(`Unrecognized color: ${a}`);
        };
        mmc = function (a, b) {
          const c = new Map();
          return a2(
            () => {
              const d = new Map();
              a.config.forEach((e, f) => {
                let g;
                const h = c.get(f);
                e.textContent !== h?.textContent &&
                  (g = { ...(g ?? new b2({})), textContent: e.textContent });
                e.backgroundColor !== h?.backgroundColor &&
                  (g = {
                    ...(g ?? new b2({})),
                    backgroundColor: e.backgroundColor,
                  });
                e.color !== h?.color &&
                  (g = { ...(g ?? new b2({})), color: e.color });
                g && d.set(f, g);
                c.set(f, { ...e });
              });
              return d;
            },
            async (d) => b.Lda(new lmc({ config: d })),
            { fireImmediately: !0 }
          );
        };
        nmc = function (a, b) {
          return a2(
            () => a.U6b,
            (c) => {
              hlc(b, new elc({ mode: c }));
              c === 2 && klc(b);
            },
            { fireImmediately: !0 }
          );
        };
        pmc = function (a) {
          const b = omc(a);
          c2(() => {
            if (b.current === !0 && a === !1)
              try {
                document.dispatchEvent(
                  new PointerEvent("pointerup", {
                    bubbles: !0,
                    cancelable: !0,
                    view: window,
                    pointerId: 1,
                    pointerType: "mouse",
                  })
                ),
                  document.dispatchEvent(
                    new MouseEvent("mouseup", {
                      bubbles: !0,
                      cancelable: !0,
                      view: window,
                    })
                  );
              } catch (c) {
                throw Error(
                  `Failed to dispatch pointer release events for codelet iframe: ${c}`
                );
              }
            b.current = a;
          }, [a]);
        };
        Imc = function (a) {
          function b(d, e) {
            var f = c;
            e = e();
            u(!f.wda.has(d));
            e = { document: Nkc(f.LXa(d, e.document)), C: Nkc(f.LXa(d, e.C)) };
            f.wda.set(d, e);
            return { id: d, wr: e };
          }
          const c = a.eRa;
          return {
            Dt: b("w:wnJF5T87v", qmc),
            D_: b("w:xB9fK2LmQ", rmc),
            fj: a.CCa
              ? Promise.all([
                  __webpack_require__.me(833346).then(() => __c.smc),
                  __webpack_require__.me(331271).then(() => __c.tmc),
                  __webpack_require__.me(586744).then(() => __c.umc),
                  __webpack_require__.me(87781).then(() => __c.vmc),
                  __webpack_require__.me(514990).then(() => __c.wmc),
                  __webpack_require__.me(5091).then(() => __c.xmc),
                  __webpack_require__.me(542692).then(() => __c.ymc),
                  __webpack_require__.me(146145).then(() => __c.zmc),
                  __webpack_require__.me(409978).then(() => __c.Amc),
                  __webpack_require__.me(81288).then(() => __c.Bmc),
                  __webpack_require__.me(825815).then(() => __c.Cmc),
                ]).then(
                  N1.wrap(([d, e, f, g, h, k, l, m, n, p, q]) => ({
                    j_: b("w:cm9wgGptP", d.eh),
                    m_: b("w:yLMS4dWnl", e.eh),
                    n_: b("w:2flp30CGQ", f.eh),
                    o_: b("w:1Nv6K6Dtv", g.eh),
                    p_: b("w:5Nv6K6Dtv", h.eh),
                    q_: b("w:6Nv6K6Dtv", k.eh),
                    r_: b("w:7Nv6K6Dtv", l.eh),
                    s_: b("w:8Nv6K6Dtv", m.eh),
                    t_: b("w:9Nv6K6Dtv", n.eh),
                    k_: b("w:sSrc7m4Q3", p.eh),
                    l_: b("w:ANv6K6Dtv", q.eh),
                  }))
                )
              : void 0,
            XE: b("w:JR4G8hDDg", Dmc),
            FZ: b("w:KS5H9iEEh", Emc),
            form: __webpack_require__
              .me(195783)
              .then(() => __c.Fmc)
              .then(N1.wrap((d) => b("widget:form", d.eh))),
            OO: a.ICa
              ? __webpack_require__
                  .me(17977)
                  .then(() => __c.Gmc)
                  .then(N1.wrap((d) => b("w:K7mQ9xR3p", d.eh)))
              : void 0,
            scene: a.NCa
              ? __webpack_require__
                  .me(191943)
                  .then(() => __c.d2)
                  .then(N1.wrap((d) => b("w:2pbXJMtm1", d.eh)))
              : void 0,
            button: __webpack_require__
              .me(755775)
              .then(() => __c.Hmc)
              .then(N1.wrap((d) => b("w:PQccHDsCJ", d.eh))),
          };
        };
        Omc = function (a) {
          function b({ id: f, wr: g }, h, k) {
            var l = e;
            h = h(k);
            k = z(l.mMa.wda.get(f));
            u(k.C === g.C);
            u(!l.SXa.has(f));
            g = Lkc(f, h, g);
            l.SXa.set(f, g);
            return g;
          }
          const c = new Jmc(),
            d = a.fRa,
            e = a.cRa;
          return {
            Ljc: c,
            fj: d.fj
              ? Promise.all([
                  d.fj,
                  __webpack_require__.me(833346).then(() => __c.smc),
                  __webpack_require__.me(331271).then(() => __c.tmc),
                  __webpack_require__.me(586744).then(() => __c.umc),
                  __webpack_require__.me(87781).then(() => __c.vmc),
                  __webpack_require__.me(514990).then(() => __c.wmc),
                  __webpack_require__.me(5091).then(() => __c.xmc),
                  __webpack_require__.me(542692).then(() => __c.ymc),
                  __webpack_require__.me(146145).then(() => __c.zmc),
                  __webpack_require__.me(409978).then(() => __c.Amc),
                  __webpack_require__.me(81288).then(() => __c.Bmc),
                  __webpack_require__.me(825815).then(() => __c.Cmc),
                ]).then(
                  N1.wrap(([f, g, h, k, l, m, n, p, q, r, t, w]) => ({
                    j_: b(f.j_, g.dh, void 0),
                    m_: b(f.m_, h.dh, void 0),
                    n_: b(f.n_, k.dh, void 0),
                    o_: b(f.o_, l.dh, void 0),
                    p_: b(f.p_, m.dh, void 0),
                    q_: b(f.q_, n.dh, void 0),
                    r_: b(f.r_, p.dh, void 0),
                    s_: b(f.s_, q.dh, void 0),
                    t_: b(f.t_, r.dh, void 0),
                    k_: b(f.k_, t.dh, void 0),
                    l_: b(f.l_, w.dh, void 0),
                  }))
                )
              : void 0,
            scene: d.scene
              ? Promise.all([
                  d.scene,
                  __webpack_require__.me(191943).then(() => __c.d2),
                ]).then(N1.wrap(([f, g]) => b(f, g.dh, void 0)))
              : void 0,
            button: Promise.all([
              d.button,
              __webpack_require__.me(755775).then(() => __c.Hmc),
            ]).then(N1.wrap(([f, g]) => b(f, g.dh, { kka: c.kka }))),
            XE: b(d.XE, Kmc, void 0),
            FZ: b(d.FZ, Lmc, void 0),
            form: Promise.all([
              d.form,
              __webpack_require__.me(195783).then(() => __c.Fmc),
            ]).then(N1.wrap(([f, g]) => b(f, g.dh, void 0))),
            Dt: b(d.Dt, Mmc, void 0),
            D_: b(d.D_, Nmc, void 0),
            OO: d.OO
              ? Promise.all([
                  d.OO,
                  __webpack_require__.me(17977).then(() => __c.Gmc),
                ]).then(N1.wrap(([f, g]) => b(f, g.dh, void 0)))
              : void 0,
          };
        };
        knc = function (a) {
          const b = a.fRa,
            c = a.Zfa,
            d = a.eR,
            e = a.vg,
            f = a.yI;
          a = a.mi;
          class g extends Pmc {
            async load() {
              const m = O1()();
              try {
                const [p, q, r] = m.r(
                    await m.s(
                      Promise.all([
                        this.vn,
                        this.gn(),
                        Promise.resolve(this.mi),
                      ])
                    )
                  ),
                  t = p.id,
                  w = p.wr,
                  v = q.Io({
                    yI: {
                      ...f,
                      kb: e.Tz(`widgets.rendering.clients.${this.Rl}`),
                    },
                    mi: r,
                  });
                const x = z(c.mMa.wda.get(t));
                u(x.C === w.C);
                u(!c.nW.has(t));
                Qmc.has(t) || (__c.Vzb.set(t, Rmc), Qmc.add(t));
                const { Kwb: B, MHa: C } = Smc(c, w, v),
                  D = Tmc(c, w, v, C),
                  F = {
                    C: B,
                    email: D,
                    exports: v.exports,
                    metadata: v.metadata,
                    xGb: Umc(w, v.metadata),
                    MHa: C,
                    y_: v.y_,
                  };
                c.nW.set(t, F);
                var n = F;
                d?.vcc(t);
                return { id: t, wr: w, dda: n, Rl: this.Rl };
              } finally {
                m.s();
              }
            }
            constructor(m) {
              super(m.id, m.gn);
              this.vn = m.vn;
              this.mi = m.mi;
              this.Rl = m.Rl ?? "default";
            }
          }
          const h = {
            Dt: new g({
              id: "w:wnJF5T87v",
              vn: Promise.resolve(b.Dt),
              gn: () => __webpack_require__.me(967932).then(() => Vmc),
              mi: { bx: a.bx, PE: a.PE },
              Rl: "blueprint",
            }),
            D_: new g({
              id: "w:xB9fK2LmQ",
              vn: Promise.resolve(b.D_),
              gn: () => __webpack_require__.me(471642).then(() => Wmc),
              mi: { bx: a.bx },
              Rl: "documentBlueprint",
            }),
            j_: b.fj
              ? new g({
                  id: "w:cm9wgGptP",
                  vn: b.fj.then(N1.wrap((m) => m.j_)),
                  gn: () => __webpack_require__.me(61176).then(() => __c.Xmc),
                  mi: void 0,
                  Rl: "demo1",
                })
              : null,
            m_: b.fj
              ? new g({
                  id: "w:yLMS4dWnl",
                  vn: b.fj.then(N1.wrap((m) => m.m_)),
                  gn: () => __webpack_require__.me(151625).then(() => __c.Ymc),
                  mi: void 0,
                  Rl: "demo2",
                })
              : null,
            n_: b.fj
              ? new g({
                  id: "w:2flp30CGQ",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.n_))),
                  gn: () => __webpack_require__.me(529630).then(() => __c.Zmc),
                  mi: void 0,
                  Rl: "demo3",
                })
              : null,
            o_: b.fj
              ? new g({
                  id: "w:1Nv6K6Dtv",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.o_))),
                  gn: () => __webpack_require__.me(513699).then(() => __c.$mc),
                  mi: void 0,
                  Rl: "demo4",
                })
              : null,
            p_: b.fj
              ? new g({
                  id: "w:5Nv6K6Dtv",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.p_))),
                  gn: () => __webpack_require__.me(804084).then(() => __c.anc),
                  mi: void 0,
                  Rl: "demo5",
                })
              : null,
            q_: b.fj
              ? new g({
                  id: "w:6Nv6K6Dtv",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.q_))),
                  gn: () => __webpack_require__.me(742903).then(() => __c.bnc),
                  mi: void 0,
                  Rl: "demo6",
                })
              : null,
            r_: b.fj
              ? new g({
                  id: "w:7Nv6K6Dtv",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.r_))),
                  gn: () => __webpack_require__.me(609106).then(() => __c.cnc),
                  mi: void 0,
                  Rl: "demo7",
                })
              : null,
            s_: b.fj
              ? new g({
                  id: "w:8Nv6K6Dtv",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.s_))),
                  gn: () => __webpack_require__.me(685791).then(() => __c.dnc),
                  mi: void 0,
                  Rl: "demo8",
                })
              : null,
            t_: b.fj
              ? new g({
                  id: "w:9Nv6K6Dtv",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.t_))),
                  gn: () => __webpack_require__.me(695688).then(() => __c.enc),
                  mi: void 0,
                  Rl: "demo9",
                })
              : null,
            k_: b.fj
              ? new g({
                  id: "w:sSrc7m4Q3",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.k_))),
                  gn: () => __webpack_require__.me(295670).then(() => __c.fnc),
                  mi: void 0,
                  Rl: "demo10",
                })
              : null,
            l_: b.fj
              ? new g({
                  id: "w:ANv6K6Dtv",
                  vn: Promise.resolve(b.fj.then(N1.wrap((m) => m.l_))),
                  gn: () => __webpack_require__.me(747905).then(() => __c.gnc),
                  mi: void 0,
                  Rl: "demo11",
                })
              : null,
            XE: new g({
              id: "w:JR4G8hDDg",
              vn: Promise.resolve(b.XE),
              gn: () => __webpack_require__.me(211259).then(() => hnc),
              mi: { $L: a.$L, Ca: a.Ca, nq: a.nq },
              Rl: "codelet",
            }),
            FZ: new g({
              id: "w:KS5H9iEEh",
              vn: Promise.resolve(b.FZ),
              gn: () => __webpack_require__.me(90261).then(() => inc),
              mi: { $L: a.$L, nq: a.nq },
              Rl: "codelet2",
            }),
            form: new g({
              id: "widget:form",
              vn: b.form,
              gn: () => __webpack_require__.me(195783).then(() => __c.Fmc),
              mi: { a1: a.a1, Cj: a.Cj },
              Rl: "form",
            }),
            OO: b.OO
              ? new g({
                  id: "w:K7mQ9xR3p",
                  vn: b.OO,
                  gn: () => __webpack_require__.me(630501).then(() => __c.jnc),
                  mi: void 0,
                  Rl: "navigationMenu",
                })
              : null,
            scene: b.scene
              ? new g({
                  id: "w:2pbXJMtm1",
                  vn: b.scene,
                  gn: () => __webpack_require__.me(191943).then(() => __c.d2),
                  mi: { LA: a.LA },
                  Rl: "scene",
                })
              : null,
            button: new g({
              id: "w:PQccHDsCJ",
              vn: b.button,
              gn: () => __webpack_require__.me(755775).then(() => __c.Hmc),
              mi: void 0,
              Rl: "button",
            }),
          };
          a = new Set([
            "widget:form",
            "w:JR4G8hDDg",
            "w:wnJF5T87v",
            "w:2pbXJMtm1",
            "w:PQccHDsCJ",
          ]);
          const k = [];
          for (var l of Object.values(h))
            l && a.has(l.id) && k.push(l.dn(Promise.resolve()));
          l = Promise.allSettled(k).then(N1.wrap(() => {}));
          return {
            nW: {
              Dt: h.Dt.dn(l),
              D_: h.D_.dn(l),
              fj: b.fj && {
                j_: h.j_.dn(l),
                m_: h.m_.dn(l),
                n_: h.n_.dn(l),
                o_: h.o_.dn(l),
                p_: h.p_.dn(l),
                q_: h.q_.dn(l),
                r_: h.r_.dn(l),
                s_: h.s_.dn(l),
                t_: h.t_.dn(l),
                k_: h.k_.dn(l),
                l_: h.l_.dn(l),
              },
              XE: h.XE.dn(l),
              FZ: h.FZ.dn(l),
              form: h.form?.dn(l) ?? void 0,
              OO: h.OO?.dn(l) ?? void 0,
              scene: h.scene?.dn(l) ?? void 0,
              button: h.button?.dn(l) ?? void 0,
            },
            V0a: () => {
              const m = [];
              for (const n of Object.values(h))
                n && m.push(n.dn(Promise.resolve()));
              return Promise.allSettled(m);
            },
          };
        };
        e2 = function () {
          throw Error("ref not found");
        };
        mnc = function (a, b) {
          return class extends lnc {
            componentDidCatch(c) {
              a.error(c);
              this.setState({ hasError: !0 });
            }
            render() {
              return this.state.hasError
                ? L1(__c.Kr, {
                    background: "criticalLow",
                    width: "full",
                    height: "full",
                    padding: "0.25u",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    role: "alert",
                    children: L1(__c.ts, {
                      size: "xsmall",
                      alignment: "center",
                      children: J("Q6XSow"),
                    }),
                  })
                : L1(b, { ...this.props });
            }
            constructor(...c) {
              super(...c);
              this.state = { hasError: !1 };
            }
          };
        };
        Smc = function (a, b, c) {
          const d = c.C,
            e = (c = c.X7) ? new nnc(c) : void 0;
          c = e ? (f) => e.Mc(f.C) : void 0;
          switch (d.type) {
            case 0:
              a = onc(a, d, b, c);
              break;
            case 1:
              a = pnc(a, d, b, c);
              break;
            default:
              throw new A(d);
          }
          return { Kwb: a, MHa: e };
        };
        Tmc = function (a, b, c, d) {
          c = c.email;
          if (c != null) {
            var e = d ? (g) => d.Mc(g.C) : void 0,
              f = c.type;
            switch (f) {
              case 2:
                return qnc(a, c, b, e);
              default:
                throw new A(f);
            }
          }
        };
        Umc = function (a, b) {
          return (c) => {
            if (b)
              return (
                (c = a.C.decode(c.C.nd).data),
                {
                  type: b.type,
                  eX: typeof b.eX === "function" ? b.eX(c) : b.eX,
                  name: typeof b.name === "function" ? b.name(c) : b.name,
                }
              );
          };
        };
        onc = function (a, b, c, d) {
          const e = b.sx,
            { Exa: f, Z7: g, wr: h, ILa: k } = rnc(a, c);
          return typeof e === "object"
            ? ((b = a.N4.types),
              (b = b.KZ(
                b.union(b.instance("RectElement"), b.instance("ShapeElement"))
              )),
              snc(
                a,
                f,
                h,
                b,
                e,
                (l) => new tnc(() => l().map((m) => m.instance)),
                k
              ))
            : {
                type: 0,
                sx: (l, m) => {
                  const { document: n, C: p } = h.decode(f(l)).data;
                  m = g(l, m);
                  l = d
                    ? { document: n, C: p, local: d(l) }
                    : { document: n, C: p, local: void 0 };
                  return e(l, m);
                },
                rba: f2(k),
                JO: g2(k),
                jU: h2(k),
                jW: i2(k),
              };
        };
        pnc = function (a, b, c, d) {
          const e = b.Component,
            { Exa: f, Z7: g, wr: h, ILa: k } = rnc(a, c);
          return {
            type: 1,
            rba: f2(k),
            JO: g2(k),
            jU: h2(k),
            jW: i2(k),
            Component: mnc(
              a.K,
              j2(({ model: l, ge: m, Uya: n, eQ: p, $q: q }) => {
                n = unc(a.jg, l, m, q, n);
                q = K1(() => {
                  const { document: r, C: t } = h.decode(f(l)).data;
                  return d
                    ? { document: r, C: t, local: d(l) }
                    : { document: r, C: t, local: void 0 };
                }, [l]);
                m = g(l, m);
                return L1(e, { data: q, jg: n, Ia: m, eQ: p });
              })
            ),
          };
        };
        qnc = function (a, b, c, d) {
          const e = b.Component,
            { Exa: f, Z7: g, wr: h, ILa: k } = rnc(a, c);
          return {
            type: 2,
            rba: f2(k),
            JO: g2(k),
            jU: h2(k),
            jW: i2(k),
            Component: mnc(
              a.K,
              j2(({ model: l, ge: m, scale: n }) => {
                const p = vnc(a.yvb, n),
                  q = K1(() => {
                    const { document: r, C: t } = h.decode(f(l)).data;
                    return d
                      ? { document: r, C: t, local: d(l) }
                      : { document: r, C: t, local: void 0 };
                  }, [l]);
                m = g(l, m);
                return L1(e, { data: q, jg: p, scale: n, Ia: m });
              })
            ),
          };
        };
        rnc = function (a, b) {
          return {
            Exa: (c) => ({ document: wnc(a, c), C: c.C.nd }),
            Z7: (c, d) => a.ava.Z7(c, d),
            wr: ljc(b),
            ILa: new xnc(),
          };
        };
        snc = function (a, b, c, d, e, f, g) {
          const h = a.BAa(a.N4, c, d).compile(e);
          return {
            type: 0,
            sx: (k) => ({ Na: f(h(b(k))) }),
            JO: g2(g),
            rba: f2(g),
            jU: h2(g),
            jW: i2(g),
          };
        };
        wnc = function (a, b) {
          return (
            a.Ea.Fn.first(
              (c) =>
                c.app.id === b.C.mc.app.id &&
                c.app.version === b.C.mc.app.version
            )?.data ?? __c.PS.create(new Map())
          );
        };
        ync = function (a, b) {
          return a.nW.get(b.C.mc.app.id)?.xGb(b);
        };
        f2 = function (a) {
          return k2((b) => {
            if ((b = a.get(b.C)) && b.size !== 0)
              return Array.from(b)
                .map((c) => c.W9())
                .reduce(
                  (c, d) => ({
                    width: Math.max(c.width, d.width),
                    height: Math.max(c.height, d.height),
                  }),
                  { width: -Infinity, height: -Infinity }
                );
          });
        };
        g2 = function (a) {
          return k2((b, c) => {
            b = a.get(b);
            if (!b || b.size === 0) return c;
            for (const d of b) if (d.JO) return d.JO(c);
            return c;
          });
        };
        h2 = function (a) {
          return k2((b) =>
            (b = a.get(b.C)) && b.size !== 0
              ? Array.from(b).flatMap((c) => c.jU())
              : []
          );
        };
        i2 = function (a) {
          return (b, c) => {
            a.add(b.C, c);
            return () => a.remove(b.C, c);
          };
        };
        Cnc = function (a) {
          var b = a.bva;
          const c = a.dRa,
            d = a.AVb,
            e = a.OAa,
            f = a.N4,
            g = a.K,
            h = a.Ea,
            k = a.CMa,
            l = a.Dbb;
          a = new znc(a.Ko, h);
          const m = new Anc(h, b, f, e, g, a, c, d);
          b = new Bnc();
          k && Pic(k, (n) => ync(m, n));
          l && l((n) => ync(m, n));
          return { Zfa: m, Pw: m, ava: a, Wjb: b };
        };
        Enc = function (a, b) {
          if (!a) return "Arial, Helvetica, sans-serif";
          const c = __c.vo(a);
          a = b.find((d) => d.id === c.id && d.version === c.version);
          switch (a?.name) {
            case "Arimo":
            case "Arial":
              return "Arial, Helvetica, sans-serif";
            case "Helvetica":
            case "Helvetica Now":
              return "Helvetica, Arial, sans-serif";
            case "Times New Roman MT":
            case "Times New Roman":
              return '"Times New Roman", Times, serif';
            case "Tahoma":
              return "Tahoma, Geneva, sans-serif";
            case "Trebuchet MS":
              return '"Trebuchet MS", Helvetica, sans-serif';
            case "Lucida Console":
              return '"Lucida Console", Monaco, monospace';
            case "Comic Sans":
              return '"Comic Sans MS", "Comic Sans", "Chalkboard SE", Chalkboard, "Marker Felt", Arial, sans-serif';
            case "Courier New OS":
            case "Courier New":
              return '"Courier New", monospace';
            case "Georgia Pro":
            case "Georgia":
              return "Georgia, serif";
            case "Verdana Pro":
            case "Verdana":
              return "Verdana, Geneva, sans-serif";
            default:
              return a?.name
                ? `${Dnc(a.name)}, ${"Arial, Helvetica, sans-serif"}`
                : "Arial, Helvetica, sans-serif";
          }
        };
        Dnc = function (a) {
          a = a.replace(/["']/g, "");
          return /[\s,]/.test(a) ? `"${a}"` : a;
        };
        Gnc = function () {
          ({ Oi: a } = { Oi: [] });
          var a;
          return ({ text: b }) => {
            const c = Fnc(b, a);
            return L1("span", {
              style: {
                ...c,
                display: "table-cell",
                width: "100%",
                height: "100%",
                verticalAlign: "middle",
                boxSizing: "border-box",
              },
              children: b.stream.ba,
            });
          };
        };
        Fnc = function (a, b) {
          var c = (q) =>
              [...a.stream.Dv(q)[q]].values().next().value ?? __c.Of.qc[q],
            d = c("font-family");
          b = Enc(d, b);
          d = c("font-size");
          var e = c("color"),
            f = c("font-weight"),
            g = c("font-style"),
            h = c("decoration"),
            k = c("strikethrough"),
            l = c("direction"),
            m = c("text-align"),
            n = c("leading");
          c = c("tracking");
          const p = [];
          h === "underline" && p.push("underline");
          k === "strikethrough" && p.push("line-through");
          h = p.length > 0 ? p.join(" ") : "none";
          return {
            color: e,
            fontSize: `${d}px`,
            fontWeight: f,
            fontFamily: b,
            fontStyle: g === "italic" ? "italic" : "normal",
            textDecoration: h,
            direction: l,
            textAlign: Hnc(l, m),
            lineHeight: `${Inc(n)}em`,
            letterSpacing: `${Inc(c)}em`,
          };
        };
        Hnc = function (a, b) {
          const c = {
            start: "left",
            center: "center",
            end: "right",
            justify: "justify",
          };
          if (a !== "rtl") return c[b];
          switch (b) {
            case "start":
              return "end";
            case "end":
              return "start";
            default:
              return c[b];
          }
        };
        Inc = function (a) {
          if (!Number.isFinite(a)) throw Error("Invalid milliEms value");
          return a / 1e3;
        };
        Jnc = function (a) {
          a.DR && (a.DR(), (a.DR = null));
          const b = a.props.Pub;
          b.forEach((c) => {
            window.addEventListener(c, a.iTa);
          });
          a.DR = () => {
            b.forEach((c) => {
              window.removeEventListener(c, a.iTa);
            });
          };
        };
        Nnc = function (a) {
          const b = J1(function (c) {
            const [{ store: d, Ma: e }] = l2(() => {
              const f = new Knc(),
                g = new Lnc(f);
              return { store: f, Ma: g };
            });
            return L1(Mnc, {
              Tba: e.reset,
              children: L1(__c.cZb, {
                nCb: e,
                oCb: d,
                D4a: a.bs.contains(c.url),
                children: ({ dk: f }) => c.children({ dk: f }),
              }),
            });
          });
          return J1((c) =>
            c.NVa && a.eb?.status !== 2
              ? L1(b, { ...c })
              : c.children({ dk: !1 })
          );
        };
        Onc = function (a) {
          return j2(function (b) {
            return L1("div", {
              className: "gcYy_A PYuKbg",
              children: L1(__c.Hw, {
                l9: "both",
                children: ({ width: c, height: d }) =>
                  L1(a.Zj, {
                    fill: b.fill,
                    Hb: c,
                    Xb: d,
                    De: void 0,
                    animation: void 0,
                    YA: !1,
                    ea: void 0,
                    ia: void 0,
                  }),
              }),
            });
          });
        };
        Qnc = function (a) {
          const b = a.Ca,
            c = a.$T,
            d = (e) => {
              e = __c.vo(e);
              b.wC([e], { xm: !0 });
              return b.jda(e);
            };
          return j2(function (e) {
            var f = e.SDa;
            const g = e.fontWeight,
              h = e.rya,
              k = e.Oc,
              l = e.Iob,
              m = e.ariaInvalid,
              n = e.disabled,
              p = e.id,
              q = e.name,
              r = e.inputMode,
              t = e.onBlur,
              w = e.onFocus,
              v = e.onChange,
              x = e.padding,
              B = e.placeholder,
              C = e.pab,
              D = e.readOnly,
              F = e.outline,
              L = e.paddingInlineEnd,
              M = e.type,
              N = e.value,
              Q = e.width;
            e = {
              boxSizing: e.boxSizing,
              color: e.Ej,
              fontSize: e.fontSize,
              backgroundColor: e.backgroundColor,
              borderStyle: e.borderStyle,
              borderRadius: e.borderRadius,
              borderWidth: e.borderWidth,
              fontFamily: f && d(f),
              fontWeight: g && __c.Eo(g),
              padding: x,
              paddingInlineEnd: L,
              outline: F,
              width: Q,
            };
            [f] = l2(() => c?.Tzb());
            return L1("div", {
              ref: f?.Xk,
              className: "BHOPhg PYuKbg",
              children: L1("input", {
                "aria-describedby": k,
                "aria-errormessage": l,
                "aria-invalid": m,
                className: Pnc(["_6Yde8g", C && "sR0SUA"]),
                disabled: n,
                id: p,
                name: q,
                inputMode: r,
                onBlur: t,
                onFocus: w,
                onChange: v,
                placeholder: B,
                readOnly: D,
                type: M,
                value: N,
                style: {
                  ...e,
                  "--srRiKA": C,
                  "--oiOG3Q": h?.default,
                  "--oGOcXA": h?.gh,
                  "--UBd2ow": h?.focus,
                },
                "data-1p-ignore": !0,
                "data-bwignore": !0,
                "data-lpignore": !0,
                "data-protonpass-ignore": !0,
                "data-form-type": "other",
              }),
            });
          });
        };
        Rnc = function () {
          return j2(function ({ link: a, $q: b, children: c }) {
            return (a = a != null && b != null ? b(a) : void 0)
              ? L1("a", { ...a, children: c })
              : c;
          });
        };
        Snc = function () {
          return () => L1(__c.rW, { mediaType: "embed", failed: !1 });
        };
        Tnc = function (a) {
          return j2(function (b) {
            return L1("div", {
              className: "oUJNhQ PYuKbg",
              children: L1(a.Ke, {
                text: b.text,
                animation: void 0,
                cd: "middle",
                qa: void 0,
                ob: void 0,
                Lf: [],
                writingMode: 1,
              }),
            });
          });
        };
        Unc = function () {
          return j2(function (a) {
            return L1("div", {
              className: a.className,
              style: a.style,
              children: a.children,
            });
          });
        };
        Vnc = function (a) {
          const b = a.Ca,
            c = a.$T,
            d = (e) => {
              e = __c.vo(e);
              b.wC([e], { xm: !0 });
              return b.jda(e);
            };
          return j2(function (e) {
            var f = e.SDa;
            const g = e.fontSize,
              h = e.fontWeight,
              k = e.rya,
              l = e.Oc,
              m = e.Iob,
              n = e.ariaInvalid,
              p = e.disabled,
              q = e.id,
              r = e.name,
              t = e.onBlur,
              w = e.onFocus,
              v = e.onChange,
              x = e.padding,
              B = e.paddingInlineEnd,
              C = e.placeholder,
              D = e.pab,
              F = e.readOnly,
              L = e.resize,
              M = e.outline,
              N = e.rows,
              Q = e.value,
              S = e.width,
              R = e.whiteSpace,
              W = e.wordBreak;
            e = {
              backgroundColor: e.backgroundColor,
              borderRadius: e.borderRadius,
              borderStyle: e.borderStyle,
              borderWidth: e.borderWidth,
              boxSizing: e.boxSizing,
              color: e.Ej,
              fontFamily: f && d(f),
              fontSize: g,
              fontWeight: h && __c.Eo(h),
              outline: M,
              padding: x,
              paddingInlineEnd: B,
              resize: L,
              whiteSpace: R,
              width: S,
              wordBreak: W,
            };
            [f] = l2(() => c?.Tzb());
            return L1("div", {
              ref: f?.Xk,
              className: "BHOPhg PYuKbg",
              children: L1("textarea", {
                "aria-describedby": l,
                "aria-errormessage": m,
                "aria-invalid": n,
                className: Pnc(["_6Yde8g", D && "sR0SUA"]),
                disabled: p,
                id: q,
                name: r,
                onBlur: t,
                onFocus: w,
                onChange: v,
                placeholder: C,
                rows: N,
                readOnly: F,
                style: {
                  ...e,
                  "--srRiKA": D,
                  "--oiOG3Q": k?.default,
                  "--oGOcXA": k?.gh,
                  "--UBd2ow": k?.focus,
                },
                value: Q,
              }),
            });
          });
        };
        Xnc = function (a) {
          const b = new Wnc(),
            c = Unc(),
            d = J1((m) => (b.qt ? L1(b.qt, { ...m }) : L1(c, { ...m }))),
            e = Nnc({ bs: a.bs, eb: a.eb }),
            f = Snc(),
            g = Rnc(),
            h = Tnc({ Ke: a.Ke }),
            k = Onc({ Zj: a.Zf }),
            l = Qnc({ Ca: a.Ca, $T: a.$T });
          a = Vnc({ Ca: a.Ca, $T: a.$T });
          return {
            dRa: {
              Hva: e,
              bmb: f,
              Xva: g,
              qt: d,
              Xl: h,
              An: k,
              sga: l,
              kwa: a,
            },
            Xjb: b,
          };
        };
        __c.UI.prototype.TS = __c.ca(38, function (a, b) {
          this.console.error(...__c.Gy(this, "critical", a, b));
        });
        __c.VI.prototype.TS = __c.ca(37, function (a, b) {
          this.qx.TS(a, b);
          __c.SI(this, a, "critical", b);
        });
        var Ync = class {
            constructor(a) {
              this.ref = a;
            }
          },
          Znc = class {
            get ref() {
              return this.box.get();
            }
            constructor(a) {
              this.box = a;
            }
          },
          $nc = class {
            get ref() {
              return this.box.ref;
            }
            set() {
              throw Error("cannot set unmodifiable box");
            }
            constructor(a) {
              this.box = a;
            }
          },
          m2 = __webpack_require__(186901),
          e1 = m2.EW,
          aoc = m2.fm,
          boc = m2.h5,
          coc = m2.m3,
          a2 = m2.mJ,
          n2 = m2.sH,
          o2 = m2.XI;
        var doc = __webpack_require__(296713),
          L1 = doc.jsx,
          eoc = doc.jsxs;
        var p2 = __webpack_require__(978109),
          foc = p2.Component,
          j2 = p2.memo,
          lnc = p2.PureComponent,
          q2 = p2.useCallback,
          c2 = p2.useEffect,
          K1 = p2.useMemo,
          omc = p2.useRef,
          l2 = p2.useState;
        var J1 = __webpack_require__(270531).PA;
        var O1 = __webpack_require__(75402)._;
        var N1 = __webpack_require__(245307).Fm;
        var k2 = __webpack_require__(536618).iB;
        var goc = __webpack_require__,
          hoc = goc(208463),
          Pnc = goc.n_x(hoc)();
        var ioc;
        ioc = Symbol.iterator;
        var joc = class {
          get size() {
            return this.cells.size;
          }
          get(a) {
            return this.cells.get(a)?.get();
          }
          has(a) {
            return this.cells.has(a);
          }
          forEach(a) {
            for (const [b, c] of this.cells.entries()) a(c.get(), b);
          }
          map(a) {
            const b = [];
            for (const [c, d] of this.cells.entries()) b.push(a(d.get(), c));
            return b;
          }
          every(a) {
            for (const [b, c] of this.cells.entries())
              if (!a(c.get(), b)) return !1;
            return !0;
          }
          entries() {
            return this.Xh().entries();
          }
          keys() {
            return this.cells.keys();
          }
          *values() {
            for (const a of this.cells.values()) yield a.get();
          }
          Xh() {
            const a = new Map();
            for (const [b, c] of this.cells.entries()) a.set(b, c.get());
            return a;
          }
          [ioc]() {
            return this.Xh()[Symbol.iterator]();
          }
          constructor(a) {
            this.cells = new Map(a);
          }
        };
        var koc;
        koc = Symbol.iterator;
        var Qic = class {
          get qd() {
            return this.UPb.get();
          }
          get size() {
            return this.qd.size;
          }
          get(a) {
            return this.qd.get(a);
          }
          has(a) {
            return this.qd.has(a);
          }
          forEach(a) {
            this.qd.forEach(a);
          }
          map(a) {
            return this.qd.map(a);
          }
          every(a) {
            return this.qd.every(a);
          }
          entries() {
            return this.qd.entries();
          }
          keys() {
            return this.qd.keys();
          }
          values() {
            return this.qd.values();
          }
          Xh() {
            return this.qd.Xh();
          }
          [koc]() {
            return this.qd[Symbol.iterator]();
          }
          set(a, b) {
            return this.qd.set(a, b);
          }
          delete(a) {
            return this.qd.delete(a);
          }
          constructor(a) {
            this.UPb = a;
          }
        };
        var loc;
        loc = Symbol.iterator;
        var moc = class {
          get size() {
            return this.qd.size;
          }
          get(a) {
            return this.qd.get(a);
          }
          has(a) {
            return this.qd.has(a);
          }
          forEach(a) {
            this.qd.forEach(a);
          }
          map(a) {
            return this.qd.map(a);
          }
          every(a) {
            return this.qd.every(a);
          }
          entries() {
            return this.qd.entries();
          }
          keys() {
            return this.qd.keys();
          }
          values() {
            return this.qd.values();
          }
          Xh() {
            return this.qd.Xh();
          }
          [loc]() {
            return this.qd[Symbol.iterator]();
          }
          set() {
            return this.Xy();
          }
          delete() {
            return this.Xy();
          }
          Xy() {
            throw Error("dict not modifiable");
          }
          constructor(a) {
            this.qd = a;
          }
        };
        var noc,
          ooc = class {
            get value() {
              return this.box.get();
            }
            constructor(a, b) {
              this.id = a;
              this.box = b;
            }
          };
        noc = Symbol.iterator;
        var Jkc = class {
          static G(a) {
            K(a, { ws: e1, PT: e1, aV: e1 });
          }
          get ws() {
            const a = new Map();
            this.cells.forEach((b, c) => a.set(b.value, c));
            return a;
          }
          Il(a) {
            return z(this.ws.get(a), "ref not found");
          }
          get empty() {
            return !this.cells.length;
          }
          count() {
            return this.cells.length;
          }
          toArray() {
            return this.cells.map((a) => a.value);
          }
          Xh() {
            return new Map(this.map((a, b) => [b, a]));
          }
          get PT() {
            return this.cells[0]?.value;
          }
          get aV() {
            return this.cells[this.cells.length - 1]?.value;
          }
          first(a) {
            return a ? this.cells.find((b) => a(b.value))?.value : this.PT;
          }
          last(a) {
            if (!a) return this.aV;
            const b = this.cells;
            for (let c = b.length - 1; c >= 0; c--) {
              const d = b[c];
              if (a(d.value)) return d.value;
            }
          }
          next(a, b) {
            const c = this.cells;
            for (a = this.Il(a) + 1; a < c.length; a++) {
              const d = c[a];
              if (d && (!b || b(d.value))) return d.value;
            }
          }
          previous(a, b) {
            const c = this.cells;
            for (a = this.Il(a) - 1; a >= 0; a--) {
              const d = c[a];
              if (d && (!b || b(d.value))) return d.value;
            }
          }
          pe(a, b) {
            a = this.ws.get(a);
            b = this.ws.get(b);
            u(a != null);
            u(b != null);
            return a < b ? -1 : a > b ? 1 : 0;
          }
          Jp(a) {
            return this.cells[this.Il(a)].id;
          }
          has(a) {
            return this.ws.has(a);
          }
          Pq(a) {
            return new __c.GM(this, a);
          }
          map(a) {
            return this.cells.map((b) => a(b.value, b.id));
          }
          flatMap(a) {
            return this.cells.flatMap((b) => a(b.value, b.id));
          }
          filter(a) {
            return this.cells
              .filter((b) => a(b.value, b.id))
              .map((b) => b.value);
          }
          forEach(a) {
            this.cells.forEach((b) => a(b.value, b.id));
          }
          reduce(a, b) {
            return this.cells.reduce((c, d) => a(c, d.value, d.id), b);
          }
          some(a) {
            return this.cells.some((b) => a(b.value, b.id));
          }
          every(a) {
            return this.cells.every((b) => a(b.value, b.id));
          }
          [noc]() {
            return this.toArray()[Symbol.iterator]();
          }
          constructor(a) {
            this.cells = (Jkc.G(this), void 0);
            this.cells = a.map((b, c) => new ooc(String(c), b));
          }
        };
        var poc, Yic, Sic, qoc, roc;
        __c.g1 = class {
          map(a, b) {
            const c = this.get,
              d = this.set;
            return new __c.g1(
              () => a(c()),
              (e) => d(b(e))
            );
          }
          project({ get: a, set: b }) {
            const c = this.get,
              d = this.set;
            return new __c.g1(
              () => a(c()),
              (e) => d(b(c(), e))
            );
          }
          constructor(a, b) {
            this.get = a;
            this.set = b;
          }
        };
        poc = class {
          read(a) {
            return f1(a) ? a() : a;
          }
          computed(a) {
            const b = e1(a);
            return () => b.get();
          }
          map(a, b) {
            return f1(a) ? () => b(a()) : b(a);
          }
          box(a) {
            return new $nc(f1(a) ? new Znc(e1(a)) : new Ync(a));
          }
          list(a) {
            const b = this.map(
              a,
              (c) =>
                new __c.Eub(new Jkc(c.map((d) => (f1(d) ? e1(d) : Tic(d)))))
            );
            return f1(b) ? __c.Zg(() => b()) : b;
          }
          qd(a) {
            const b = this.map(a, (c) => {
              c = new Map(
                Object.entries(c).map(([d, e]) => {
                  e = f1(e) ? e1(e) : Tic(e);
                  return [d, e];
                })
              );
              return new moc(new joc(c));
            });
            return f1(b) ? Ric(() => b()) : b;
          }
          constructor() {
            this.classes = kjc();
          }
        };
        Yic = (a) => {
          const b = a.Fk,
            c = a.Ub,
            d = c.P,
            e = c.attributes;
          Uic(a.args, d, e);
          return {
            create: function (f, g) {
              const h = {};
              var k;
              const l = g?.P;
              g = g?.attributes;
              if (l)
                for (const [m, n] of Object.entries(l))
                  u(m in d, "unknown override: '{}'", m),
                    f1(n) ? ((k || (k = {}))[m] = n) : (h[m] = qoc(n));
              if (g)
                for (const [m, n] of Object.entries(g))
                  u(m in e, "unknown override: '{}'", m),
                    (h[m] =
                      n instanceof __c.g1
                        ? n
                        : f1(n)
                        ? { enumerable: !0, get: n, set: Sic }
                        : roc(n));
              if (k)
                return Vic(
                  k,
                  Xic((m) => {
                    const n = b(f);
                    Object.defineProperties(n, { ...h, ...id(m, qoc) });
                    return n;
                  })
                );
              k = b(f);
              Object.defineProperties(k, h);
              return k;
            },
          };
        };
        Sic = () => {};
        qoc = (a) => ({ enumerable: !0, writable: !1, value: a });
        roc = (a) => ({ enumerable: !0, get: () => a, set: Sic });
        var i1 = {
          top: void 0,
          left: void 0,
          width: void 0,
          height: void 0,
          rotation: void 0,
          locked: void 0,
          Yg: void 0,
        };
        var r2 = new Map(),
          s2 = [],
          k1 = Object.freeze({
            gk: void 0,
            image: void 0,
            video: void 0,
            cb: void 0,
            color: void 0,
            Ra: 0,
            locked: !0,
            kh: !0,
            lm: void 0,
            Zc: void 0,
            J: void 0,
            transition: void 0,
            flipX: !1,
            flipY: !1,
          }),
          ajc = Object.freeze({ fill: k1, stroke: void 0, V: 0 }),
          $ic = Object.freeze({
            weight: 0,
            color: "#000000",
            fill: k1,
            Cc: s2,
            ye: !1,
          }),
          t2 = Object.freeze({
            top: 0,
            left: 0,
            width: 0,
            height: 0,
            rotation: 0,
            Ra: 0,
            Ti: void 0,
            fa: void 0,
            J: void 0,
            transition: void 0,
            qa: s2,
            ec: s2,
            animation: void 0,
            fg: void 0,
            link: void 0,
            locked: !0,
            Yg: void 0,
            kh: !0,
            lm: void 0,
            Ya: void 0,
            Vga: void 0,
            Qf: s2,
            NG: r2,
            eH: r2,
            anchor: void 0,
            Ph: r2,
          }),
          l1 = Object.freeze({
            ...t2,
            type: "rect",
            fill: k1,
            stroke: void 0,
            V: s2,
          }),
          m1 = Object.freeze({
            ...t2,
            type: "shape",
            slice: void 0,
            ci: void 0,
            lb: s2,
            resizeMode: void 0,
          }),
          bjc = Object.freeze({
            ...t2,
            type: "text",
            text: Object.freeze({ stream: __c.Jg.cC("\n"), Vb: r2 }),
            Ha: Object.freeze({ Va: [] }),
            gf: void 0,
            placeholder: void 0,
            Ff: 1,
            writingMode: void 0,
            I: void 0,
            N: void 0,
            Hp: !1,
            ov: void 0,
            Vg: void 0,
            Zc: void 0,
          }),
          cjc = Object.freeze({ ...t2, type: "embed" }),
          ijc = Object.freeze({
            ...t2,
            type: "grid",
            cells: r2,
            layout: Object.freeze({
              template: s2,
              WB: s2,
              Mj: s2,
              sv: 0,
              mw: 0,
            }),
          }),
          jjc = Object.freeze({ fill: k1, stroke: void 0, V: s2 }),
          gjc = Object.freeze({ type: "elbowed", fh: s2, V: 0 }),
          hjc = Object.freeze({ type: "curved", depth: 0, yr: 0 }),
          djc = Object.freeze({
            marker: void 0,
            anchor: void 0,
            position: void 0,
          }),
          fjc = Object.freeze({
            text: Object.freeze({ ...__c.bG, stream: __c.Jg.cC("\n") }),
            width: 0,
            height: 0,
            position: 0.5,
            orientation: 1,
            Ff: 2,
            Vg: void 0,
            Zc: void 0,
          }),
          ejc = Object.freeze({
            ...t2,
            type: "line",
            weight: 2,
            start: djc,
            end: djc,
            fill: k1,
            geometry: void 0,
            lb: s2,
            color: "#000000",
            Cc: s2,
            ye: !1,
          });
        var n1 = class {
            static of(a, b, c) {
              return new n1(a, b, c);
            }
            map(a) {
              return a(this);
            }
            constructor(a, b, c) {
              this.eqa = a;
              this.resultType = b;
              this.apply = c;
            }
          },
          toc = class {
            map(a) {
              return a(this);
            }
            constructor(a, b) {
              var c = soc;
              this.Fob = a;
              this.resultType = b;
              this.apply = c;
            }
          },
          u2 = class {
            map(a) {
              return a(this);
            }
            constructor(a, b, c) {
              this.GKb = a;
              this.resultType = b;
              this.apply = c;
            }
          },
          voc = class {
            map(a) {
              return a(this);
            }
            constructor(a, b, c) {
              var d = uoc;
              this.keyType = a;
              this.valueType = b;
              this.resultType = c;
              this.apply = d;
            }
          },
          pjc = class {
            map(a) {
              return a(this);
            }
            constructor(a, b, c, d) {
              this.itemType = a;
              this.bpb = b;
              this.resultType = c;
              this.reduce = d;
            }
          };
        var ujc = class {
          map(a) {
            return a(this);
          }
          constructor(a, b) {
            this.type = a;
            this.get = b;
          }
        };
        __c.woc = rjc(4);
        __c.xoc = rjc(6);
        __c.yoc = sjc(5);
        __c.v2 = sjc(0);
        var zoc = class {},
          Ljc = class extends zoc {
            kya(a) {
              return new Ljc(a(this.value));
            }
            MDa(a) {
              return a(this.value);
            }
            constructor(a) {
              super();
              this.value = this.value = a;
            }
          },
          Mjc = class extends zoc {
            kya(a, b) {
              return new Mjc(b(this.value));
            }
            MDa(a, b) {
              return b(this.value);
            }
            constructor(a) {
              super();
              this.value = this.value = a;
            }
          };
        var wjc = class {
            map(a) {
              return a(this);
            }
          },
          C2 = class extends wjc {
            iGa(a) {
              return this === a || a.$Na((b) => this.iaa(b));
            }
            YU() {
              throw Error(`${this} is not iterable`);
            }
            AIa(a) {
              const b = this.propTypes ?? (this.propTypes = this.moa());
              if (!b) throw Error(`${this} is not navigable"`);
              if (!b.hasOwnProperty(a))
                throw Error(`${this} has no navigable property "${a}"`);
              return b[a];
            }
            moa() {
              throw Error(`${this} is not navigable`);
            }
            UDa(a) {
              a(this);
            }
            $Na(a) {
              return a(this);
            }
            constructor() {
              super();
              this.kind = "simple";
              this.propTypes = void 0;
            }
          },
          D2 = class extends C2 {
            iaa(a) {
              return a instanceof D2 && this.name === a.name;
            }
            toString() {
              return this.name;
            }
            constructor(a) {
              super();
              this.name = a;
            }
          },
          Aoc = class extends C2 {
            iaa(a) {
              return a instanceof Aoc && this.Fk === a.Fk;
            }
            toString() {
              return this.Fk.name;
            }
            constructor(a) {
              super();
              this.Fk = a;
            }
          },
          Boc = class extends C2 {
            iaa(a) {
              return (
                a instanceof Boc && this.Fk === a.Fk && q1(this.arg, a.arg)
              );
            }
            toString() {
              return `${this.Fk}<${this.arg}>`;
            }
            constructor(a, b) {
              super();
              this.Fk = a;
              this.arg = b;
            }
          },
          Coc = class extends Boc {
            YU() {
              return this.arg;
            }
            moa() {
              const a = this.arg;
              return {
                size: w1.number,
                empty: w1.de,
                get first() {
                  return w1.optional(a);
                },
              };
            }
            constructor(a) {
              super("array", a);
            }
          },
          Doc = class extends Boc {
            YU() {
              return this.arg;
            }
            moa() {
              const a = this.arg;
              return {
                size: w1.number,
                empty: w1.de,
                get first() {
                  return w1.optional(a);
                },
              };
            }
            constructor(a) {
              super("set", a);
            }
          },
          Eoc = class extends C2 {
            iaa(a) {
              return (
                a instanceof Eoc &&
                q1(this.key, a.key) &&
                q1(this.value, a.value)
              );
            }
            toString() {
              return `map<${this.key}, ${this.value}>`;
            }
            constructor(a, b) {
              super();
              this.key = a;
              this.value = b;
            }
          },
          Foc = class extends C2 {
            iaa(a) {
              return a instanceof Foc
                ? Object.entries(a.fields).every(
                    ([b, c]) =>
                      this.fields.hasOwnProperty(b) && q1(this.fields[b], c)
                  )
                : !1;
            }
            moa() {
              return this.fields;
            }
            toString() {
              const a = Object.entries(this.fields);
              return a.length
                ? `{ ${a.map(([b, c]) => `${b}: ${c}`).join(", ")} }`
                : "{}";
            }
            constructor(a) {
              super();
              this.fields = a;
            }
          },
          E2 = class extends wjc {
            iGa(a) {
              return this === a || this.ai.every((b) => b.iGa(a));
            }
            YU() {
              return w1.union(...this.ai.map((a) => a.YU()));
            }
            AIa(a) {
              return w1.union(...this.ai.map((b) => b.AIa(a)));
            }
            UDa(a) {
              this.ai.forEach((b) => b.UDa(a));
            }
            $Na(a) {
              return this.ai.some((b) => b.$Na(a));
            }
            toString() {
              return this.ai.length
                ? this.ai.map((a) => a.toString()).join(" | ")
                : "never";
            }
            constructor(a) {
              super();
              this.ai = a;
              this.kind = "disjunction";
              u(a.length !== 1);
            }
          },
          Goc = new E2([]),
          Hoc = new D2("string"),
          Ioc = new D2("number"),
          Joc = new D2("boolean"),
          Koc = new D2("undefined"),
          Loc = new E2([Hoc, Ioc, Joc]),
          Moc = class {
            get never() {
              return Goc;
            }
            get string() {
              return Hoc;
            }
            get number() {
              return Ioc;
            }
            get de() {
              return Joc;
            }
            get undefined() {
              return Koc;
            }
            get primitive() {
              return Loc;
            }
            optional(a) {
              return w1.union(a, w1.undefined);
            }
            array(a) {
              return new Coc(a);
            }
            set(a) {
              return new Doc(a);
            }
            KZ(a) {
              return new E2([new Coc(a), new Doc(a)]);
            }
            map(a, b) {
              return new Eoc(a, b);
            }
            X(a) {
              return new Foc({ ...a });
            }
            union(...a) {
              if (a.length === 0) return Goc;
              if (a.length === 1) return a[0];
              const b = new Set();
              for (const d of a) tjc(d).UDa((e) => b.add(e));
              a = [...b];
              if (a.length === 0) return Goc;
              if (a.length === 1) return a[0];
              if (a.length === 2) {
                const [d, e] = a;
                return q1(d, e) ? e : q1(e, d) ? d : new E2(a);
              }
              const c = new Set();
              for (const d of a)
                [...c].some((e) => q1(d, e)) ||
                  (c.forEach((e) => q1(e, d) && c.delete(e)), c.add(d));
              return c.size === 1 ? [...c][0] : new E2([...c]);
            }
            constructor() {
              this.optional = r1(this.optional);
              this.array = r1(this.array);
              this.set = r1(this.set);
              this.KZ = r1(this.KZ);
            }
          },
          Noc = class extends Moc {
            instance(a) {
              return new Aoc(a);
            }
          },
          w1 = new Noc(),
          Ooc = class extends Moc {
            instance(a) {
              return new Aoc(z(this.classes[a]));
            }
            constructor(a) {
              super();
              this.classes = a;
            }
          };
        var Poc,
          Qoc,
          F2 = Symbol("value"),
          Roc = class {
            get props() {
              return this.Jnb ?? (this.Jnb = this.Oxa());
            }
          },
          Soc = class {
            get size() {
              return this[F2].length;
            }
            get empty() {
              return this[F2].length === 0;
            }
            get first() {
              return this[F2][0];
            }
            constructor(a) {
              this[F2] = a;
            }
          };
        Poc = Symbol.iterator;
        var Toc = class extends Roc {
            Oxa() {
              return new Soc(this.items);
            }
            map(a) {
              return this.items.map(a);
            }
            [Poc]() {
              return this.items[Symbol.iterator]();
            }
            toString() {
              return this.items.length
                ? `[${Array.from(this.items, s1).join(", ")}]`
                : "[]";
            }
            constructor(a) {
              super();
              this.kind = "array";
              this.items = [...a];
            }
          },
          Uoc = class {
            get size() {
              return this[F2].size;
            }
            get empty() {
              return this[F2].size === 0;
            }
            get first() {
              return this[F2][Symbol.iterator]().next().value;
            }
            constructor(a) {
              this[F2] = a;
            }
          };
        Qoc = Symbol.iterator;
        var Voc = class extends Roc {
            Oxa() {
              return new Uoc(this.items);
            }
            map(a) {
              return Array.from(this.items, a);
            }
            [Qoc]() {
              return this.items[Symbol.iterator]();
            }
            toString() {
              return this.items.size
                ? `Set [${Array.from(this.items, s1).join(", ")}]`
                : "Set []";
            }
            constructor(a) {
              super();
              this.kind = "set";
              this.items = new Set(a);
            }
          },
          Woc = class {
            toString() {
              return this.items.size
                ? `Map {${Array.from(
                    this.items,
                    ([a, b]) => `[${s1(a)}]: ${s1(b)}`
                  ).join(", ")}}`
                : "Map {}";
            }
            constructor(a) {
              this.items = a;
              this.kind = "map";
            }
          },
          Xoc = class extends Roc {
            Oxa() {
              return this.fields;
            }
            toString() {
              const a = Object.entries(this.fields);
              return a.length
                ? `{ ${[...a].map(([b, c]) => `${b}: ${s1(c)}`).join(", ")} }`
                : "{}";
            }
            constructor(a) {
              super();
              this.fields = a;
              this.kind = "record";
            }
          },
          Yoc = class {
            toString() {
              return `[instance ${this.Fk.name}]`;
            }
            constructor(a, b) {
              this.Fk = a;
              this.instance = b;
              this.kind = "instance";
            }
          },
          Zoc = class {
            array(a) {
              return new Toc(a);
            }
            set(a) {
              return new Voc(a);
            }
            map(a) {
              return new Woc(new Map(a));
            }
            X(a) {
              return new Xoc({ ...a });
            }
          },
          $oc = class extends Zoc {
            instance(a, b) {
              return new Yoc(a, b);
            }
            stringify(a) {
              return s1(a);
            }
            constructor() {
              super();
              this.qh = zjc;
            }
          },
          A1 = new $oc(),
          apc = class extends Zoc {
            instance(a, b) {
              a = z(this.classes[a]);
              return new Yoc(a, b);
            }
            constructor(a) {
              super();
              this.classes = a;
            }
          };
        var Jjc = {
            [0]: ojc(w1.number, w1.number, (a) => -a),
            [1]: ojc(w1.string, w1.number, (a) => a.length),
            [2]: ojc(w1.de, w1.de, (a) => !a),
            [3]: o1(w1.number, w1.number, w1.number, (a, b) => a + b),
            [4]: o1(w1.number, w1.number, w1.number, (a, b) => a - b),
            [5]: o1(w1.number, w1.number, w1.number, (a, b) => a * b),
            [6]: o1(w1.number, w1.number, w1.number, (a, b) => a / b),
            [7]: o1(w1.number, w1.number, w1.number, (a, b) => a % b),
            [8]: o1(w1.string, w1.string, w1.string, (a, b) => a + b),
            [9]: o1(w1.number, w1.number, w1.de, (a, b) => a === b),
            [10]: o1(w1.number, w1.number, w1.de, (a, b) => a !== b),
            [11]: o1(w1.number, w1.number, w1.de, (a, b) => a < b),
            [12]: o1(w1.number, w1.number, w1.de, (a, b) => a <= b),
            [13]: o1(w1.number, w1.number, w1.de, (a, b) => a > b),
            [14]: o1(w1.number, w1.number, w1.de, (a, b) => a >= b),
            [15]: o1(w1.de, w1.de, w1.de, (a, b) => a && b),
            [16]: o1(w1.de, w1.de, w1.de, (a, b) => a || b),
          },
          Pjc = {
            [2]: new u2(w1.number, w1.number, (a) =>
              a.reduce((b, c) => b + c, 0)
            ),
            [3]: new u2(w1.number, w1.number, (a) =>
              a.reduce((b, c) => b * c, 1)
            ),
            [4]: new u2(w1.number, w1.number, (a) => Math.max(...a)),
            [5]: new u2(w1.number, w1.number, (a) => Math.min(...a)),
            [6]: new u2(w1.string, w1.string, (a) => a.join("")),
          },
          bpc = (a) => A1.array(a),
          cpc = (a) => A1.set(a),
          Njc = {
            [0]: (a) => new u2(a, w1.array(a), bpc),
            [1]: (a) => new u2(a, w1.set(a), cpc),
          },
          uoc = (a) => A1.map(a),
          Ajc = { [0]: (a, b) => new voc(a, b, w1.map(a, b)) },
          soc = (a) => A1.X(a),
          Sjc = { [0]: (a) => new toc(a, w1.X(a)) },
          dpc = (a, b) => A1.array(b.map((c) => c())),
          epc = (a, b) => A1.array(b.flatMap((c) => c().items)),
          fpc = (a, b) => A1.array(a.filter((c, d) => b[d]()).map((c) => c())),
          gpc = (a, b) => b.some((c) => c()),
          hpc = (a, b) => b.every((c) => c()),
          ipc = (a, b) => a.find((c, d) => b[d]())?.(),
          Cjc = {
            [0]: (a, b) => b.map((c) => p1(a, c, w1.array(c), dpc)),
            [1]: (a, b) =>
              b.YU().map((c) => p1(a, w1.array(c), w1.array(c), epc)),
            [2]: (a) => p1(a, w1.de, w1.array(a), fpc),
            [3]: (a) => p1(a, w1.de, w1.de, gpc),
            [4]: (a) => p1(a, w1.de, w1.de, hpc),
            [5]: (a) => p1(a, w1.de, w1.optional(a), ipc),
          };
        var u1 = class {
          define(a, b) {
            return new u1(new Map([[a, b]]), this);
          }
          resolve(a) {
            const b = this.defs.get(a);
            if (b) return b;
            if (this.parent) return this.parent.resolve(a);
            throw Error(`undefined symbol: "${a}"`);
          }
          constructor(a, b) {
            this.defs = a;
            this.parent = b;
          }
        };
        var kpc = (a, b, c) => {
            const d = t1.create(b.WM),
              e = new jpc(a);
            return {
              compile: (f) => {
                const g = Gjc(e, d, f).as(c);
                return (h) => {
                  h = new u1(new Map(b.decode(h).gMa));
                  return g(h);
                };
              },
            };
          },
          t1 = class {
            static create(a) {
              return new t1(new u1(new Map(a)), new u1(new Map()));
            }
            constructor(a = new u1(new Map()), b = new u1(new Map())) {
              this.vars = a;
              this.O9 = b;
            }
          },
          jpc = class {
            constructor(a) {
              this.types = a;
            }
          },
          y1 = class {
            static of(a, b) {
              return new y1(a, b);
            }
            as(a) {
              if (!q1(this.type, a))
                throw Error(
                  `type ${this.type} does not match expected type: ${a}`
                );
              return this.evaluate;
            }
            computed() {
              const a = this.evaluate;
              return new y1(this.type, (b) => {
                const c = e1(a(b), { equals: A1.qh });
                return () => c.get();
              });
            }
            map(a) {
              return a(this.type, this.evaluate);
            }
            constructor(a, b) {
              this.type = a;
              this.evaluate = b;
            }
          },
          ckc = class {
            as(a, b) {
              const c = this.eqa,
                d = this.resultType;
              if (a.length < c.length)
                throw Error(
                  `Target signature provides too few arguments. Expected ${c.length} or more, got ${a.length}.`
                );
              for (let e = 0; e < c.length; e++)
                if (!q1(a[e], c[e]))
                  throw Error(
                    `Types of parameter ${e} are incompatible.  Type ${a[e]} is not assignable to parameter type: ${c[e]}`
                  );
              if (!q1(d, b))
                throw Error(
                  `return type ${d} is not assignable to expected type: ${b}`
                );
              return this.evaluate;
            }
            map(a) {
              return a(this);
            }
            constructor(a, b, c) {
              this.eqa = a;
              this.resultType = b;
              this.evaluate = c;
            }
          };
        var Hkc = class {
            add(a) {
              a = a(lpc, this.types);
              return new Hkc({ ...this.classes, ...a });
            }
            resolve(a) {
              return this.classes[a];
            }
            evaluate(a) {
              const b = this.types;
              switch (a.kind) {
                case 0:
                  switch (a.name) {
                    case "string":
                      return b.string;
                    case "number":
                      return b.number;
                    case "boolean":
                      return b.de;
                    case "undefined":
                      return b.undefined;
                    default:
                      throw new A(a);
                  }
                case 1:
                  return b.instance(a.name);
                case 4:
                  switch (a.name) {
                    case "array":
                      return b.array(this.evaluate(a.xUa));
                    case "set":
                      return b.set(this.evaluate(a.xUa));
                    default:
                      throw new A(a);
                  }
                case 5:
                  switch (a.name) {
                    case "map":
                      const c = this.evaluate(a.xUa);
                      a = this.evaluate(a.mZb);
                      if (!q1(c, b.primitive))
                        throw Error(`key type is not a primitive: ${c}`);
                      return b.map(c, a);
                    default:
                      throw new A(a);
                  }
                case 3:
                  return b.union(...a.args.map((c) => this.evaluate(c)));
                case 2:
                  return b.X(id(a.args, (c) => this.evaluate(c)));
                default:
                  throw new A(a);
              }
            }
            constructor(a) {
              this.classes = a;
              this.types = new Ooc(this.classes);
              this.values = new apc(this.classes);
            }
          },
          lpc = class {
            constructor(a, b, c) {
              this.name = a;
              this.create = c;
              this.kHb = new n1([w1.X(b)], w1.instance(this), (d) =>
                A1.instance(this, c(d.fields))
              );
            }
          };
        G2 = __c.G2 = class {};
        G2.val = (a, b) => F1(0, 0, () => b)(a);
        G2.KE = (a, b) => F1(1, 0, () => b)(a);
        G2.ref = (a, b) => F1(0, 0, () => b)(a);
        G2.xJb = () => {
          var a = __c.H2;
          return F1(1, 1, () => a)(1);
        };
        G2.P9a = (a, b) => F1(0, 1, () => b)(a);
        G2.ita = F1(0, 0, B1);
        G2.b_a = F1(0, 0, fkc);
        G2.hj = F1(0, 0, gkc);
        G2.Ou = F1(1, 0, B1);
        G2.qVa = F1(1, 0, dkc);
        G2.a_a = F1(1, 0, fkc);
        G2.aoa = F1(1, 0, gkc);
        G2.bG = F1(1, 0, ekc);
        G2.zUa = F1(1, 0, hkc);
        G2.wy = F1(1, 1, B1);
        G2.gca = F1(1, 1, dkc);
        G2.mk = F1(1, 1, fkc);
        G2.BJb = F1(1, 1, ekc);
        G2.lD = F1(1, 1, gkc);
        G2.M9a = F1(1, 1, hkc);
        G2.jk = F1(0, 0, C1);
        G2.listRef = F1(0, 0, D1);
        G2.uZa = F1(0, 0, function (a) {
          return { kind: 9, itemType: a };
        });
        G2.OK = F1(0, 0, E1);
        G2.zib = F1(0, 0, ikc);
        G2.AJb = F1(0, 1, C1);
        G2.CJb = F1(0, 1, D1);
        G2.FJb = F1(0, 1, E1);
        G2.wVa = F1(1, 0, E1);
        G2.N9a = F1(1, 1, C1);
        G2.zJb = F1(1, 1, D1);
        G2.hca = F1(1, 1, E1);
        G2.hta = B1;
        G2.mCb = ekc;
        G2.caa = C1;
        G2.F5a = D1;
        G2.Uh = E1;
        G2.R4 = ikc;
        G2.wHb = G1({});
        var mpc;
        mpc = Symbol.iterator;
        var kkc = class {
          static G(a) {
            K(a, { dba: e1 });
          }
          get dba() {
            const a = new Map();
            this.base.forEach((b) => a.set(this.Tg(b), b));
            return a;
          }
          Tv(a) {
            return z(this.dba.get(a));
          }
          X1(a) {
            return a != null ? this.Tg(a) : void 0;
          }
          get size() {
            return this.base.size;
          }
          get(a) {
            a = this.base.get(a);
            return this.X1(a);
          }
          has(a) {
            return this.base.has(a);
          }
          forEach(a) {
            this.base.forEach((b, c) => a(this.Tg(b), c));
          }
          map(a) {
            return this.base.map((b, c) => a(this.Tg(b), c));
          }
          set(a, b) {
            return this.Tg(this.base.set(a, this.dK(b)));
          }
          every(a) {
            return this.base.every((b, c) => a(this.Tg(b), c));
          }
          delete(a) {
            this.base.delete(a);
          }
          entries() {
            return mkc(this.base.entries(), ([a, b]) => [a, this.Tg(b)]);
          }
          keys() {
            return this.base.keys();
          }
          values() {
            return mkc(this.base.values(), this.Tg);
          }
          [mpc]() {
            return this.Xh()[Symbol.iterator]();
          }
          Xh() {
            return Ed(this.base.Xh(), this.Tg);
          }
          constructor(a, b, c) {
            this.base = a;
            this.dK = b;
            this.Tg = c;
            kkc.G(this);
          }
        };
        var npc;
        npc = Symbol.iterator;
        var nkc = class {
          static G(a) {
            K(a, { dba: e1 });
          }
          get dba() {
            const a = new Map();
            this.base.forEach((b) => a.set(this.Tg(b), b));
            return a;
          }
          Tv(a) {
            return z(this.dba.get(a));
          }
          X1(a) {
            return a != null ? this.Tg(a) : void 0;
          }
          get empty() {
            return this.base.empty;
          }
          count() {
            return this.base.count();
          }
          toArray() {
            return this.base.toArray().map(this.Tg);
          }
          Xh() {
            return Ed(this.base.Xh(), this.Tg);
          }
          [npc]() {
            return this.toArray()[Symbol.iterator]();
          }
          first(a) {
            return this.X1(this.base.first(a && ((b) => a(this.Tg(b)))));
          }
          last(a) {
            return this.X1(this.base.last(a && ((b) => a(this.Tg(b)))));
          }
          next(a, b) {
            return this.X1(
              this.base.next(this.Tv(a), b && ((c) => b(this.Tg(c))))
            );
          }
          previous(a, b) {
            return this.X1(
              this.base.previous(this.Tv(a), b && ((c) => b(this.Tg(c))))
            );
          }
          pe(a, b) {
            return this.base.pe(this.Tv(a), this.Tv(b));
          }
          Jp(a) {
            return this.base.Jp(this.Tv(a));
          }
          has(a) {
            return this.base.has(this.Tv(a));
          }
          set(a, b) {
            return this.Tg(this.base.set(a, this.dK(b)));
          }
          replace(a, b) {
            return this.Tg(this.base.replace(this.Tv(a), this.dK(b)));
          }
          append(a) {
            return this.Tg(this.base.append(this.dK(a)));
          }
          prepend(a) {
            return this.Tg(this.base.prepend(this.dK(a)));
          }
          HJ(a, b) {
            return this.Tg(this.base.HJ(a && this.Tv(a), this.dK(b)));
          }
          insertBefore(a, b) {
            return this.Tg(this.base.insertBefore(a && this.Tv(a), this.dK(b)));
          }
          $F(a, b) {
            return this.base.$F(a && this.Tv(a), b.map(this.dK)).map(this.Tg);
          }
          delete(a) {
            this.base.delete(this.Tv(a));
          }
          jF(a) {
            this.base.jF(a && ((b) => a(this.Tg(b))));
          }
          moveBefore(a, b) {
            this.base.moveBefore(a && this.Tv(a), this.Tv(b));
          }
          Pq(a) {
            return new __c.GM(this, a);
          }
          map(a) {
            return this.base.map((b, c) => a(this.Tg(b), c));
          }
          flatMap(a) {
            return this.base.flatMap((b, c) => a(this.Tg(b), c));
          }
          filter(a) {
            return this.base.filter((b, c) => a(this.Tg(b), c)).map(this.Tg);
          }
          forEach(a) {
            this.base.forEach((b, c) => a(this.Tg(b), c));
          }
          reduce(a, b) {
            return this.base.reduce((c, d) => a(c, this.Tg(d)), b);
          }
          some(a) {
            return this.base.some((b) => a(this.Tg(b)));
          }
          every(a) {
            return this.base.every((b) => a(this.Tg(b)));
          }
          constructor(a, b, c) {
            this.base = a;
            this.dK = b;
            this.Tg = c;
            nkc.G(this);
          }
        };
        var I2 = class {
            EF(a) {
              return new opc(this, a);
            }
            WT(a) {
              return new ppc(this, a);
            }
            iJ(a) {
              return new qpc(this, a);
            }
            toString() {
              return this.s ?? (this.s = this.eba());
            }
          },
          Ckc = class extends I2 {
            EF(a) {
              return new rpc(a);
            }
            WT() {
              throw Error();
            }
            iJ() {
              throw Error();
            }
            eba() {
              return "(global)";
            }
          },
          rpc = class extends I2 {
            eba() {
              return this.name;
            }
            constructor(a) {
              super();
              this.name = a;
            }
          },
          opc = class extends I2 {
            eba() {
              return `${this.parent}.${this.name}`;
            }
            constructor(a, b) {
              super();
              this.parent = a;
              this.name = b;
            }
          },
          ppc = class extends I2 {
            eba() {
              return `${this.parent}["${this.key}"]`;
            }
            constructor(a, b) {
              super();
              this.parent = a;
              this.key = b;
            }
          },
          qpc = class extends I2 {
            eba() {
              return `${this.parent}[${this.index}]`;
            }
            constructor(a, b) {
              super();
              this.parent = a;
              this.index = b;
            }
          },
          Bkc = class {
            error(a, b) {
              return Error(
                `widget '${this.CVb}': schema error on key '${a}': ${b}`
              );
            }
            constructor(a) {
              this.CVb = a;
            }
          },
          Fkc = {
            string: "string",
            boolean: "boolean",
            double: "number",
            int32: "number",
            list: "object",
            dict: "object",
            ref: "object",
            fill: "object",
            stroke: "object",
            text2: "object",
          },
          vkc = new Set(["string", "boolean", "int32"]),
          Gkc = {
            font: "font",
            media: "media",
            video: "video",
            audio: "audio",
            embed: "embed",
            scene: "scene",
            blueprint: "blueprint",
          };
        var spc = class {
          constructor(a) {
            this.mMa = a;
            this.SXa = new Map();
          }
        };
        var tpc = class {
          static G(a) {
            K(a, { wda: n2.shallow });
          }
          constructor(a) {
            this.LXa = a;
            this.wda = (tpc.G(this), new Map());
          }
        };
        var Qkc = j2(function ({
          ID: a,
          className: b,
          url: c,
          embed: d,
          Z3: e,
          vLa: f,
          XPa: g,
          xec: h = Okc,
        }) {
          const k = K1(() => `${a}-${c}-${__c.ro()}`, [c, a]),
            {
              id: l,
              src: m,
              sandbox: n,
              allow: p,
              allowFullscreen: q,
            } = h(z(d.html));
          c2(() => {
            f(k);
            return () => {
              g(k);
            };
          }, [f, g, k]);
          return L1("div", {
            className: b,
            children: L1("div", {
              ref: (r) => {
                r && e?.(r);
              },
              className: "wI2uWQ",
              children: L1("iframe", {
                id: l,
                className: "x3xE7g",
                "data-process-id": k,
                src: m,
                title: d.title || J("gs+cqw"),
                sandbox: n,
                allow: p,
                allowFullScreen: q,
              }),
            }),
          });
        });
        var Ukc = { zQa: "null", Eda: "*" };
        var upc = () => [...document.getElementsByTagName("iframe")],
          Plc = class {
            dispose() {
              this.disposed ||
                ((this.disposed = !0),
                this.P2a.removeEventListener("message", this.B2),
                vpc.delete(this.ID),
                this.E7.clear());
            }
            constructor(a, b, c = Tkc) {
              var d = window;
              this.options = a;
              this.K = b;
              this.P2a = d;
              this.yQa = c;
              this.nzb = upc;
              this.disposed = !1;
              this.B2 = async (e) => {
                const f = O1()();
                try {
                  const q = e.source,
                    r = e.data;
                  if (q) {
                    var g = r?.clientId,
                      h = r?.sandboxCommsSource ?? r?.source;
                    if (!h?.startsWith("react-")) {
                      var k = this.nzb().find((t) => t.contentWindow === q);
                      if (k) {
                        var l = k.getAttribute("data-process-id");
                        if (l && l.startsWith(this.ID)) {
                          var m = z(k.contentWindow),
                            n = this.yQa(e, k);
                          if (n.valid) {
                            var p = Vkc(r, g);
                            if (p.ok) {
                              e = { type: "connection_request_not_matched" };
                              for (const t of this.E7)
                                if (
                                  ((e = f.r(
                                    await f.s(
                                      t({
                                        Qrb: { BLb: l, clientId: g },
                                        iframe: k,
                                      })
                                    )
                                  )),
                                  e.type !== "connection_request_not_matched")
                                )
                                  break;
                              switch (e.type) {
                                case "connection_request_matched":
                                  m.postMessage(
                                    {
                                      source: "parent",
                                      sandboxCommsSource: "parent",
                                      clientId: g,
                                    },
                                    n.Eda,
                                    [e.port]
                                  );
                                  break;
                                case "connection_request_not_matched":
                                  this.K.rB(
                                    "received an init message which no listener accepted",
                                    {
                                      extra: new Map([
                                        ["processId", l],
                                        ["data.source", h],
                                        ["data.clientId", g],
                                      ]),
                                    }
                                  );
                                  this.options.NZb && k.remove();
                                  break;
                                case "already_connected":
                                  this.K.rB(
                                    "received an init message for a processId & clientId that is already connected",
                                    {
                                      extra: new Map([
                                        ["processId", l],
                                        ["data.source", h],
                                        ["data.clientId", g],
                                      ]),
                                    }
                                  );
                                  break;
                                default:
                                  throw new A(e);
                              }
                            } else
                              this.K.rB(p.error, {
                                extra: new Map([
                                  ["data.source", h],
                                  ["data.clientId", g],
                                ]),
                              });
                          } else
                            n.error &&
                              this.K.info(n.error.message, {
                                extra: n.error.extra,
                              });
                        }
                      }
                    }
                  }
                } finally {
                  f.s();
                }
              };
              this.ID = this.options.ID ?? `iframe_host_${wpc++}`;
              this.E7 = new Set();
              y(
                !vpc.has(this.ID),
                `A IFrameHostConnector has already been created with the prefix ${this.options.ID}`
              );
              vpc.add(this.ID);
              this.P2a.addEventListener("message", this.B2);
            }
          },
          wpc = 0,
          vpc = new Set();
        var P1 = class extends Error {
          constructor(a) {
            a.code = a.code;
            const b = a.message.endsWith(".") ? "" : ".";
            super(`[${a.code}]:  ${a.message}${b}`.trim());
            this.code = a.code;
            this.name = "CanvaError";
            this.ULb = a.message;
            Object.setPrototypeOf(this, P1.prototype);
          }
        };
        var xpc = class {
          constructor(a, b, c) {
            this.handler = a;
            this.port = b;
            this.K = c;
            this.send = (d) => {
              try {
                return this.port.postMessage(d), (0, __c.xa)();
              } catch (e) {
                return this.K.Yb(e), Aa(e);
              }
            };
            this.OIb = (d) => {
              this.K.Yb(d);
            };
            this.B2 = ({ data: d }) => {
              if (d)
                try {
                  this.handler.ZLb(d);
                } catch (e) {
                  this.K.Yb(e);
                }
              else
                this.K.error(
                  new P1({
                    code: "internal_error",
                    message: "missing data in 'MessageEvent'",
                  })
                );
            };
            this.port.onmessage = this.B2;
            this.port.onmessageerror = this.OIb;
          }
        };
        var Wkc = class extends Error {
            constructor() {
              super("[internal_error] Comms promise timed out.");
            }
          },
          ypc = class {
            reset(a) {
              a && (this.timeoutMs = a);
              this.setTimeout();
            }
            resolve(a) {
              clearTimeout(this.Ae);
              this.aNb(a);
            }
            reject(a) {
              clearTimeout(this.Ae);
              this.Hbb(a);
            }
            promise() {
              return this.p;
            }
            setTimeout() {
              clearTimeout(this.Ae);
              this.Ae = setTimeout(
                N1.wrap(() => {
                  Xkc(this);
                }),
                Math.max(this.timeoutMs - 500, 500)
              );
            }
            constructor() {
              this.timeoutMs = 5e3;
              this.p = new Promise((a, b) => {
                this.aNb = a;
                this.Hbb = b;
              });
              this.setTimeout();
            }
          };
        var zpc = class {
          request(a, b) {
            const c = this.eab,
              d = new ypc(),
              e = this.OMb(),
              f = (async function () {
                const g = O1()();
                try {
                  c.set(e, { path: a, QMb: d });
                  try {
                    const h = g.r(await g.s(d.promise()));
                    return (0, __c.xa)(h);
                  } catch (h) {
                    return (
                      g.r(),
                      h instanceof Wkc
                        ? Aa(
                            new P1({
                              code: "internal_error",
                              message: `Comms promise timed out (${a}).`,
                            })
                          )
                        : Aa(h)
                    );
                  } finally {
                    c.delete(e);
                  }
                } finally {
                  g.s();
                }
              })();
            b = this.send(e, a, b);
            b.ok ||
              (this.K.Yb(b.error, {
                Ne: "unable to send request",
                tags: new Map([
                  ["type", "request"],
                  ["path", a],
                ]),
              }),
              d.reject(b.error));
            return f;
          }
          constructor(a, b) {
            this.send = a;
            this.K = b;
            this.OMb = __c.ro;
            this.eab = new Map();
          }
        };
        var Apc = class {
          handle(a, b) {
            if (this.x3.has(a))
              throw new P1({
                code: "internal_error",
                message: `Handler for '${a}' is already defined.`,
              });
            this.x3.set(a, b);
          }
          constructor(a, b) {
            var c = console;
            this.vba = a;
            this.K = b;
            this.MMb = !0;
            this.kub = c;
            this.x3 = new Map();
            this.Pwb = new Set();
          }
        };
        var Olc = class {
            constructor(a, b) {
              this.request = (c, d) => this.client.request(c, d);
              this.handle = (c, d) => this.x3.handle(c, d);
              a = new Bpc(
                (c) => {
                  switch (c.type) {
                    case "ack":
                    case "error":
                    case "response":
                      var d = this.client;
                      const e = c.requestId,
                        f = c.type,
                        { path: g, QMb: h } = d.eab.get(e) || {};
                      if (h)
                        switch (f) {
                          case "response":
                            h.resolve(c.payload);
                            break;
                          case "ack":
                            h.reset(2e4);
                            break;
                          case "error":
                            d.K.p6({
                              level: "info",
                              category: "sandbox_comms",
                              message: "Error response received",
                              data: { path: g ?? "unknown" },
                            });
                            h.reject(
                              new P1({ code: c.code, message: c.message })
                            );
                            break;
                          default:
                            throw new A(c);
                        }
                      else
                        f !== "ack" &&
                          d.K.error(
                            "request has already been handled and resolved or was not sent from this client",
                            {
                              tags: new Map([
                                ["type", f],
                                ["requestId", `${e}`],
                              ]),
                            }
                          );
                      break;
                    case "request":
                      Zkc(this.x3, c);
                      break;
                    default:
                      throw new A(c);
                  }
                },
                a,
                b.vd("bus")
              );
              this.client = new zpc(a.fH, b.vd("client"));
              this.x3 = new Apc(a, b.vd("requestHandler"));
            }
          },
          Bpc = class {
            constructor(a, b, c) {
              this.ima = a;
              this.fH = (d, e, f) =>
                this.b7.send({
                  type: "request",
                  requestId: d,
                  path: e,
                  payload: f,
                });
              this.WIb = (d) => {
                switch (d.type) {
                  case "ack":
                    this.ima({ type: "ack", requestId: d.requestId });
                    break;
                  case "error":
                    this.ima({
                      type: "error",
                      requestId: d.requestId,
                      code: d.code,
                      message: d.message,
                    });
                    break;
                  case "response":
                    this.ima({
                      type: "response",
                      requestId: d.requestId,
                      payload: d.payload,
                    });
                    break;
                  case "request":
                    this.ima({
                      type: "request",
                      requestId: d.requestId,
                      path: d.path,
                      payload: d.payload,
                    });
                    break;
                  default:
                    throw new A(d);
                }
              };
              this.b7 = new xpc({ ZLb: this.WIb }, b, c);
            }
          };
        var $kc = H(() => ({}));
        var Cpc = H(() => ({ m8: V(1), Kd: V(2) }));
        var alc = H(
          () => ({
            fk: X("documentId", 1),
            Bj: X("elementId", 2),
            Tjb: G("websiteContext", 3, Cpc),
            GGa: __c.FJ("isPreview", 4),
          }),
          { Pg: 0 }
        );
        var blc = H(() => ({}));
        var clc = H(() => ({}));
        var b2 = H(
          () => ({
            textContent: X("textContent", 1),
            backgroundColor: X("backgroundColor", 2),
            color: X("color", 3),
          }),
          { Pg: 0 }
        );
        var lmc = H(() => ({ config: (0, __c.JJ)("config", 1, b2) }), {
          Pg: 0,
        });
        var Dpc = H(() => ({}));
        var Epc = __c.bb(() => [1, 2]);
        var elc = H(() => ({ mode: __c.Pa("mode", 1, Epc) }), { Pg: 0 });
        var glc = H(() => ({}));
        var ilc = H(() => ({ Lka: V("entityId", 1) }), { Pg: 0 });
        var jlc = H(() => ({ success: __c.EJ("success", 1) }), { Pg: 0 });
        var Fpc = __c.bb(() => [1, 2]);
        var llc = H(() => ({ status: __c.Pa("status", 1, Fpc) }), { Pg: 0 });
        var mlc = H(() => ({}), { Pg: 0 });
        var Gpc = H(
          () => ({
            top: wJ("top", 1),
            left: wJ("left", 2),
            width: wJ("width", 3),
            height: wJ("height", 4),
          }),
          { Pg: 0 }
        );
        var Hpc = H(
          () => ({
            Lka: V("entityId", 1),
            d_b: __c.Na("boundingRect", 2, Gpc),
          }),
          { Pg: 0 }
        );
        var nlc = H(() => ({ selection: G("selection", 1, Hpc) }), { Pg: 0 });
        var olc = H(() => ({}));
        var plc = H(() => ({ rect: G("rect", 1, Gpc) }), { Pg: 0 });
        var qlc = H(() => ({}));
        var rlc = H(
          () => ({ Lka: V("entityId", 1), textContent: V("textContent", 2) }),
          { Pg: 0 }
        );
        var slc = H(() => ({}));
        var Nlc = class {
          async Lda(a) {
            const b = O1()();
            try {
              const c = b.r(
                  await b.s(
                    this.HS.request("SET_EDITING_CONFIG", lmc.serialize(a))
                  )
                ),
                d = flc(c, "SET_EDITING_CONFIG");
              return Dpc.ua(d);
            } finally {
              b.s();
            }
          }
          constructor(a) {
            this.HS = a;
          }
        };
        var Z1 = H(
          () => ({
            type: __c.E("type", "FONT_EDITABLE", 3, "FONT_EDITABLE"),
            id: V("id", 1),
            url: V("url", 4),
          }),
          { Pg: 0 }
        );
        var ulc = H(
          () => ({ config: X("config", 1), ST: G("fontEditable", 2, Z1) }),
          { Pg: 0 }
        );
        var J2 = H(
          () => ({
            type: __c.E("type", "RECOLORABLE", 1, "RECOLORABLE"),
            id: V("id", 1),
            value: V("value", 2),
          }),
          { Pg: 0 }
        );
        var Ipc = H(
          () => ({
            borderRadius: wJ("borderRadius", 1),
            borderWidth: wJ("borderWidth", 2),
          }),
          { Pg: 0 }
        );
        var Jpc = H(
          () => ({
            type: __c.E("type", "BORDERABLE", 2, "BORDERABLE"),
            id: V("id", 1),
            value: __c.Na("value", 2, Ipc),
          }),
          { Pg: 0 }
        );
        var Kpc = H(() => ({ id: V("id", 1), value: V("value", 2) }), {
          Pg: 0,
        });
        var K2 = H(
          () => ({
            type: __c.E("type", "FONT_SIZEABLE", 5, "FONT_SIZEABLE"),
            size: wJ("size", 21),
          }),
          { Pg: 0 }
        );
        var wlc = H(
          () => ({
            config: V("config", 1),
            i3: Oa("recolorables", 4, J2),
            Npb: Oa("borderables", 5, Jpc),
            ivb: Oa("editPanelValues", 6, Kpc),
            eJ: G("fontSizeable", 7, K2),
            ST: G("fontEditable", 8, Z1),
          }),
          { Pg: 0 }
        );
        var ylc = __c.ab(
          () => ({ type: [1, J2, 2, Jpc, 3, Z1, 5, K2] }),
          () => ({}),
          { Pg: 0 }
        );
        var zlc = H(() => ({ config: V("config", 1) }), { Pg: 0 });
        var Blc = H(() => ({ id: V(1), value: V(2) }));
        var Clc = H(() => ({ config: V(1) }));
        var Elc = H(() => ({ config: V("config", 1) }), { Pg: 0 });
        var Flc = H(
          () => ({ config: X("config", 1), ST: G("fontEditable", 2, Z1) }),
          { Pg: 0 }
        );
        var Glc = H(
          () => ({
            config: V("config", 1),
            i3: Oa("recolorables", 4, J2),
            Npb: Oa("borderables", 5, Jpc),
            ST: G("fontEditable", 6, Z1),
            ivb: Oa("editPanelValues", 7, Kpc),
            eJ: G("fontSizeable", 8, K2),
          }),
          { Pg: 0 }
        );
        var Hlc = H(() => ({}));
        var Lpc = H(
          () => ({
            scrollWidth: wJ("scrollWidth", 1),
            scrollHeight: wJ("scrollHeight", 2),
            offsetWidth: wJ("offsetWidth", 3),
            offsetHeight: wJ("offsetHeight", 4),
          }),
          { Pg: 0 }
        );
        var Ilc = H(() => ({ body: __c.Na("body", 1, Lpc) }), { Pg: 0 });
        var Mlc = class {
          constructor(a) {
            this.HS = a;
          }
        };
        var Mpc = H(
          () => ({
            scrollWidth: wJ("scrollWidth", 1),
            scrollHeight: wJ("scrollHeight", 2),
            offsetWidth: wJ("offsetWidth", 3),
            offsetHeight: wJ("offsetHeight", 4),
          }),
          { Pg: 0 }
        );
        var Klc = H(() => ({ body: __c.Na("body", 1, Mpc) }), { Pg: 0 });
        var Qlc = class {
          constructor(a, b) {
            this.I$ = a;
            this.K = b;
            this.PZ = new Map();
          }
        };
        var Npc;
        Npc = Symbol.iterator;
        var tnc = class {
          static G(a) {
            K(a, { Kn: e1, ws: e1 });
          }
          get Kn() {
            return this.Mob().map((a) => {
              let b = this.W2a.get(a);
              b == null && ((b = `${this.fBb++}`), this.W2a.set(a, b));
              return { id: b, ref: a };
            });
          }
          get ws() {
            const a = new Map();
            this.Kn.forEach((b, c) => b && a.set(b.ref, c));
            return a;
          }
          Il(a) {
            return z(this.ws.get(a), "ref not found");
          }
          get empty() {
            return !this.Kn.length;
          }
          count() {
            return this.Kn.length;
          }
          toArray() {
            return this.Kn.map((a) => a.ref);
          }
          Xh() {
            return new Map(this.map((a, b) => [b, a]));
          }
          get PT() {
            return this.Kn[0]?.ref;
          }
          get aV() {
            return this.Kn[this.Kn.length - 1]?.ref;
          }
          first(a) {
            return a ? this.Kn.find((b) => a(b.ref))?.ref : this.PT;
          }
          last(a) {
            if (!a) return this.aV;
            const b = this.Kn;
            for (let c = b.length - 1; c >= 0; c--) {
              const d = b[c];
              if (a(d.ref)) return d.ref;
            }
          }
          next(a, b) {
            const c = this.Kn;
            for (a = this.Il(a) + 1; a < c.length; a++) {
              const d = c[a];
              if (!b || b(d.ref)) return d.ref;
            }
          }
          previous(a, b) {
            const c = this.Kn;
            for (a = this.Il(a) - 1; a >= 0; a--) {
              const d = c[a];
              if (!b || b(d.ref)) return d.ref;
            }
          }
          pe(a, b) {
            a = this.ws.get(a);
            b = this.ws.get(b);
            u(a != null);
            u(b != null);
            return a < b ? -1 : a > b ? 1 : 0;
          }
          Jp(a) {
            return this.Kn[this.Il(a)].id;
          }
          has(a) {
            return this.ws.has(a);
          }
          Pq(a) {
            return new __c.GM(this, a);
          }
          map(a) {
            return this.Kn.map(({ ref: b, id: c }) => a(b, c));
          }
          flatMap(a) {
            return this.Kn.flatMap(({ ref: b, id: c }) => a(b, c));
          }
          filter(a) {
            return this.Kn.filter((b) => a(b.ref, b.id)).map((b) => b.ref);
          }
          forEach(a) {
            this.Kn.forEach((b, c) => a(b.ref, b.id, c));
          }
          reduce(a, b) {
            return this.Kn.reduce((c, d) => a(c, d.ref, d.id), b);
          }
          some(a) {
            return this.Kn.some((b) => a(b.ref, b.id));
          }
          every(a) {
            return this.Kn.every((b) => a(b.ref, b.id));
          }
          [Npc]() {
            return this.toArray()[Symbol.iterator]();
          }
          constructor(a) {
            this.Mob = a;
            this.fBb = (tnc.G(this), 0);
            this.W2a = new WeakMap();
          }
        };
        var Mmc = __c.S1()(() => ({
            i0b({ GM: a, Jpb: b, version: c }, d, e) {
              e = e && {
                fonts: T1("font", e.fonts),
                media: T1("media", e.media),
                md: T1("video", e.md),
                embeds: T1("embed", e.embeds),
              };
              return {
                data: {
                  C: {
                    GM: a,
                    Dt: {
                      domain: "resource",
                      resource: {
                        ref: { type: "blueprint", id: b, version: c },
                        resources: e,
                      },
                    },
                    type: "instance",
                    Ub: void 0,
                  },
                  document: {},
                },
                S: d,
              };
            },
          })),
          Opc = ({ resource: a, PE: b }) => {
            const c = aoc(() => {
              __c.uta(b, a.ref.ref);
            });
            return {
              Na: new tnc(() => {
                const d = Oic(b, a.ref.ref);
                return d
                  ? (y(d.type === "group", "Expected group element"),
                    d.Na.filter(__c.qb).map((e) =>
                      __c.ME.create({ ...e, locked: !0, kh: !0 })
                    ))
                  : [];
              }),
              Yn: c,
            };
          },
          Ppc = __c.nw()(({ mi: { PE: a } }) => ({
            metadata: { type: "blueprint", name: J("iAtEVw") },
            C: {
              type: 0,
              sx: ({ C: b }) => Opc({ resource: b.Dt.resource, PE: a }),
            },
            exports: {},
          }));
        var Slc = Object.freeze({
          document: Object.freeze({}),
          C: Object.freeze({}),
        });
        var qmc = __c.U1({
          C: G1({
            GM: G2.ita(1),
            Dt: G2.OK(2, {
              domain: G2.hj(1, "resource"),
              resource: G2.wVa(2, {
                ref: G2.jk(2, "BlueprintRef"),
                resources: G2.FJb(3, {
                  fonts: G2.listRef(1, G2.caa("FontRef")),
                  media: G2.listRef(2, G2.caa("MediaRef")),
                  md: G2.listRef(3, G2.caa("VideoRef")),
                  embeds: G2.listRef(5, G2.caa("EmbedRef")),
                }),
              }),
            }),
          }),
        });
        var Vmc = { dh: Mmc, Io: Ppc, eh: qmc };
        var Qpc = class {
          constructor() {
            this.g_ = { Hq: !1, gB: !1, XB: !1, nC: !1 };
          }
        };
        var Rpc = class {
          create(a) {
            switch (a.type) {
              case "rect":
                return Ylc(this, a);
              case "shape":
                return Zlc(this, a);
              case "text":
                return amc(this, a);
              case "grid":
                return cmc(this, a);
              case "line":
                return fmc(this, a);
              default:
                const b = __c.TS.snapshot(a);
                return __c.TS.create({
                  ...b,
                  locked: !0,
                  kh: !0,
                  Yg: Wlc(this.O5a, a),
                });
            }
          }
          createPath(a) {
            return this.e.classes.bM.create(
              { d: a.d },
              {
                P: { fill: Xlc(this, a.fill), stroke: a.stroke },
                attributes: { V: () => a.V },
              }
            );
          }
          constructor(a, b) {
            this.e = a;
            this.Ub = b;
            this.O5a = new Qpc();
          }
        };
        var Spc = class {
          constructor(a) {
            this.Ub = a;
          }
        };
        var Tpc = (a) => {
            const b = new Map();
            if (!a) return b;
            a.forEach((c, d) => {
              b.set(d, { type: "richtext2", value: { version: 1, text: c } });
            });
            return b;
          },
          Nmc = __c.S1()(() => ({
            n0b({ GM: a, Jpb: b, ...c }, d) {
              return {
                data: {
                  C: {
                    GM: a,
                    Dt: {
                      domain: "document",
                      id: b,
                      version: 1,
                      Jb:
                        c.type === "source"
                          ? { type: c.type }
                          : { type: c.type, Ub: Tpc(c.Ub?.L0b) },
                    },
                  },
                  document: {},
                },
                S: d,
              };
            },
          })),
          Upc = ({ data: a, bx: b, expr: c }) => {
            b = b.Qxb(a.GM);
            if (!b) throw Error(`Blueprint set ${a.GM} not found`);
            const d = b.Li.get(a.Dt.id);
            if (!d)
              throw Error(
                `Blueprint ${a.Dt.id} not found in blueprint set ${a.GM}`
              );
            if (a.Dt.Jb.type === "source") return { Na: d.Hf.ref.Na };
            const e = new Rpc(c, new Spc(a.Dt.Jb.Ub));
            return { Na: c.list(() => d.eLa.ref.Na.map((f) => e.create(f))) };
          },
          Vpc = __c.nw()(({ yI: { expr: a }, mi: { bx: b } }) => ({
            metadata: { type: "blueprint", name: J("iAtEVw") },
            C: { type: 0, sx: ({ C: c }) => Upc({ data: c, bx: b, expr: a }) },
            exports: {},
          }));
        var Wpc = G2.Uh({ version: G2.hj(1, 1), text: G2.jk(4, "Richtext2") }),
          Xpc = G2.Uh({
            type: G2.hj(1, "richtext2"),
            value: G2.zib(2, { version: void 0 }, Wpc),
          }),
          Ypc = G2.R4(
            { type: void 0 },
            G2.Uh({ type: G2.hj(1, "boolean"), value: G2.gca(2) }),
            G2.Uh({
              type: G2.hj(1, "non-negative-double"),
              value: G2.mk(2, { min: 0 }),
            }),
            G2.Uh({ type: G2.hj(1, "double"), value: G2.mk(2) }),
            G2.Uh({ type: G2.hj(1, "string"), value: G2.wy(2) }),
            Xpc,
            G2.Uh({ type: G2.hj(1, "image_fill"), value: G2.jk(2, "Fill") }),
            G2.Uh({ type: G2.hj(1, "video_fill"), value: G2.jk(2, "Fill") })
          );
        var Zpc = G2.Uh({ type: G2.hj(1, "source") }),
          $pc = G2.Uh({ type: G2.hj(1, "instance"), Ub: G2.uZa(2, Ypc) }),
          rmc = __c.U1({
            C: G1({
              GM: G2.ita(1),
              Dt: G2.OK(2, {
                domain: G2.hj(1, "document"),
                id: G2.ita(2),
                version: G2.bG(3),
                Jb: G2.zib(4, { type: void 0 }, Zpc, $pc),
              }),
            }),
          });
        var Wmc = { dh: Nmc, Io: Vpc, eh: rmc };
        var aqc = class {
            static G(a) {
              K(a, { Bj: n2.ref });
            }
            constructor(a) {
              this.Bj = (aqc.G(this), void 0);
              this.Bj = a;
            }
          },
          Kmc = __c.S1()(() => ({
            m0b(a, b) {
              return {
                data: {
                  C: {
                    Iza: { type: "embed", id: a, version: 0 },
                    CWa: b,
                    config: void 0,
                    pla: void 0,
                  },
                  document: {},
                },
                S: { width: 1366, height: 768 },
              };
            },
          }));
        var bqc = class {};
        var cqc = class {
          static G(a) {
            K(a, { CU: n2.ref, jNa: o2 });
          }
          subscribe(a) {
            this.kk.add(a);
            return () => {
              this.kk.delete(a);
            };
          }
          async ZEa(a, b, c, d, e, f) {
            const g = O1()();
            try {
              const h = a.pla.ref?.first(),
                k = this.Ca,
                l = a.config != null && a.config !== "" ? a.config : b.config;
              this.config.$t?.Eua({ config: l }, a, c, d, e, f);
              let m;
              try {
                m = k != null && h != null ? g.r(await g.s($1(k, h))) : void 0;
              } catch (n) {
                g.r(), this.K.Yb(n);
              }
              return new Flc({
                config: a.config != null && a.config !== "" ? a.config : void 0,
                ST: m,
              });
            } finally {
              g.s();
            }
          }
          constructor(a, b, c, d) {
            this.config = a;
            this.Ca = b;
            this.K = c;
            this.nq = d;
            this.kk = (cqc.G(this), new Set());
            this.CU = !1;
            this.notifyListeners = (e) => {
              this.kk.forEach((f) => f(e));
            };
            this.d4 = (e, f) => {
              this.Jo?.();
              this.Jo = void 0;
              const g = (r) => Alc(f, new J2(r)),
                h = this.Ca,
                k = h ? (r) => imc(h, f, r) : void 0,
                l = (r) => Dlc(f, new Blc(r)),
                m = (r) => Alc(f, new K2({ size: r })),
                n = {
                  ZEa: async (r) => this.ZEa(e, r, g, k, m, l),
                  uAb: (r) => {
                    this.config.$t?.Eua(
                      { ...r, eJ: r.eJ?.size },
                      e,
                      g,
                      k,
                      m,
                      l
                    );
                    return new Hlc();
                  },
                  bFa: this.gAb,
                },
                p = a2(
                  () => e.config,
                  async (r) => {
                    const t = O1()();
                    try {
                      const w = t.r(
                        await t.s(xlc(f, { config: r, ST: void 0 }))
                      );
                      w.config &&
                        w.config !== r &&
                        this.config.$t?.Eua(
                          { ...w, eJ: w.eJ?.size },
                          e,
                          g,
                          k,
                          m,
                          l
                        );
                    } finally {
                      t.s();
                    }
                  }
                ),
                q = a2(
                  () => e.pla.ref?.first(),
                  async (r) => {
                    const t = O1()();
                    try {
                      const w = e.config,
                        v = this.Ca,
                        x = t.r(
                          await t.s(
                            xlc(f, {
                              config: w,
                              ST:
                                v != null && r != null
                                  ? t.r(await t.s($1(v, r)))
                                  : void 0,
                            })
                          )
                        );
                      x.config &&
                        x.config !== w &&
                        this.config.$t?.Eua(
                          { ...x, eJ: x.eJ?.size },
                          e,
                          g,
                          k,
                          m,
                          l
                        );
                    } finally {
                      t.s();
                    }
                  }
                );
              this.Jo = () => {
                p();
                q();
              };
              jmc(this, e, f, g, k, m, l);
              return { rvb: n };
            };
            this.fL = (e) => {
              const f = this.nq && new Cpc({ m8: this.nq.id, Kd: this.nq.Kd });
              return {
                oYa: {
                  j2a: () =>
                    new alc({ fk: e.page?.container?.id, Bj: e.Bj, Tjb: f }),
                  o2a: () => new clc(),
                },
              };
            };
            this.jNa = () => {
              this.CU = !0;
            };
            this.yG = () => {
              this.Jo?.();
            };
            this.gAb = (e) => {
              this.notifyListeners({
                height: e.body.scrollHeight,
                width: e.body.scrollWidth,
              });
            };
          }
        };
        var Dmc = __c.U1({
          C: G1({
            Iza: G2.jk(1, "EmbedRef"),
            CWa: G2.ita(35),
            config: G2.wy(29),
            pla: G2.zJb(6, G2.caa("FontRef")),
          }),
        });
        var dqc = __c.nw()(({ mi: a, yI: b }) => {
            const c = a.$L,
              d = a.Ca,
              e = a.nq,
              f = b.K,
              g = new bqc();
            return {
              metadata: {
                type: "codelet",
                name: J("4kcGvw"),
                eX: (h) => h.CWa,
              },
              X7: () => new aqc(void 0),
              C: __c.mw(
                J1(
                  ({
                    data: { C: h, local: k },
                    jg: { Hva: l, bmb: m },
                    Ia: n,
                    eQ: p,
                  }) => {
                    boc(() => {
                      k.Bj = n.Bj;
                    });
                    const [q] = l2(() => new cqc(g, d, f, e));
                    c2(() => {
                      p?.(q);
                    }, [q, p]);
                    const r = q2((w) => q.d4(h, w), [h, q]),
                      t = q2(() => q.fL(n), [q, n]);
                    return eoc("div", {
                      className: "guWTXA",
                      children: [
                        L1(l, {
                          url: h.Iza.id,
                          children: ({ dk: w }) =>
                            L1(c, {
                              url: h.Iza.id,
                              dk: w,
                              fL: t,
                              d4: r,
                              yG: q.yG,
                              $cc: q.jNa,
                            }),
                        }),
                        n.ge > 10 &&
                          h.config != null &&
                          !q.CU &&
                          L1("div", {
                            className: "djA3nQ",
                            children: L1(m, {}),
                          }),
                      ],
                    });
                  }
                )
              ),
              exports: { config: g },
            };
          }),
          hnc = { dh: Kmc, Io: dqc, eh: Dmc };
        var eqc = class {},
          fqc = class extends eqc {
            map(a, b) {
              b = { ...b, textContent: a.textContent };
              var c = a.backgroundColor;
              b = { ...b, backgroundColor: c && kmc(c) };
              a = a.color;
              return (b = { ...b, color: a && kmc(a) });
            }
          };
        var gqc = class extends fqc {};
        var Emc = __c.U1({
            C: G1({
              XE: G2.hca(
                1,
                G1({
                  DWa: G2.jk(1, "EmbedRef"),
                  config: G2.uZa(
                    2,
                    G2.Uh({
                      textContent: G2.wy(1),
                      backgroundColor: G2.wy(2, /^#[0-9a-f]{6}$/),
                      color: G2.wy(3, /^#[0-9a-f]{6}$/),
                    })
                  ),
                  aPa: G2.wy(3),
                })
              ),
            }),
          }),
          Lmc = __c.S1()(() => ({
            l0b(a) {
              var b;
              if ((b = a)) {
                b = { type: "embed", id: a.G_b, version: 0 };
                var c = a.config;
                const d = new Map(),
                  e = new gqc();
                for (const [f, g] of c.entries())
                  d.set(
                    f,
                    e.map(g, {
                      textContent: void 0,
                      backgroundColor: void 0,
                      color: void 0,
                    })
                  );
                b = { DWa: b, config: d, aPa: a.aPa };
              }
              return {
                data: { C: { XE: b }, document: {} },
                S: { width: 1366, height: 768 },
              };
            },
          })),
          hqc = class {
            static G(a) {
              K(a, { $t: n2.ref, WRa: n2.ref });
            }
            constructor() {
              this.$t = (hqc.G(this), void 0);
            }
          };
        var iqc = class {
          subscribe(a) {
            this.kk.add(a);
            return () => {
              this.kk.delete(a);
            };
          }
          dispose() {
            this.Ni.forEach((a) => a());
            this.Ni = [];
          }
          constructor(a, b) {
            this.config = a;
            this.nq = b;
            this.kk = new Set();
            this.Ni = [];
            this.c4 = (c, d, e) => {
              this.dispose();
              this.Ni.push(mmc(c, e));
              this.config.$t && this.Ni.push(nmc(this.config.$t, e));
              return {
                jvb: {
                  mAb: (f) => {
                    this.config.$t?.gdc(f);
                    return new mlc();
                  },
                  jma: (f) => {
                    if (d == null) return new olc();
                    this.config.$t?.ldc(d, f);
                    return new olc();
                  },
                  kAb: (f) => {
                    if (d == null) return new qlc();
                    this.config.$t?.ddc(d, f.rect);
                    return new qlc();
                  },
                  vAb: (f) => {
                    this.config.$t?.sdc(c, f.Lka, f.textContent);
                    return new slc();
                  },
                },
              };
            };
            this.e4 = () => ({
              ZMb: {
                bFa: (c) => {
                  const d = {
                    height: c.body.scrollHeight,
                    width: c.body.scrollWidth,
                  };
                  this.kk.forEach((e) => e(d));
                },
              },
            });
            this.fL = (c) => {
              const d = this.nq && new Cpc({ m8: this.nq.id, Kd: this.nq.Kd });
              return {
                oYa: {
                  j2a: () =>
                    new alc({ fk: c.page?.container?.id, Bj: c.Bj, Tjb: d }),
                  o2a: () => new clc(),
                },
              };
            };
            this.yG = () => {
              this.dispose();
            };
            this.oPb = (c) =>
              c.page.type === "controlled" ? !1 : this.config.$t?.NVa ?? !1;
          }
        };
        var jqc = J1(({ C: a, Ia: b, Ma: c, dk: d, $L: e }) => {
          const f = q2((k) => c.c4(a, b.Bj, k), [b.Bj, a, c]),
            g = q2(() => c.e4(), [c]),
            h = q2(() => c.fL(b), [c, b]);
          return L1(e, { url: a.DWa.id, dk: d, fL: h, c4: f, e4: g, yG: c.yG });
        });
        var kqc = __c.nw()(({ mi: a }) => {
            const b = a.$L,
              c = a.nq,
              d = new hqc();
            return {
              metadata: { type: "codelet2", name: J("nuoegQ") },
              C: __c.mw(
                J1(({ data: { C: e }, Ia: f, eQ: g }) => {
                  const [h] = l2(() => new iqc(d, c));
                  c2(() => {
                    g?.(h);
                  }, [h, g]);
                  const k = h.oPb(f);
                  pmc(k);
                  return e.XE.ref != null
                    ? L1(jqc, { Ia: f, C: e.XE.ref, Ma: h, dk: k, $L: b })
                    : d.WRa != null
                    ? L1(d.WRa, {})
                    : null;
                })
              ),
              exports: { configuration: d },
            };
          }),
          inc = { dh: Lmc, Io: kqc, eh: Emc };
        var Pmc = class {
            dn(a) {
              this.loading ||
                (this.loading = (a ?? Promise.resolve()).then(
                  N1.wrap(() => this.load())
                ));
              return this.loading;
            }
            constructor(a, b) {
              this.id = a;
              this.gn = b;
            }
          },
          Jmc = class {
            static G(a) {
              K(a, { kka: n2.ref });
            }
            constructor() {
              this.kka = (Jmc.G(this), void 0);
            }
          };
        var znc = class {
            Z7(a, b) {
              const c = a.Fc;
              y(c.type !== "body", "Unexpected body context.");
              switch (c.type) {
                case "fixed-page":
                  return {
                    page: this.yj.A1a(c),
                    S: new L2(a),
                    Bj: a.C.id,
                    ge: b,
                  };
                case "concatenated-fixed-page":
                  return {
                    page: this.yj.p1a(c),
                    S: new L2(a),
                    Bj: a.C.id,
                    ge: b,
                  };
                case "controlled-page":
                  return {
                    page: this.yj.r1a(c),
                    S: new L2(a),
                    Bj: a.C.id,
                    ge: b,
                  };
                case "video-page":
                  throw new __c.sh();
                case "responsive-page":
                  return {
                    page: this.yj.T1a(c),
                    S: new L2(a),
                    Bj: a.C.id,
                    ge: b,
                  };
                default:
                  throw new A(c);
              }
            }
            constructor(a, b) {
              this.qra = a;
              u(
                b.qg === "fixed",
                "Responsive documents are not supported in widget rendering."
              );
              this.Ea = __c.uh(b);
              this.yj = new lqc(this.qra, this.Ea);
            }
          },
          L2 = class {
            get I() {
              switch (this.container.type) {
                case "controlled-item":
                  return this.container.C.Gf?.width || 0;
                case "controlled-page":
                  return 0;
                case "group-element":
                case "controlled-element":
                  return this.container.C.I;
                default:
                  throw new A(this.container);
              }
            }
            get N() {
              switch (this.container.type) {
                case "controlled-item":
                  return this.container.C.Gf?.height || 0;
                case "controlled-page":
                  return 0;
                case "group-element":
                case "controlled-element":
                  return this.container.C.N;
                default:
                  throw new A(this.container);
              }
            }
            constructor(a) {
              this.container = a;
            }
          },
          M2 = class {
            getIndex() {
              return this.zJ(this.page);
            }
            get id() {
              return this.page.C.id;
            }
            get title() {
              return this.page.C.title;
            }
            get anchor() {
              return this.page.C.anchor;
            }
            get m4a() {
              return this.page.C.Hf;
            }
            constructor(a, b) {
              this.page = a;
              this.zJ = b;
            }
          },
          mqc = class extends M2 {
            constructor(a, b, c) {
              super(a, b);
              this.page = a;
              this.container = c;
              this.type = "fixed";
            }
          },
          nqc = class extends M2 {
            constructor(a, b, c) {
              super(a, b);
              this.page = a;
              this.container = c;
              this.type = "concatenated-fixed";
            }
          },
          oqc = class extends M2 {
            constructor(a, b, c) {
              super(a, b);
              this.page = a;
              this.container = c;
              this.type = "controlled";
            }
          },
          pqc = class extends M2 {
            constructor(a, b, c) {
              super(a, b);
              this.page = a;
              this.container = c;
              this.type = "responsive";
            }
          },
          qqc = class {
            get id() {
              return this.qra?.id;
            }
            get extension() {
              return this.qra?.extension;
            }
            get language() {
              return this.Ea.C.language;
            }
            constructor(a, b) {
              this.qra = a;
              this.Ea = b;
            }
          },
          lqc = class extends qqc {
            static G(a) {
              K(a, {
                aa: e1({ equals: coc.shallow }),
                i8a: e1({ equals: coc.shallow }),
              });
            }
            get aa() {
              return this.Ea.C.aa.map((a) => this.yzb(this.Ea.Ee(a)));
            }
            get i8a() {
              return this.Ea.C.aa.toArray();
            }
            constructor(a, b) {
              super(a, b);
              this.Ko = a;
              this.Ea = b;
              this.type = (lqc.G(this), "fixed");
              this.A1a = k2((c) => new mqc(c, this.zJ, this));
              this.p1a = k2((c) => new nqc(c, this.zJ, this));
              this.r1a = k2((c) => new oqc(c, this.zJ, this));
              this.T1a = k2((c) => new pqc(c, this.zJ, this));
              this.yzb = k2((c) => {
                switch (c.type) {
                  case "fixed-page":
                    return this.A1a(c);
                  case "concatenated-fixed-page":
                    return this.p1a(c);
                  case "controlled-page":
                    return this.r1a(c);
                  case "video-page":
                    throw new __c.sh();
                  case "responsive-page":
                    return this.T1a(c);
                  default:
                    throw new A(c);
                }
              });
              this.zJ = k2((c) => {
                c = this.Ea.C.aa.has(c.C) ? c.C : void 0;
                return c != null ? this.i8a.indexOf(c) : -1;
              });
            }
          };
        var Bnc = class {},
          rqc = class extends __c.KT {
            ja(...a) {
              return a.length === 0 ? this.empty : a.flat();
            }
            $Eb(a) {
              return [a.mc.app.id];
            }
            bFb(a) {
              return [a.mc.app.id];
            }
            dFb(a) {
              return [a.mc.app.id];
            }
            pFb(a) {
              return __c.Wga(a) ? [a.mc.app.id] : this.empty;
            }
            constructor() {
              super();
              this.da = {};
              this.empty = [];
            }
          },
          sqc = class extends __c.KT {
            ja(...a) {
              return a.length === 0 ? this.empty : a.flat();
            }
            ZEb(a) {
              return [{ type: "element", C: a }];
            }
            aFb(a) {
              return [{ type: "item", C: a }];
            }
            cFb(a) {
              return [{ type: "page", C: a }];
            }
            oFb(a) {
              return __c.lh(a) ? [{ type: "element", C: a }] : this.empty;
            }
            constructor() {
              super();
              this.da = {};
              this.empty = [];
            }
          };
        new rqc();
        new sqc();
        var tqc = Object.freeze({
          empty: !0,
          count() {
            return 0;
          },
          toArray() {
            return [];
          },
          Xh() {
            return new Map();
          },
          first() {},
          last() {},
          next() {
            e2();
          },
          previous() {
            e2();
          },
          pe() {
            e2();
          },
          Jp() {
            e2();
          },
          has() {
            return !1;
          },
          Pq() {
            return this;
          },
          map() {
            return [];
          },
          flatMap() {
            return [];
          },
          filter() {
            return [];
          },
          forEach() {},
          reduce(a, b) {
            return b;
          },
          some() {
            return !1;
          },
          every() {
            return !0;
          },
          [Symbol.iterator]() {
            return [][Symbol.iterator]();
          },
        });
        var xnc = class {
          add(a, b) {
            let c = this.store.get(a);
            c || ((c = n2.set(void 0, { deep: !1 })), this.store.set(a, c));
            c.add(b);
          }
          get(a) {
            return this.store.get(a);
          }
          remove(a, b) {
            const c = this.store.get(a);
            c && (c.delete(b), c.size === 0 && this.store.delete(a));
          }
          constructor() {
            this.store = new __c.oB();
          }
        };
        var nnc = class {
          Mc(a) {
            let b = this.store.get(a);
            b == null && ((b = this.Vsb()), this.store.set(a, b));
            return b;
          }
          constructor(a) {
            this.Vsb = a;
            this.store = new WeakMap();
          }
        };
        var Qmc = new Set(),
          Rmc = { sx: () => ({ Na: tqc }) },
          Anc = class {
            static G(a) {
              K(a, { nW: n2.shallow });
            }
            e0(a) {
              return this.nW.get(a)?.C;
            }
            constructor(a, b, c, d, e, f, g, h) {
              this.Ea = a;
              this.mMa = b;
              this.N4 = c;
              this.BAa = d;
              this.K = e;
              this.ava = f;
              this.jg = g;
              this.yvb = h;
              this.nW = (Anc.G(this), new Map());
            }
          },
          unc = (a, b, c, d, e) => ({
            ...a,
            Hva: (f) => L1(a.Hva, { ...f, NVa: e || !1 }),
            Xva: (f) => L1(a.Xva, { ...f, $q: d }),
            qt: (f) => L1(a.qt, { ...f, ge: c, model: b }),
          }),
          vnc = (a, b) => ({
            ...a,
            Xl: (c) => L1(a.Xl, { ...c, scale: b || 1 }),
          });
        var Wnc = class {
          static G(a) {
            K(a, { qt: n2.ref });
          }
          constructor() {
            this.qt = (Wnc.G(this), void 0);
          }
        };
        var uqc = class extends foc {
          render() {
            const {
              children: a,
              component: b = "div",
              VLb: c,
              qpa: d,
            } = this.props;
            let e = {};
            d &&
              (e = c.reduce((f, g) => {
                f[g] = this.znb;
                return f;
              }, {}));
            return L1(b, { className: "_kI3Pw", ...e, children: a });
          }
          componentDidMount() {
            this.props.qpa && Jnc(this);
          }
          componentDidUpdate() {
            this.props.qpa && Jnc(this);
          }
          componentWillUnmount() {
            this.DR && (this.DR(), (this.DR = null));
          }
          constructor(...a) {
            super(...a);
            this.Qwa = this.DR = null;
            this.znb = (b) => {
              this.Qwa = b.nativeEvent;
            };
            this.iTa = (b) => {
              const c = this.props.qpa,
                d = this.Qwa === b;
              c && !d && c(b);
              this.Qwa = null;
            };
          }
        };
        var Mnc = (a) =>
          L1(uqc, {
            VLb: ["onMouseDown", "onTouchStart"],
            Pub: ["mousedown", "touchstart"],
            qpa: a.Tba,
            children: a.children,
          });
        var Knc = class {
            static G(a) {
              K(a, { dk: n2.ref });
            }
            constructor() {
              this.dk = (Knc.G(this), !0);
            }
          },
          Lnc = class {
            static G(a) {
              K(a, {
                onDoubleClick: o2.bound,
                onTouchEnd: o2.bound,
                reset: o2.bound,
              });
            }
            onDoubleClick() {
              this.store.dk = !1;
            }
            onTouchEnd(a) {
              a.touches.length > 0 ||
                (this.iX
                  ? (window.clearTimeout(this.iX),
                    (this.iX = void 0),
                    (this.store.dk = !1))
                  : (this.iX = window.setTimeout(
                      N1.wrap(() => (this.iX = void 0)),
                      300
                    )));
            }
            reset() {
              this.store.dk = !0;
            }
            CZ() {
              this.iX && window.clearTimeout(this.iX);
            }
            constructor(a) {
              this.store = a;
              this.iX = (Lnc.G(this), void 0);
            }
          };
        __c.IZa = {
          jCb: function ({
            document: a,
            yj: b,
            nq: c,
            eR: d,
            LA: e,
            PE: f,
            bx: g,
            sg: h,
            mka: k,
            Ca: l,
            Dd: m,
            Ug: n,
            Ke: p,
            Zf: q,
            ge: r,
            EVb: t,
            CMa: w,
            Dbb: v,
            $T: x,
            xQa: B,
            lRa: C,
          }) {
            const D = h.a1,
              F = h.Cj;
            var L = h.K;
            const M = h.vg,
              N = h.ma,
              Q = h.r_a,
              S = h.eb,
              R = k.bs,
              { CCa: W = !1, NCa: Y = !1, ICa: aa = !1 } = t ?? {},
              { Sk: la, BAa: sa } = { Sk: Kkc(), BAa: kpc };
            t = Dkc({ Sk: la, lRa: C, K: L });
            t = new tpc(t);
            const {
              eRa: ka,
              bva: ma,
              OAa: Da,
              N4: da,
            } = { eRa: t, bva: t, OAa: sa, N4: la };
            t = Imc({ eRa: ka, CCa: W, NCa: Y, ICa: aa });
            C = new spc(ma);
            const { cRa: pa, Vjb: ja } = { cRa: C, Vjb: C };
            C = Omc({ fRa: t, cRa: pa });
            L = L.vd("widget");
            const { dRa: va, Xjb: Ha } = Xnc({
                bs: R,
                Ca: l,
                Dd: m,
                Ke: p,
                Zf: q,
                eb: S,
                $T: x,
              }),
              {
                Zfa: Ia,
                Pw: ya,
                ava: xb,
                Wjb: Qa,
              } = Cnc({
                K: L,
                bva: ma,
                dRa: va,
                AVb: { Xl: Gnc() },
                OAa: Da,
                N4: da,
                Ko: b,
                Ea: a,
                CMa: w,
                Dbb: v,
              });
            ({ expr: a } = { expr: new poc() });
            ({ Hza: B } = Rlc({ VQb: "canvas", zab: !0, K: h.K, yQa: B }));
            h = Rkc({ Hza: B, ge: r, bs: k.bs, Bx: k.Bx, eb: h.eb });
            const { nW: yb, V0a: Db } = knc({
              fRa: t,
              Zfa: Ia,
              eR: d,
              vg: M,
              yI: { K: L, ma: N, Ug: r === 30 ? n : void 0, eb: S, expr: a },
              mi: {
                LA: e,
                bx: g,
                PE: f,
                r_a: Q,
                Ca: l,
                nq: c,
                $L: h,
                a1: D,
                Cj: F,
              },
            });
            return {
              bva: ma,
              Pw: ya,
              Ojc: yb,
              Mjc: C,
              Vjb: ja,
              ava: xb,
              Xjb: Ha,
              Wjb: Qa,
              eR: d,
              V0a: Db,
            };
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },

    /***/ 967932: (_, __, r) => r(471642),

    /***/ 211259: (_, __, r) => r(471642),

    /***/ 90261: (_, __, r) => r(471642),

    /***/ 33443: (_, __, r) => r(471642),
  },
]);
//# sourceMappingURL=sourcemaps/24d53fdd18be69ea.js.map
