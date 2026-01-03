(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [5936],
  {
    /***/ 529453: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var $B = __c.$B;
        var pc = __c.pc;
        var Rj = __c.Rj;
        var ln = __c.ln;
        var K = __c.K;
        var ZB = __c.ZB;
        var Av = __c.Av;
        var A = __c.A;
        var J = __c.J;
        var Mm = __c.Mm;
        var z = __c.z;
        var QGc = function (a, b, c, d, e) {
            const f = [];
            for (const l of d)
              for (const m of e) {
                d = l.ka;
                var g = m.column,
                  h = a.layout.cells.get(d, g);
                if (
                  !h ||
                  (l.boundary === "start" ? h.span.dc === d : h.span.$c === d)
                )
                  if (
                    ((d = c.get(`${g.id}:${d.id}`)),
                    (d = l.boundary === "start" ? d?.na : d?.za))
                  ) {
                    h = f[f.length - 1];
                    g = (g = b.next(g))
                      ? { column: g, boundary: "start" }
                      : { column: z(b.last()), boundary: "end" };
                    var k;
                    if ((k = h))
                      (k = h.PCa),
                        (k =
                          k.column === m.column && k.boundary === m.boundary);
                    k &&
                      ((k = h.qcb),
                      (k = k.ka === l.ka && k.boundary === l.boundary));
                    k &&
                    h.color === d.color &&
                    h.weight === d.weight &&
                    h.Bd === d.Bd &&
                    h.Bd === 0
                      ? (h.PCa = g)
                      : f.push({
                          qcb: l,
                          aQb: m,
                          PCa: g,
                          color: d.color,
                          weight: d.weight,
                          Bd: d.Bd,
                        });
                  }
              }
            return f;
          },
          RGc = function (a, b, c, d, e, f) {
            const g = [];
            for (const m of e)
              for (const n of d) {
                var h = n.ka,
                  k = m.column;
                e = a.layout.cells.get(h, k);
                if (
                  !e ||
                  (m.boundary === "start" ? e.span.wc === k : e.span.Cd === k)
                )
                  if (
                    ((e = c.get(`${k.id}:${h.id}`)),
                    (e = m.boundary === "start" ? e?.ta : e?.Pa) &&
                      (m.boundary !== "start" || f(h, k) !== 1))
                  ) {
                    k = g[g.length - 1];
                    h = (h = b.next(h))
                      ? { ka: h, boundary: "start" }
                      : { ka: z(b.last()), boundary: "end" };
                    var l;
                    if ((l = k))
                      (l = k.GWa),
                        (l =
                          l.column === m.column && l.boundary === m.boundary);
                    l &&
                      ((l = k.VCa),
                      (l = l.ka === n.ka && l.boundary === n.boundary));
                    l &&
                    k.color === e.color &&
                    k.weight === e.weight &&
                    k.Bd === e.Bd &&
                    k.Bd === 0
                      ? (k.VCa = h)
                      : g.push({
                          GWa: m,
                          rQb: n,
                          VCa: h,
                          color: e.color,
                          weight: e.weight,
                          Bd: e.Bd,
                        });
                  }
              }
            return g;
          },
          SGc = function (a, b, c, d, e, f) {
            const g = a.Veb.Bsb(d, b.last(), c.last());
            a = (r, t) => {
              const w = g.get(r) || 0,
                v = g.get(t) || 0;
              return w <= v ? r : t;
            };
            const h = new Map();
            if (e.length === 0 || f.length === 0) return h;
            var k = [],
              l = c.previous(f[0].column);
            l && k.push({ column: l, boundary: "start" });
            k.push(...f);
            (f = c.next(f[f.length - 1].column)) &&
              k.push({ column: f, boundary: "start" });
            f = [];
            (l = b.previous(e[0].ka)) && f.push({ ka: l, boundary: "start" });
            f.push(...e);
            (e = b.next(e[e.length - 1].ka)) &&
              f.push({ ka: e, boundary: "start" });
            for (const r of k) {
              k = (e = r.boundary === "start" ? r.column : void 0)
                ? c.previous(e)
                : c.last();
              for (const t of f) {
                var m = t.boundary === "start" ? t.ka : void 0;
                l = m ? b.previous(m) : b.last();
                var n = e && m && d.get(`${e.id}:${m.id}`),
                  p = e && l && d.get(`${e.id}:${l.id}`);
                m = k && m && d.get(`${k.id}:${m.id}`);
                var q = k && l && d.get(`${k.id}:${l.id}`);
                l = r.boundary === "end" ? m?.Pa : n?.ta;
                n = t.boundary === "end" ? p?.za : n?.na;
                p = r.boundary === "end" ? q?.Pa : p?.ta;
                m = t.boundary === "end" ? q?.za : m?.na;
                q = __c.Jla({ na: p, za: l, ta: m, Pa: n }, a);
                let w;
                switch (q) {
                  case "blockStart":
                    w = p;
                    break;
                  case "blockEnd":
                    w = l;
                    break;
                  case "inlineStart":
                    w = m;
                    break;
                  case "inlineEnd":
                    w = n;
                    break;
                  default:
                    w = void 0;
                }
                const { height: v, width: x } =
                  w?.Bd === 1
                    ? { height: w.weight, width: w.weight }
                    : {
                        height: Math.max(m?.weight || 0, n?.weight || 0),
                        width: Math.max(p?.weight || 0, l?.weight || 0),
                      };
                h.set(g6(r, t), __c.Bm(q, v / 2, x / 2));
              }
            }
            return h;
          },
          TGc = function (a, b, c, d, e, f, g, h) {
            if (f.length === 0 || g.length === 0) return [];
            const k = QGc(b, d, e, f, g);
            h = RGc(b, c, e, f, g, h);
            const l = SGc(a, c, d, e, f, g),
              m = a.Jzb(c),
              n = a.Xyb(b, d),
              p = b.direction === "rtl";
            a = k
              .map((q) => {
                var r = q.aQb,
                  t = q.PCa,
                  w = q.qcb;
                const v = q.color,
                  x = q.weight;
                q = q.Bd;
                const B = p ? -1 : 1,
                  C = l.get(g6(r, w))?.Pa,
                  D = l.get(g6(t, w))?.ta;
                if (C != null && D != null) {
                  var F = z(m.get(w.ka)),
                    L = z(n.get(r.column));
                  r = z(n.get(t.column));
                  w = w.boundary === "start" ? F.start : F.end;
                  F = L.start;
                  t = t.boundary === "start" ? r.start : r.end;
                  return {
                    color: v,
                    weight: x,
                    Bd: q,
                    p1: new Mm(F + C * B, w),
                    p2: new Mm(t + D * B, w),
                    ...__c.Gm((t - F) * B, q * x, C),
                  };
                }
              })
              .filter(__c.qb);
            return [
              ...h
                .map((q) => {
                  var r = q.GWa,
                    t = q.rQb,
                    w = q.VCa;
                  const v = q.color,
                    x = q.weight;
                  q = q.Bd;
                  const B = l.get(g6(r, t))?.za,
                    C = l.get(g6(r, w))?.na;
                  if (B != null && C != null) {
                    var D = z(n.get(r.column)),
                      F = z(m.get(t.ka));
                    t = z(m.get(w.ka));
                    r = r.boundary === "start" ? D.start : D.end;
                    D = F.start;
                    w = w.boundary === "start" ? t.start : t.end;
                    return {
                      color: v,
                      weight: x,
                      Bd: q,
                      p1: new Mm(r, D + B),
                      p2: new Mm(r, w + C),
                      ...__c.Gm(w - D, q * x, B),
                    };
                  }
                })
                .filter(__c.qb),
              ...a,
            ];
          },
          UGc = function (a) {
            const b = [];
            a = a.filter((c) => c.weight !== 0 && c.color != null);
            a = __c.Am(a, (c) => c.weight);
            a = Array.from(a.entries()).sort(([c], [d]) => c - d);
            for (const [c, d] of a) {
              a = __c.Am(d, (e) => `${e.Um}_${e.Vm}`);
              for (const [, e] of a) {
                const { Vm: f, Um: g } = e[0];
                a = __c.Am(e, (h) => h.color);
                for (const [h, k] of a)
                  b.push({ weight: c, color: h, lines: k, Um: g, Vm: f });
              }
            }
            return b;
          },
          VGc = function (a, b, c, d, e) {
            return a.$Mb(b, c, d, e);
          },
          WGc = function (a, b, c, d, e, f, g, h) {
            var k = __c.TOb;
            const l = f.get().flatMap((p) =>
                d.last() === p
                  ? [
                      { ka: p, boundary: "start" },
                      { ka: p, boundary: "end" },
                    ]
                  : [{ ka: p, boundary: "start" }]
              ),
              m = g.get().flatMap((p) =>
                e.last() === p
                  ? [
                      { column: p, boundary: "start" },
                      { column: p, boundary: "end" },
                    ]
                  : [{ column: p, boundary: "start" }]
              ),
              n = new Map();
            for (const p of f.get())
              for (const q of g.get())
                (f = VGc(k.Veb, a, b, c, { column: q, ka: p })) &&
                  n.set(`${q.id}:${p.id}`, f);
            a = TGc(k, a, d, e, n, l, m, h);
            return UGc(a);
          },
          XGc = function (a) {
            switch (a) {
              case 2:
                return J("ibdecg");
              case 7:
                return J("446quA");
              case 5:
                return J("j1fbqg");
              case 1:
                return J("O5i4AQ");
              case 6:
                return J("C0VHsg");
              case 4:
                return J("9ND0kg");
              case -1:
                return J("RWqnLA");
              case 9:
                return J("nQR/7w");
              case -2:
                return J("P23rtA");
              case 3:
                return J("+IXmVg");
              default:
                throw new A(a);
            }
          },
          YGc = function () {
            const [a] = (0, __c.jb)(() => Av());
            return a;
          },
          ZGc = function (a) {
            return (b) => ({ type: "react", node: (0, __c.I)(a, { ...b }) });
          },
          $Gc = function (a) {
            var b = a.aE;
            const c = a.content,
              d = a.context,
              e = a.Js;
            __c.y(c?.Nh?.type === "formula");
            const f = c.Ik;
            a = { type: "dom", render: (g) => (g.innerText = "") };
            switch (f.type) {
              case 9:
                b = a;
                break;
              case 6:
                b = b.rwa?.({
                  content: __c.cP.qm({ ...__c.WJb, value: f.value }),
                  context: d,
                  Js: e,
                });
                break;
              case 1:
              case 3:
              case 4:
              case 2:
              case 7:
              case 8:
                b = b.uwa?.({ context: d, value: c.IE, valueType: c.Ik.type });
                break;
              case 0:
                b = {
                  type: "react",
                  node: h6(__c.ys, {
                    label: XGc(f.error),
                    children: h6(__c.h9b, { tone: "critical" }),
                  }),
                };
                break;
              default:
                throw new A(f);
            }
            return b ?? a;
          },
          eHc = function (a) {
            const b = a.aE,
              c = a.jb,
              d = a.Zf,
              e = a.mRb,
              f = a.ob;
            b.uwa = (g) => __c.jQa({ ...g, ob: f });
            b.VSa = (g) => $Gc({ ...g, aE: b });
            b.USa = (g) => aHc({ ...g });
            b.rwa = ZGc(bHc({ Zf: d, oY: void 0, jb: c }));
            b.XSa = cHc(e, f);
            b.YSa = ZGc((g) => h6(dHc, { ...g, ob: f }));
          },
          hHc = function ({
            label: a,
            gb: b,
            Ac: c,
            S0: d,
            ab: e,
            width: f,
            height: g,
            scale: h,
            MWa: k,
          }) {
            return h6("div", {
              style: { width: f, height: g, transform: `scale(${h})` },
              className: "bx74uQ",
              children: h6(fHc, {
                ab: e,
                children: i6(__c.ts, {
                  className: j6("ivlMMQ", gHc(k), { gMAkdw: d === "pointer" }),
                  size: "small",
                  alignment: "center",
                  children: [b && h6(b, { size: c ?? "small" }), a],
                }),
              }),
            });
          },
          fHc = function ({ children: a, ab: b }) {
            return b
              ? h6(__c.HMb, {
                  state: new __c.FMb({ open: !0 }),
                  label: b,
                  children: a,
                })
              : a;
          },
          gHc = function (a) {
            return {
              _2BX0vg: a === "primary-default",
              JfW_Cg: a === "primary-low",
              isMgNg: a === "primary-active",
              xwWDeQ: a === "secondary-default",
              w0EyUQ: a === "secondary-low",
              _8p5AIA: a === "secondary-active",
            };
          },
          iHc = function (a) {
            return {
              o_1rMw: a === "primary-top",
              pNOpkg: a === "primary-inline-start",
            };
          },
          kHc = function ({
            Dg: a,
            J2a: b,
            scale: c,
            qs: d,
            onMouseDown: e,
            onTouchStart: f,
            rs: g,
            akb: h,
            kYa: k,
          }) {
            const l = k6(() => {
                const q = d?.get();
                if (q != null && q.length !== 0) return new __c.Pw(q);
              }, [d]),
              m = g(1),
              n = g(c),
              p = { ssE9Tg: !a, OkifGQ: a };
            return h6(__c.us, {
              Bq: "light",
              light: "light",
              Lt: "light",
              dark: "light",
              children: (q) =>
                h6("div", {
                  className: j6("ze9QCQ", p, q.className),
                  style: { width: n, height: n },
                  children: h6("div", {
                    style: { width: m, height: m, transform: `scale(${c})` },
                    className: j6("N7J3UA", p),
                    onMouseDown: e,
                    onTouchStart: f,
                    ref: l?.Xk,
                    children: h6(__c.Es, {
                      className: j6("m8CFdg", p, {
                        G6wL4w: h,
                        W_E0wA: b,
                        _52RFdg: k === "move",
                      }),
                      ariaLabel: J("ruWN9A"),
                      children: h6(jHc, { size: "tiny" }),
                    }),
                  }),
                }),
            });
          },
          mHc = function ({ jb: a }) {
            const b = new lHc(),
              c = new __c.qV(),
              d = l6((g) => {
                const {
                    scale: h = 1,
                    C2a: k,
                    size: l = "small",
                    akb: m = !0,
                  } = g,
                  n = m6((p) => b.rs({ scale: p, size: l, qIa: k }), [l, k]);
                return h6(kHc, {
                  ...g,
                  scale: k ? Math.max(h, k) : h,
                  Dg: g.sheet.direction === "rtl",
                  J2a: g.selection != null && b.xDb(g.sheet, a, g.selection),
                  rs: n,
                  akb: m,
                  kYa: g.kYa,
                  onMouseDown: g.onMouseDown,
                  onTouchStart: g.onTouchStart,
                });
              }),
              e = l6((g) => {
                const {
                    scale: h = 1,
                    C2a: k,
                    size: l = "small",
                    sheet: m,
                    selection: n,
                    ONb: p,
                    KNb: q,
                  } = g,
                  r = m6((C) => b.rs({ scale: C, size: l, qIa: k }), [l, k]),
                  t = k ? Math.max(h, k) : h,
                  w = m6((C) => n != null && b.wMa(n).has(C), [n]),
                  v = m6((C) => n != null && b.UAb(m, a, n).has(C), [m, n]),
                  x = m6(
                    (C) => {
                      var D = a.layout.Gj.sh(m);
                      D = p != null && D.pe(C, p.wc) >= 0 && D.pe(C, p.Cd) <= 0;
                      return w(C)
                        ? D
                          ? "secondary-active"
                          : "primary-active"
                        : v(C)
                        ? D
                          ? "secondary-low"
                          : "primary-low"
                        : D
                        ? "secondary-default"
                        : "primary-default";
                    },
                    [m, p, v, w]
                  ),
                  B = m6(
                    (C) => {
                      if (!q || w(C)) return "none";
                      const D = a.layout.Gj.sh(m);
                      return q.some(
                        (F) => D.pe(C, F.wc) >= 0 && D.pe(C, F.Cd) <= 0
                      )
                        ? "primary-top"
                        : "none";
                    },
                    [m, q, w]
                  );
                return h6(n6, {
                  ...g,
                  zd: h,
                  be: t,
                  rs: r,
                  tJ: x,
                  rJ: B,
                  oK: c,
                  jb: a,
                });
              }),
              f = l6((g) => {
                const {
                    scale: h = 1,
                    C2a: k,
                    size: l = "small",
                    sheet: m,
                    selection: n,
                    ONb: p,
                    KNb: q,
                  } = g,
                  r = m6((C) => b.rs({ scale: C, size: l, qIa: k }), [l, k]),
                  t = k ? Math.max(h, k) : h,
                  w = m6((C) => n != null && b.zMa(n).has(C), [n]),
                  v = m6((C) => n != null && b.VAb(m, a, n).has(C), [m, n]),
                  x = m6(
                    (C) => {
                      var D = a.layout.Gj.Gh(m);
                      D = p != null && D.pe(C, p.dc) >= 0 && D.pe(C, p.$c) <= 0;
                      return w(C)
                        ? D
                          ? "secondary-active"
                          : "primary-active"
                        : v(C)
                        ? D
                          ? "secondary-low"
                          : "primary-low"
                        : D
                        ? "secondary-default"
                        : "primary-default";
                    },
                    [m, p, v, w]
                  ),
                  B = m6(
                    (C) => {
                      if (!q || w(C)) return "none";
                      const D = a.layout.Gj.Gh(m);
                      return q.some(
                        (F) => D.pe(C, F.dc) >= 0 && D.pe(C, F.$c) <= 0
                      )
                        ? "primary-inline-start"
                        : "none";
                    },
                    [m, q, w]
                  );
                return h6(o6, {
                  ...g,
                  zd: t,
                  be: h,
                  rs: r,
                  tJ: x,
                  rJ: B,
                  oK: c,
                  jb: a,
                });
              });
            return { Fkb: d, Ekb: e, Gkb: f };
          },
          nHc = function (a) {
            const b = a.vt,
              c = () => null;
            return __c.Iv((d) => h6(p6, { ...d, vt: b, tj: c }));
          },
          oHc = function ({ sheet: a, jb: b, Vh: c, ea: d, range: e, Md: f }) {
            q6(
              () =>
                r6(() => {
                  if (f.current != null) {
                    var g = d?.get() ?? 1,
                      h = c.get(),
                      k = e
                        ? ZB(
                            b.$a,
                            a,
                            { ka: e.dc, column: e.wc },
                            { ka: e.$c, column: e.Cd }
                          )?.sb()
                        : void 0,
                      l = a.direction === "rtl";
                    f.current.style.transform = `translate(${
                      k ? k.left * g * (l ? 1 : -1) : 0
                    }px, ${k ? -k.top * g : 0}px)`;
                    f.current.style.width = `${h.width * g}px`;
                    f.current.style.height = `${h.height * g}px`;
                  }
                }),
              [a, c, b.layout.Lg, b.$a, e, f, d]
            );
          },
          rHc = function ({ onScroll: a }) {
            const b = new pHc(a);
            return {
              bH: b,
              cwa: l6((c) =>
                h6(qHc, { sheet: c.sheet, bH: b, children: c.children })
              ),
            };
          },
          uHc = function (a) {
            const b = a.vt,
              c = a.Ke,
              d = a.Xeb,
              e = a.jb,
              f = ({ children: m }) => m,
              g = ({ children: m }) =>
                h6("div", { className: "Vc5nkQ", children: m }),
              { bH: h, cwa: k } = rHc({ onScroll: a.onScroll });
            class l extends sHc {
              get sR() {
                const m = this.props.ia.zv,
                  n = this.props.Kb;
                switch (m) {
                  case "screen":
                    return k;
                  case "print":
                    return n.vj != null ? g : f;
                  default:
                    throw new A(m);
                }
              }
              componentDidMount() {
                d.Heb(this.props.item, {
                  Kb: this.props.Kb,
                  ia: this.props.ia,
                });
              }
              componentWillUnmount() {
                d.erb(this.props.item, {
                  Kb: this.props.Kb,
                  ia: this.props.ia,
                });
              }
              render() {
                d.Heb(this.props.item, {
                  Kb: this.props.Kb,
                  ia: this.props.ia,
                });
                return h6(tHc, {
                  ...this.props,
                  ea: this.ea,
                  vt: b,
                  sR: this.sR,
                  tj: this.tj,
                  Xeb: d,
                  jb: e,
                  bH: h,
                });
              }
              constructor(...m) {
                super(...m);
                this.ea = s6(() => {
                  const n = this.props.item;
                  var p = this.props.ia,
                    q = p.zv;
                  p = p.Tk;
                  const r = this.props.Kb;
                  switch (q) {
                    case "screen":
                      return p;
                    case "print":
                      if (r.vj != null) return 1;
                      q = d.Ozb(n);
                      if (!q) return 1;
                      ({ width: q } = new __c.Lt(n, q.Kb, { Tk: p }));
                      return q / n.config.width;
                    default:
                      throw new A(q);
                  }
                });
                this.tj = l6((n) =>
                  h6("div", {
                    className: "wKvivQ",
                    children: h6(__c.rQa, { ...this.props, ...n, Ke: c }),
                  })
                );
              }
            }
            return { Qmb: l, bH: h };
          },
          wHc = function (a) {
            const b = a.vt,
              c = a.jb,
              d = () => null;
            return (e) => h6(vHc, { ...e, vt: b, tj: d, jb: c });
          },
          zHc = function (a) {
            const b = { transform: "translate(-1000px, -1000px) scale(0)" },
              c = { aWa: b, sI: b, Za: {}, SE: {} },
              d = t6(
                () => a.$A.style || c,
                (h) => {
                  Object.assign(a.gia.style, h.aWa);
                  Object.assign(a.tS.style, h.sI);
                  Object.assign(a.MM.style, h.Za);
                  Object.assign(a.zI.style, h.SE);
                  h = h?.Za?.textDecoration;
                  a.MM.classList.toggle("OQx3PQ", h === "underline");
                  a.MM.classList.toggle("_99ezUA", h === "line-through");
                  a.MM.classList.toggle(
                    "kppAqQ",
                    h === "underline line-through"
                  );
                },
                { fireImmediately: !0, equals: xHc }
              ),
              e = t6(
                () => a.MGa,
                (h) => {
                  a.MM.classList.toggle("_84KvRA", !h);
                  a.gia.classList.toggle("_84KvRA", !h);
                  a.tS.classList.toggle("TL_RLA", !h);
                },
                { fireImmediately: !0 }
              ),
              f = t6(
                () => a.renderer,
                (h) => {
                  a.Wia && h?.type !== "react"
                    ? ((a.Wia = void 0), a.Gca.remove())
                    : (a.zI.innerHTML = "");
                  switch (h?.type) {
                    case "react":
                      a.Wia = yHc(h.node, a.Gca);
                      a.zI.appendChild(a.Gca);
                      break;
                    case "dom":
                      h.render(a.zI);
                      break;
                    case void 0:
                      break;
                    default:
                      throw new A(h);
                  }
                  a.hJa();
                },
                { fireImmediately: !0 }
              ),
              g = t6(
                () => a.k$a,
                (h) => {
                  a.TBa?.();
                  a.TBa = void 0;
                  h != null && (a.TBa = a.dw.mMb(a.ka, a.col, h));
                },
                { fireImmediately: !0 }
              );
            return () => {
              d();
              e();
              f();
              g();
              a.TBa?.();
            };
          },
          xHc = function (a, b) {
            return JSON.stringify(a) === JSON.stringify(b);
          },
          AHc = function (a) {
            a.rza.reportObserved();
            const b = [];
            a.mca.forEach(([c, d], e) => {
              e = e.get();
              e != null && b.push({ ka: c, col: d, I: e });
            });
            return b;
          },
          CHc = function (a) {
            const b = a.sw,
              c = a.jb,
              d = a.Gm,
              e = a.JH,
              f = a.mjb,
              g = a.d$,
              h = a.D0,
              k = new BHc(d, c);
            return (l) =>
              h6(u6, {
                ...l,
                JH: e,
                jb: c,
                Gm: d,
                sw: b,
                fGa: k,
                mjb: f?.get(),
                d$: g,
                D0: h,
              });
          };
        __c.aC.prototype.q4 = __c.ca(41, function (a, b, c) {
          const d = [a];
          for (; a != null && a !== b; ) (a = c.next(a)) && d.push(a);
          return d;
        });
        var g6 = (a, b) =>
            `${a.column.id}-${a.boundary}:${b.ka.id}-${b.boundary}`,
          bHc =
            ({ Zf: a, oY: b, jb: c }) =>
            (d) =>
              (0, __c.I)(__c.PRb, { ...d, Zf: a, oY: b, jb: c }),
          DHc = __webpack_require__(296713),
          EHc = DHc.Fragment,
          h6 = DHc.jsx,
          i6 = DHc.jsxs;
        var FHc = __webpack_require__,
          GHc = FHc(208463),
          j6 = FHc.n_x(GHc)();
        var l6 = __webpack_require__(270531).PA;
        var v6 = __webpack_require__(978109),
          w6 = v6.Component,
          sHc = v6.PureComponent,
          m6 = v6.useCallback,
          q6 = v6.useEffect,
          HHc = v6.useLayoutEffect,
          k6 = v6.useMemo,
          x6 = v6.useRef;
        var y6 = __webpack_require__(186901),
          s6 = y6.EW,
          r6 = y6.fm,
          IHc = y6.m3,
          t6 = y6.mJ,
          JHc = y6.MN,
          KHc = y6.O8,
          z6 = y6.sH,
          A6 = y6.XI;
        var LHc = __webpack_require__(536618),
          MHc = LHc.Aj,
          B6 = LHc.iB,
          C6 = LHc.uP;
        var D6 = __webpack_require__(277049)._;
        var E6 = __webpack_require__(269018)._;
        __webpack_require__(245307);
        var NHc = __webpack_require__(87387).A;
        var yHc = __webpack_require__(944552).createPortal;
        var OHc = class {
            static G(a) {
              K(a, { viewBox: z6.ref });
            }
            constructor() {
              this.viewBox =
                (OHc.G(this), ln({ top: 0, left: 0, height: 0, width: 0 }));
              this.TOb = (a) => {
                this.viewBox.equals(a) || (this.viewBox = a);
              };
            }
          },
          PHc = l6((a) => {
            var b = a.sheet.direction === "rtl";
            b = { H2wykw: !b, UweldA: b };
            const c = x6(new OHc()),
              d = A6(() => {
                if (a.Uua) {
                  var g = a.Uua.current;
                  g &&
                    c.current.TOb(
                      ln({
                        top: g.scrollTop,
                        left: g.scrollLeft,
                        height: g.clientHeight,
                        width: g.clientWidth,
                      })
                    );
                }
              });
            q6(() => {
              d();
              a.Uua.current?.addEventListener("scroll", d);
              window?.addEventListener("resize", d);
              return () => {
                a.Uua.current?.removeEventListener("scroll", d);
                window?.removeEventListener("resize", d);
              };
            }, [a.Uua, d]);
            const e = k6(() => ({ get: () => c.current.viewBox }), []),
              f = k6(
                () => s6(() => __c.fn(0, 0, a.sheet.width, a.sheet.height)),
                [a.sheet]
              );
            return i6("div", {
              className: j6("nMvVqA", b),
              children: [
                i6("div", {
                  ref: a.Md,
                  className: "_0YOFPg",
                  children: [
                    h6(a.vt, { ...a, viewport: e, Vh: f }),
                    h6("div", {
                      className: j6("Gdl7fQ", b),
                      children: a.nSa?.get()?.map((g, h) => h6(g, {}, h)),
                    }),
                  ],
                }),
                a.e6b === "visible" &&
                  i6(EHc, {
                    children: [
                      h6("div", {
                        className: j6("_32sKQw", b),
                        children: h6(a.Nmb, { ...a }),
                      }),
                      h6("div", {
                        className: j6("xdIsTQ", b),
                        children: h6(a.Rmb, { ...a }),
                      }),
                      h6("div", {
                        className: j6("rsTRSA", b),
                        children: h6(a.Pmb, { ...a }),
                      }),
                    ],
                  }),
              ],
            });
          }),
          QHc = l6((a) => {
            a = a.content;
            __c.u(a.type === "text2" || a.type === "text3");
            switch (a.type) {
              case "text2":
                return a.value.stream.ba;
              case "text3":
                return __c.kt.snapshot(a.value).cells.ba();
              default:
                throw new A(a);
            }
          });
        var RHc = 1 / 13.334,
          aHc = ZGc(
            l6((a) => {
              var b = a.context;
              const c = a.value,
                d = a.onChange,
                e = b.attrs;
              b = b.container.column;
              __c.y(a.valueType === 3);
              const f = m6(
                  (m) => {
                    d?.(c, m.target.checked);
                  },
                  [d, c]
                ),
                g = e.fontSize ?? Rj.qc.fontSize,
                h = b.width;
              a = k6(() => {
                const m = 20 * g * RHc;
                return `${Math.round(m * Math.min(1, (h - __c.DV * 2) / m))}px`;
              }, [g, h]);
              b = k6(() => {
                var m = e.color ?? Rj.qc.color,
                  n = e.RE ?? Rj.qc.RE;
                const { h: p, s: q, ya: r } = __c.hr(m),
                  t = __c.fr(new __c.Zq(p, q * 0.59, r * 0.69)).Er(),
                  w = __c.fr(new __c.Zq(p, q * 0.68, r * 0.84)).Er(),
                  v = __c.mr(__c.lr(__c.fr(m), 0.5));
                return {
                  sWa: m,
                  Tqb: t,
                  tWa: w,
                  Uqb: n !== "transparent" ? n : "#ffffff",
                  Vqb: v,
                };
              }, [e]);
              const k = __c.Yr(),
                l = m6(
                  (m) => {
                    m.nativeEvent.cancelable && m.preventDefault();
                    m.stopPropagation();
                    A6(() => {
                      d && d(c, !c);
                    })();
                  },
                  [d, c]
                );
              return h6("label", {
                className: j6("s5Xvtg", { _0YWo_Q: k, agLBbw: d == null }),
                onTouchEnd: l,
                children: i6("div", {
                  className: "nOL94A",
                  style: {
                    "--V8rdkw": a,
                    "--6kHV0A": b.sWa,
                    "--dhlyXQ": b.Tqb,
                    "--pMrTCg": b.tWa,
                    "--EyYwbg": b.sWa,
                    "--3ZWdlg": b.tWa,
                    "--81jhOQ": b.Uqb,
                    "--Cs3XTw": b.Vqb,
                  },
                  children: [
                    h6("input", {
                      type: "checkbox",
                      checked: c,
                      onChange: A6((m) => f(m)),
                      className: "p8DDOg",
                      hidden: !0,
                    }),
                    h6("span", {
                      "aria-hidden": !0,
                      className: j6("l_S_Ng", { iGjddQ: c }),
                      children: h6(SHc, {}),
                    }),
                  ],
                }),
              });
            })
          ),
          SHc = () =>
            h6("svg", {
              className: "_8CNofA",
              viewBox: "0 0 10 8",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              children: h6("path", {
                d: "M0.750977 4.5L3.25098 7L9.25098 1",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
              }),
            });
        var cHc = (a, b) =>
            __c.TPa((c, d) => {
              const e = c.content;
              c = c.context;
              if (e.value.stream.isEmpty)
                for (; d.lastChild; ) d.lastChild.remove();
              else
                ({ wh: c } = __c.Pf(Rj, c.attrs)),
                  c === "wrap" &&
                    ((d = d.appendChild(document.createElement("div"))),
                    (d.className = "dt4Dlg")),
                  a.render({
                    container: d,
                    text: e.value,
                    qa: void 0,
                    writingMode: 1,
                    cd: "start",
                    Lf: THc(e, c),
                    ob: b,
                  });
            }),
          THc = B6(
            (a, b) => {
              if (b === "wrap") return [];
              a = a.value.stream.ba.split("\n").map((c) => c.length + 1);
              a.pop();
              return a;
            },
            { equals: IHc.structural }
          );
        var UHc, VHc, WHc, dHc;
        new ((UHc = class extends D6 {
          constructor() {
            super(dHc);
            VHc();
          }
        }),
        (() => {
          class a extends (WHc = w6) {
            static G(b) {
              K(b, { wh: s6 });
            }
            get wh() {
              return __c.Pf(Rj, this.props.context.attrs).wh;
            }
            render() {
              var b = this.props.content;
              const c = this.props.context;
              if (b.value.isEmpty) return null;
              b = h6(this.props.tj, {
                content: b,
                ka: c.container.ka,
                col: c.container.column,
                wh: this.wh,
              });
              return this.wh === "wrap"
                ? h6("div", { className: "dt4Dlg", children: b })
                : b;
            }
            constructor(...b) {
              super(...b);
              a.G(this);
            }
          }
          ({
            c: [dHc, VHc],
          } = E6(a, [], [pc], WHc));
        })(),
        UHc)();
        var XHc = class {
          static q4(a, b, c) {
            const d = [a];
            for (; a != null && a !== b; ) (a = c.next(a)) && d.push(a);
            return d;
          }
          static aU(a, b, c) {
            __c.u(a.layout.cols.has(b), "Column not found in sheet");
            __c.u(a.layout.rows.has(c), "Row not found in sheet");
            var d = a.layout.cells.get(c, b);
            const {
              wc: e,
              dc: f,
              Cd: g,
              $c: h,
            } = d?.span || { wc: b, dc: c, Cd: b, $c: c };
            b = a.na(f);
            c = a.na(h) + h.height - b;
            d = a.ta(e);
            a = a.ta(g) + g.width - d;
            return ln({ top: b, left: d, width: a, height: c });
          }
        };
        var lHc = class {
          rs({ size: a, scale: b, qIa: c }) {
            b = c ? Math.max(c, b) : b;
            return a === "large" ? __c.DY * b : __c.d8b * b;
          }
          constructor() {
            this.xDb = B6((a, b, c) => {
              c = c.get();
              const d = b.layout.Gj.Gh(a);
              a = b.layout.Gj.sh(a);
              return (
                c != null &&
                d.count() === (c.rows?.size || 0) &&
                a.count() === (c.columns?.size || 0)
              );
            });
            this.wMa = MHc((a) => new Set(a.get()?.columns || []), {
              equals: __c.km,
            });
            this.zMa = MHc((a) => new Set(a.get()?.rows || []), {
              equals: __c.km,
            });
            this.UAb = B6(
              (a, b, c) => {
                var { cells: d } = c.get() || {};
                if (!d) return new Set();
                var e = this.zMa(c);
                b = b.layout.Gj.sh(a);
                if (e.size > 0) return new Set(b);
                c = this.wMa(c);
                e = new Set();
                for (const f of d) {
                  d = a.layout.cells.get(f.ka, f.column);
                  for (const g of XHc.q4(
                    d ? d.span.wc : f.column,
                    d ? d.span.Cd : f.column,
                    b
                  ))
                    (c.size === 0 || c.has(g)) && e.add(g);
                }
                return e;
              },
              { equals: __c.km }
            );
            this.VAb = B6(
              (a, b, c) => {
                var { cells: d } = c.get() || {};
                if (!d) return new Set();
                var e = this.wMa(c);
                b = b.layout.Gj.Gh(a);
                if (e.size > 0) return new Set(b);
                c = this.zMa(c);
                e = new Set();
                for (const f of d) {
                  d = a.layout.cells.get(f.ka, f.column);
                  for (const g of XHc.q4(
                    d ? d.span.dc : f.ka,
                    d ? d.span.$c : f.ka,
                    b
                  ))
                    (c.size === 0 || c.has(g)) && e.add(g);
                }
                return e;
              },
              { equals: __c.km }
            );
          }
        };
        var YHc,
          ZHc,
          $Hc,
          aIc,
          bIc,
          cIc,
          dIc = parseInt("4px", 10) || 4,
          eIc = parseInt("0.5px", 10) || 0.5,
          fIc = parseInt("1px", 10) || 1,
          gIc = parseInt("0.5px", 10) || 0.5,
          hIc = parseInt("0.5px", 10) || 0.5,
          iIc = parseInt("1px", 10) || 1,
          jIc = parseInt("0.5px", 10) || 0.5,
          n6;
        new ((YHc = class extends D6 {
          constructor() {
            super(n6);
            $Hc();
          }
        }),
        (() => {
          class a extends (aIc = w6) {
            static G(b) {
              K(b, { Dg: s6, eu: s6, tea: s6 });
            }
            get Dg() {
              return this.props.sheet.direction === "rtl";
            }
            get eu() {
              const b = this.props.qs?.get();
              if (b != null && b.length !== 0) return new __c.Pw(b);
            }
            get tea() {
              return this.props.yEa?.()?.get();
            }
            render() {
              return h6(__c.us, {
                Bq: "light",
                light: "light",
                Lt: "light",
                dark: "light",
                children: this.Crb,
              });
            }
            constructor(...b) {
              super(...b);
              this.onMouseMove =
                (n6.G(this),
                A6((c) => {
                  const { onMouseMove: d, sheet: e, zd: f = 1 } = this.props;
                  d?.(c, e, "column", f);
                }));
              this.onMouseLeave = A6((c) => {
                this.props.onMouseLeave?.(c);
              });
              this.onMouseDown = A6((c) => {
                this.props.onMouseDown?.(c);
              });
              this.onTouchStart = A6((c) => {
                this.props.onTouchStart?.(c);
              });
              this.Obb = (c, d, e) => {
                const {
                    sheet: f,
                    jb: g,
                    rs: h,
                    tJ: k,
                    rJ: l,
                    cBb: m,
                    zd: n = 1,
                    be: p = 1,
                  } = this.props,
                  q = { jNbTIg: !this.Dg, gtA7Dw: this.Dg };
                var r = e?.sticky
                  ? this.Dg
                    ? { right: 0 }
                    : { left: 0 }
                  : void 0;
                r = e?.sticky ? this.tea ?? r : void 0;
                let t = 0;
                const w = g.layout.Lg.sh(f),
                  v = w.map((B) => {
                    if (!((c && w.pe(B, c) < 0) || (d && w.pe(B, d) > 0))) {
                      var C = g.$a.ta(f, B);
                      if (C != null) {
                        var D = m?.get()?.get(B);
                        t += B.width;
                        return h6(
                          kIc,
                          {
                            col: B,
                            label:
                              D?.variant === "icon-only"
                                ? void 0
                                : __c.fv(f.rv(B)),
                            gb: D?.icon,
                            Ac: D?.Ac,
                            S0: D?.cursor,
                            ab: D?.ab,
                            rs: h,
                            tJ: k,
                            rJ: l,
                            zd: n,
                            be: p,
                            start: C,
                          },
                          B.id
                        );
                      }
                    }
                  }),
                  x = this.Dg ? { right: t * n } : { left: t * n };
                return i6("div", {
                  style: { height: h(p), width: t * n, ...r },
                  className: j6("Vt2_4w", q, { Tn3nUw: e?.sticky }),
                  onMouseMove: this.onMouseMove,
                  onMouseLeave: this.onMouseLeave,
                  children: [
                    v,
                    e?.sticky &&
                      h6("div", {
                        style: { width: dIc * n, ...x },
                        className: j6("HBvlug", "ru3tFQ", q),
                      }),
                  ],
                });
              };
              this.Crb = (c) => {
                var d = this.props.sheet;
                const e = this.props.jb,
                  f = e.layout.Lg.I9(d),
                  g = { jNbTIg: !this.Dg, gtA7Dw: this.Dg };
                d = e.layout.Lg.sh(d);
                return i6("div", {
                  ref: this.eu?.Xk,
                  onMouseDown: this.onMouseDown,
                  onTouchStart: this.onTouchStart,
                  className: j6("xhBZaw", g, c.className),
                  children: [
                    f && this.Obb(void 0, f, { sticky: !0 }),
                    this.Obb(f ? d.next(f) : void 0),
                  ],
                });
              };
            }
          }
          ({
            c: [n6, $Hc],
          } = E6(a, [], [pc], aIc));
        })(),
        YHc)();
        var o6;
        new ((ZHc = class extends D6 {
          constructor() {
            super(o6);
            bIc();
          }
        }),
        (() => {
          class a extends (cIc = w6) {
            static G(b) {
              K(b, { Dg: s6, eu: s6, tea: s6 });
            }
            get Dg() {
              return this.props.sheet.direction === "rtl";
            }
            get eu() {
              const b = this.props.qs?.get();
              if (b != null && b.length !== 0) return new __c.Pw(b);
            }
            get tea() {
              return this.props.yEa?.()?.get();
            }
            render() {
              return h6(__c.us, {
                Bq: "light",
                light: "light",
                Lt: "light",
                dark: "light",
                children: this.rNb,
              });
            }
            constructor(...b) {
              super(...b);
              this.onMouseMove =
                (o6.G(this),
                A6((c) => {
                  const { onMouseMove: d, sheet: e, be: f = 1 } = this.props;
                  d?.(c, e, "row", f);
                }));
              this.onMouseLeave = A6((c) => {
                this.props.onMouseLeave?.(c);
              });
              this.onMouseDown = A6((c) => {
                this.props.onMouseDown?.(c);
              });
              this.onTouchStart = A6((c) => {
                this.props.onTouchStart?.(c);
              });
              this.Tbb = (c, d, e) => {
                const {
                    sheet: f,
                    jb: g,
                    rs: h,
                    tJ: k,
                    rJ: l,
                    cBb: m,
                    zd: n = 1,
                    be: p = 1,
                  } = this.props,
                  q = { jNbTIg: !this.Dg, gtA7Dw: this.Dg };
                var r = e?.sticky ? { top: 0 } : void 0;
                r = e?.sticky ? this.tea ?? r : void 0;
                let t = 0;
                const w = g.layout.Lg.Gh(f),
                  v = w.map((x) => {
                    if (!((c && w.pe(x, c) < 0) || (d && w.pe(x, d) > 0))) {
                      var B = g.$a.na(f, x);
                      if (B != null) {
                        var C = m?.get()?.get(x);
                        t += x.height;
                        var D =
                          C?.variant === "icon-only"
                            ? void 0
                            : `${f.lw(x) + 1}`;
                        return h6(
                          lIc,
                          {
                            ka: x,
                            label: D,
                            gb: C?.icon,
                            Ac: C?.Ac,
                            S0: C?.cursor,
                            ab: C?.ab,
                            tJ: k,
                            rJ: l,
                            rs: h,
                            zd: n,
                            be: p,
                            start: B,
                          },
                          x.id
                        );
                      }
                    }
                  });
                return i6("div", {
                  style: { height: t * p, width: h(n), ...r },
                  className: j6("_93roJg", q, { Tn3nUw: e?.sticky }),
                  onMouseMove: this.onMouseMove,
                  onMouseLeave: this.onMouseLeave,
                  children: [
                    v,
                    e?.sticky &&
                      h6("div", {
                        style: { height: dIc * p },
                        className: j6("HBvlug", "koz2Hg"),
                      }),
                  ],
                });
              };
              this.rNb = (c) => {
                var d = this.props.sheet;
                const e = this.props.jb,
                  f = e.layout.Lg.J9(d),
                  g = { jNbTIg: !this.Dg, gtA7Dw: this.Dg };
                d = e.layout.Lg.Gh(d);
                return i6("div", {
                  ref: this.eu?.Xk,
                  onMouseDown: this.onMouseDown,
                  onTouchStart: this.onTouchStart,
                  className: j6("An9VeA", g, c.className),
                  children: [
                    f && this.Tbb(void 0, f, { sticky: !0 }),
                    this.Tbb(f ? d.next(f) : void 0),
                  ],
                });
              };
            }
          }
          ({
            c: [o6, bIc],
          } = E6(a, [], [pc], cIc));
        })(),
        ZHc)();
        var kIc = l6((a) => {
            const b = a.label,
              c = a.gb,
              d = a.Ac,
              e = a.S0,
              f = a.ab,
              g = a.col,
              h = a.tJ,
              k = a.rJ,
              l = a.rs,
              m = a.zd,
              n = a.be,
              p = l(n),
              q = C6(() => h(g)),
              r = C6(() => k(g));
            return h6("div", {
              className: j6("_83Rssw", "d2uLIA", gHc(q), iHc(r)),
              style: {
                width: g.width * m,
                height: p,
                borderInlineWidth: `${eIc * m}px`,
                borderBlockStartWidth: r === "none" ? `${fIc * m}px` : void 0,
                borderBlockEndWidth: `${gIc * m}px`,
                transform: `translateX(${a.start * m}px)`,
              },
              children: h6(hHc, {
                label: b,
                gb: c,
                Ac: d,
                S0: e,
                ab: f,
                width: g.width,
                height: l(1),
                scale: n,
                MWa: q,
              }),
            });
          }),
          lIc = l6((a) => {
            const b = a.label,
              c = a.gb,
              d = a.Ac,
              e = a.S0,
              f = a.ab,
              g = a.ka,
              h = a.rs,
              k = a.tJ,
              l = a.rJ,
              m = a.zd,
              n = a.be,
              p = h(m),
              q = C6(() => k(g)),
              r = C6(() => l(g));
            return h6("div", {
              className: j6("_83Rssw", "JhBzyw", gHc(q), iHc(r)),
              style: {
                width: p,
                height: g.height * n,
                borderBlockWidth: `${hIc * n}px`,
                borderInlineStartWidth: r === "none" ? `${iIc * n}px` : void 0,
                borderInlineEndWidth: `${jIc * n}px`,
                transform: `translateY(${a.start * n}px)`,
              },
              children: h6(hHc, {
                label: b,
                gb: c,
                Ac: d,
                S0: e,
                ab: f,
                width: h(1),
                height: g.height,
                scale: m,
                MWa: q,
              }),
            });
          });
        var mIc =
          '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><circle stroke="currentColor" cx="6" cy="6" r="5.5"/></svg>';
        var nIc =
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle stroke="currentColor" cx="12" cy="12" r="9.25" stroke-width="1.5"/></svg>';
        var jHc = __c.LU({ iq: mIc, medium: nIc });
        var oIc, pIc, qIc, p6;
        new ((oIc = class extends D6 {
          constructor() {
            super(p6);
            pIc();
          }
        }),
        (() => {
          class a extends (qIc = w6) {
            static G(b) {
              K(b, { wg: s6.struct });
            }
            render() {
              const b = this.props.element;
              return h6(this.props.vt, {
                sheet: b.C.config,
                container: b,
                Vh: this.Vh,
                Kha: "visible",
                qs: this.props.qs,
                qw: this.props.qw,
                Jx: this.props.Jx,
                Lx: this.props.Lx,
                ea: this.props.ea,
                wg: this.wg,
                tj: this.props.tj,
                eM: void 0,
              });
            }
            get wg() {
              return __c.jm(this.props.element.C.Ya, this.props.Cf);
            }
            constructor(...b) {
              super(...b);
              this.Vh =
                (p6.G(this),
                s6(() => {
                  const c = this.props.element.C.config;
                  return __c.fn(0, 0, c.width, c.height);
                }));
            }
          }
          ({
            c: [p6, pIc],
          } = E6(a, [], [pc], qIc));
        })(),
        oIc)();
        var rIc = class {
          constructor() {
            this.psa = new WeakMap();
            this.Ozb = (a) => this.psa.get(a);
            this.Heb = (a, b) => {
              this.psa.set(a, b);
            };
            this.erb = (a, b) => {
              const c = this.psa.get(a);
              c && c.ia === b.ia && c.Kb === b.Kb && this.psa.delete(a);
            };
          }
        };
        var sIc = parseInt("4px", 10) || 4,
          tIc = l6(
            ({ sheet: a, jb: b, Vh: c, ea: d, range: e, Rz: f, Sz: g }) => {
              if (e != null && (f || g)) {
                d = d?.get() ?? 1;
                c = c.get();
                var h = a.direction === "rtl",
                  k = { ZJ0G6w: !h, dOI_jA: h };
                a = ZB(
                  b.$a,
                  a,
                  { ka: e.dc, column: e.wc },
                  { ka: e.$c, column: e.Cd }
                )?.sb();
                if (a != null) {
                  if (f && g)
                    return h6("div", {
                      style: {
                        top: (a.top + a.height) * d,
                        width: a.width * d,
                        height: sIc * d,
                      },
                      className: j6("aX8dhQ", "VGcLng"),
                    });
                  if (f)
                    return (
                      (f = a.left + a.width),
                      h6("div", {
                        style: {
                          width: sIc * d,
                          height: c.height * d,
                          ...(h ? { right: f * d } : { left: f * d }),
                        },
                        className: j6("aX8dhQ", "gl1RPg", k),
                      })
                    );
                  if (g)
                    return h6("div", {
                      style: {
                        top: (a.top + a.height) * d,
                        width: c.width * d,
                        height: sIc * d,
                      },
                      className: j6("aX8dhQ", "VGcLng"),
                    });
                }
              }
            }
          );
        var F6 = ({ sheet: a, jb: b, range: c, Vh: d, ea: e, children: f }) => {
            const g = YGc();
            oHc({ sheet: a, jb: b, Vh: d, ea: e, range: c, Md: g });
            return h6("div", {
              ref: g,
              className: j6(
                "nstn2A",
                a.direction === "rtl" ? "NgnL2Q" : "f8jAGQ"
              ),
              children: f,
            });
          },
          uIc = ({ sheet: a, jb: b, range: c, Vh: d, ea: e, children: f }) => {
            const g = YGc();
            oHc({ sheet: a, jb: b, Vh: d, ea: e, range: c, Md: g });
            a = a.direction === "rtl" ? "NgnL2Q" : "f8jAGQ";
            return h6("div", {
              className: j6("nstn2A", a, "_9sodyg"),
              children: h6("div", {
                ref: g,
                className: j6("nstn2A", a),
                children: f,
              }),
            });
          };
        var qHc = l6(({ sheet: a, children: b, bH: c }) => {
            const d = m6(
                (f) => {
                  c.vNa(a, f);
                },
                [c, a]
              ),
              e = m6(
                (f) => {
                  f != null ? c.cH.set(a, f) : c.cH.delete(a);
                },
                [c, a]
              );
            return h6(__c.w5b, {
              direction: a.config.direction === "rtl" ? "rtl" : "ltr",
              onScroll: d,
              ow: e,
              children: b,
            });
          }),
          pHc = class {
            vNa(a, b) {
              this.onScroll && this.onScroll(a);
              this.yda.set(a, b);
            }
            constructor(a) {
              this.onScroll = a;
              this.cH = new WeakMap();
              this.yda = z6.map(new Map(), { deep: !1 });
              this.scrollTo = A6((b, c) => {
                this.cH.get(b)?.scrollTo({ left: Math.floor(c) });
              });
            }
          };
        var tHc = l6((a) => {
          const b = a.item,
            c = a.qs,
            d = a.qw,
            e = a.Rg,
            f = a.measureRef,
            g = a.ea,
            h = a.T3a,
            k = a.Kb,
            l = a.Jx,
            m = a.Lx,
            n = a.vt,
            p = a.sR,
            q = a.tj,
            r = a.Cf,
            t = a.jb,
            w = a.bH;
          a = k6(() => __c.jm(b.Ya, r), [b, r]);
          const v = k6(
              () =>
                s6(() => {
                  const F = b.config;
                  return __c.fn(0, 0, F.width, F.height);
                }),
              [b]
            ),
            x = k6(
              () =>
                l6(({ sheet: F, range: L, Rz: M, Sz: N }) =>
                  h6(F6, {
                    sheet: F,
                    jb: t,
                    range: L,
                    Vh: v,
                    ea: g,
                    children: h6(tIc, {
                      sheet: F,
                      jb: t,
                      Vh: v,
                      ea: g,
                      range: L,
                      Rz: M,
                      Sz: N,
                    }),
                  })
                ),
              [g, v, t]
            ),
            B = __c.Gza(b.config),
            C = g.get(),
            D = Math.min(B.width * C, k.width);
          q6(
            () =>
              r6(() => {
                var F = b.config.view.freeze.xI
                  ? b.config.layout.Te.get(b.config.view.freeze.xI)
                  : void 0;
                if (F != null)
                  if (b.config.ta(F) + F.width > D) {
                    if ((F = w.cH.get(b))) F.style.overflowX = "hidden";
                  } else if ((F = w.cH.get(b))) F.style.overflowX = "scroll";
              }),
            [b, k.width, w, C, D]
          );
          return h6("div", {
            ref: f,
            className: "E8r86A",
            style: { width: D },
            children: h6(p, {
              sheet: b,
              children: h6("div", {
                ref: h,
                className: "cXTiJA",
                style: { width: B.width * C, height: B.height * C },
                children: h6("div", {
                  className: "W1ir5A",
                  children: h6(n, {
                    container: e.hk(b),
                    sheet: b.config,
                    Vh: v,
                    Kha: "visible",
                    qs: c,
                    qw: d,
                    ea: g,
                    Jx: l,
                    Lx: m,
                    wg: a,
                    tj: q,
                    eM: x,
                  }),
                }),
              }),
            }),
          });
        });
        var vIc = l6(({ page: a, jb: b, range: c, PG: d }) => {
          var e =
            c != null &&
            c.wc != null &&
            c.dc != null &&
            c.Cd != null &&
            c.$c != null
              ? ZB(
                  b.$a,
                  a.sheet,
                  { ka: c.dc, column: c.wc },
                  { ka: c.$c, column: c.Cd }
                )
              : void 0;
          return h6("div", {
            className: "Gi9pfA",
            children: a.elements.map((f, g) =>
              e == null ? d(f, g) : __c.jn(ln(f)).xs(e) && d(f, g)
            ),
          });
        });
        var wIc = new __c.qV(),
          xIc = (a) => __c.DY * a,
          yIc = () => "primary-default",
          zIc = () => "none",
          vHc = l6(
            ({
              container: a,
              qs: b,
              qw: c,
              Jx: d,
              Lx: e,
              g$: f,
              ea: g,
              viewport: h,
              jb: k,
              BPb: l,
              vt: m,
              tj: n,
              PG: p,
              hra: q,
              sYb: r,
              XWb: t,
              WWb: w,
            }) => {
              const v = a.page,
                x = k6(
                  () =>
                    s6(() => {
                      {
                        var C = k.$a;
                        var D = v.sheet,
                          F = C.WA.Gj.Gh(D),
                          L = C.WA.Gj.sh(D);
                        const M = F.first(),
                          N = L.first();
                        F = F.last();
                        L = L.last();
                        C =
                          M && N && F && L
                            ? ZB(
                                C,
                                D,
                                { ka: M, column: N },
                                { ka: F, column: L }
                              )
                            : void 0;
                      }
                      return C ?? __c.fn(0, 0, 0, 0);
                    }),
                  [v, k]
                ),
                B = k6(
                  () =>
                    l6(({ sheet: C, range: D, Rz: F, Sz: L }) =>
                      i6(EHc, {
                        children: [
                          h6(F6, {
                            sheet: v.sheet,
                            jb: k,
                            range: D,
                            Vh: x,
                            ea: g,
                            children: h6(tIc, {
                              sheet: C,
                              jb: k,
                              Vh: x,
                              ea: g,
                              range: D,
                              Rz: F,
                              Sz: L,
                            }),
                          }),
                          i6(uIc, {
                            sheet: v.sheet,
                            jb: k,
                            range: D,
                            Vh: x,
                            ea: g,
                            children: [
                              r && h6(r, {}),
                              p && h6(vIc, { page: v, jb: k, PG: p, range: D }),
                              w && h6(w, {}),
                              q && q(),
                            ],
                          }),
                          t &&
                            D &&
                            h6(F6, {
                              sheet: v.sheet,
                              jb: k,
                              range: D,
                              Vh: x,
                              ea: g,
                              children: h6(t, { range: D }),
                            }),
                        ],
                      })
                    ),
                  [v, k, x, g, r, p, w, q, t]
                );
              return l
                ? h6(AIc, {
                    container: a,
                    Vh: x,
                    viewport: h,
                    ea: g,
                    qs: b,
                    qw: c,
                    Jx: d,
                    Lx: e,
                    vt: m,
                    tj: n,
                    eM: B,
                    jb: k,
                  })
                : h6(m, {
                    sheet: v.sheet,
                    container: a,
                    Vh: x,
                    Kha: "hidden",
                    qs: b,
                    qw: c,
                    Jx: d,
                    Lx: e,
                    g$: f,
                    ea: g,
                    viewport: h,
                    tj: n,
                    eM: B,
                  });
            }
          ),
          AIc = l6((a) => {
            const b = a.container,
              c = a.Vh,
              d = a.ea,
              e = a.viewport,
              f = a.qs,
              g = a.qw,
              h = a.Jx,
              k = a.Lx,
              l = a.vt,
              m = a.tj,
              n = a.eM;
            a = a.jb;
            const p = b.page,
              q = p.sheet.direction === "rtl",
              r = x6(null),
              t = x6(null),
              w = x6(null);
            q6(() => {
              const D = G6({
                sheet: p.sheet,
                $sa: !0,
                ata: !0,
                ea: d,
                viewport: e,
              });
              return t6(
                () => D?.get(),
                (F) => {
                  const L = r.current;
                  if (F && L) {
                    var M = p.sheet.direction === "rtl";
                    L.style.position = F.position ?? "sticky";
                    L.style.top = F.top ?? "0px";
                    M
                      ? (L.style.right = F.right ?? "0px")
                      : (L.style.left = F.left ?? "0px");
                    L.style.transform = F.transform ?? "";
                  }
                }
              );
            }, [p.sheet, d, e]);
            q6(() => {
              const D = G6({
                sheet: p.sheet,
                $sa: !1,
                ata: !0,
                ea: d,
                viewport: e,
              });
              return t6(
                () => D?.get(),
                (F) => {
                  const L = w.current;
                  F &&
                    L &&
                    ((L.style.position = F.position ?? "sticky"),
                    (L.style.top = F.top ?? "0px"),
                    (L.style.transform = F.transform ?? ""));
                }
              );
            }, [p.sheet, d, e]);
            q6(() => {
              const D = G6({
                sheet: p.sheet,
                $sa: !0,
                ata: !1,
                ea: d,
                viewport: e,
              });
              return t6(
                () => D?.get(),
                (F) => {
                  const L = t.current;
                  if (F && L) {
                    var M = p.sheet.direction === "rtl";
                    L.style.position = F.position ?? "sticky";
                    M
                      ? (L.style.right = F.right ?? "0px")
                      : (L.style.left = F.left ?? "0px");
                    L.style.transform = F.transform ?? "";
                  }
                }
              );
            }, [p.sheet, d, e]);
            const v = m6(
                (D, F, L) =>
                  G6({ sheet: D, $sa: F, ata: L, ea: d, viewport: e }),
                [d, e]
              ),
              x = k6(
                () => (v ? () => v(p.sheet, !0, !1) : void 0),
                [v, p.sheet]
              ),
              B = k6(
                () => (v ? () => v(p.sheet, !1, !0) : void 0),
                [v, p.sheet]
              ),
              C = d?.get() ?? 1;
            return i6("div", {
              className: j6("OsKKIQ", "cbOp6Q"),
              children: [
                h6("div", {
                  className: "VDFv_A",
                  children: h6(l, {
                    sheet: p.sheet,
                    container: b,
                    Vh: c,
                    Kha: "hidden",
                    qs: f,
                    qw: g,
                    Jx: h,
                    Lx: k,
                    g$: v,
                    ea: d,
                    viewport: e,
                    tj: m,
                    eM: n,
                  }),
                }),
                h6("div", {
                  ref: r,
                  className: "_688KWg",
                  children: h6(kHc, { Dg: q, J2a: !1, rs: xIc, scale: C }),
                }),
                h6("div", {
                  ref: w,
                  className: "m0cT1w",
                  children: h6(n6, {
                    sheet: p.sheet,
                    zd: C,
                    be: C,
                    rs: xIc,
                    tJ: yIc,
                    rJ: zIc,
                    oK: wIc,
                    yEa: x,
                    jb: a,
                  }),
                }),
                h6("div", {
                  ref: t,
                  className: "zm537g",
                  children: h6(o6, {
                    sheet: p.sheet,
                    zd: C,
                    be: C,
                    rs: xIc,
                    tJ: yIc,
                    rJ: zIc,
                    oK: wIc,
                    yEa: B,
                    jb: a,
                  }),
                }),
              ],
            });
          }),
          G6 = ({ sheet: a, $sa: b, ata: c, ea: d, viewport: e }) =>
            s6(() => {
              var f = e?.get().sb();
              const g = d?.get() ?? 1;
              if (!f) return {};
              const h = {};
              f = new Mm(f.left, f.top);
              const k = a.direction === "rtl";
              h.position = "relative";
              c && (h.top = "0px");
              b && (k ? (h.right = "0px") : (h.left = "0px"));
              h.transform = `translate(${b ? f.x * g : 0}px, ${
                c ? f.y * g : 0
              }px)`;
              return h;
            });
        var BHc = class {
            constructor(a, b) {
              this.Gm = a;
              this.jb = b;
              this.Cqb = __c.DV;
              this.ozb = B6((c, d, e, f) => {
                e = e.get();
                const g = new WeakMap();
                for (let p = 0; p < e.length; p++) {
                  var h = e[p],
                    k = this.fzb(c, d, h);
                  if (k) {
                    switch (k) {
                      case "start":
                      case "justify":
                        var l = e[p + 1];
                        if (l == null || !$B(c, this.jb, d, l)) continue;
                        break;
                      case "center":
                        l = e[p + 1];
                        if (l == null || !$B(c, this.jb, d, l)) continue;
                        l = e[p - 1];
                        if (l == null || !$B(c, this.jb, d, l)) continue;
                        break;
                      case "end":
                        l = e[p - 1];
                        if (l == null || !$B(c, this.jb, d, l)) continue;
                        break;
                      default:
                        throw new A(k);
                    }
                    if ((l = f(d, h))) {
                      var m = l.width + (k === "center" ? 0 : this.Cqb);
                      if (!(h.width > m)) {
                        switch (k) {
                          case "start":
                          case "justify":
                            k = this.jb.$a.ta(c, h);
                            if (k == null) continue;
                            l = k + m;
                            break;
                          case "center":
                            k = this.jb.$a.ta(c, h);
                            if (k == null) continue;
                            l = k + h.width / 2;
                            k = l - m / 2;
                            l += m / 2;
                            break;
                          case "end":
                            k = this.jb.$a.ta(c, h);
                            if (k == null) continue;
                            l = k + h.width;
                            k = l - m;
                            break;
                          default:
                            throw new A(k);
                        }
                        for (m = e.indexOf(h); m >= 0; m--) {
                          var n = e[m];
                          const q = this.jb.$a.ta(c, n),
                            r = m - 1 < 0 || $B(c, this.jb, d, e[m - 1]);
                          if (
                            (n === h || $B(c, this.jb, d, n)) &&
                            q != null &&
                            k < q &&
                            q < l &&
                            r
                          )
                            g.set(n, 1);
                          else break;
                        }
                        for (h = e.indexOf(h) + 1; h < e.length; h++)
                          if (
                            ((m = e[h]),
                            (n = this.jb.$a.ta(c, m)),
                            $B(c, this.jb, d, m) && n != null && k < n && n < l)
                          )
                            g.set(m, 1);
                          else break;
                      }
                    }
                  }
                }
                return g;
              });
              this.fzb = (c, d, e) => {
                const f = c.layout.cells.get(d, e);
                if (
                  f &&
                  (f.ref.content.ref || f.ref.Ja.ref) &&
                  f.span.dc === f.span.$c &&
                  f.span.wc === f.span.Cd
                ) {
                  var g = this.Gm.Po(c, d, e);
                  c = this.Gm.sEa(c, d, e, BIc);
                  var { wh: h, textAlign: k } = __c.Pf(Rj, c);
                  if (h === "overflow")
                    return __c.XPa(
                      k,
                      f.ref.content.ref?.type,
                      f.ref.Ja.ref?.type,
                      g ? () => g.Ik.type : void 0
                    );
                }
              };
            }
          },
          BIc = __c.Df({ wh: void 0, textAlign: void 0 });
        var CIc = l6(function (a) {
          const b = a.sheet;
          var c = a.jb,
            d = a.OX;
          const e = a.lVb,
            f = a.ea,
            g = a.fGa,
            h = a.Vyb,
            k = a.overflow,
            l = a.Vh,
            m = YGc();
          HHc(
            () =>
              r6(() => {
                const v = z(m.current),
                  x = f?.get() ?? 1,
                  { width: B, height: C } = l.get();
                v.style.width = `${B * x}px`;
                v.style.height = `${C * x}px`;
              }),
            [m, f, l]
          );
          const n = m6((v) => g.ozb(b, v, e, h), [g, b, e, h]);
          a = m6((v, x) => n(v)?.get(x) ?? 0, [n]);
          const p = c.layout.Gj.Gh(b),
            q = c.layout.Gj.sh(b),
            r = c.layout.Lg.Gh(b);
          c = c.layout.Lg.sh(b);
          d = WGc(b, p, q, r, c, d, e, a);
          const { width: t, height: w } = l.get();
          c = b.direction === "rtl";
          return h6("svg", {
            ref: m,
            role: "presentation",
            className: j6("c6a1eQ", {
              H_CtIQ: !c,
              _8_56PQ: c,
              _3NnFzw: k === "visible",
              JMH1ng: k === "hidden",
            }),
            viewBox: `0 0 ${t} ${w}`,
            strokeLinecap: "butt",
            strokeLinejoin: "miter",
            children: d.map(({ lines: v, color: x, weight: B, Um: C, Vm: D }) =>
              h6(
                "path",
                {
                  stroke: x,
                  strokeDasharray: C,
                  strokeDashoffset: D,
                  strokeWidth: B,
                  d: v
                    .map(
                      ({ p1: F, p2: L }) => `M ${F.x} ${F.y} L ${L.x} ${L.y}`
                    )
                    .join(" "),
                },
                `${x}-${B}-${C}-${D}`
              )
            ),
          });
        });
        var DIc;
        DIc = Symbol.iterator;
        var EIc = class {
          get size() {
            return this.Jsa;
          }
          get([a, b]) {
            return (a = this.VJ.get(a)) ? a.get(b) : void 0;
          }
          has([a, b]) {
            a = this.VJ.get(a);
            return a == null ? !1 : a.has(b);
          }
          set([a, b], c) {
            let d = this.VJ.get(a);
            d == null && ((d = new Map()), this.VJ.set(a, d));
            d.set(b, c);
            this.Jsa++;
            return this;
          }
          clear() {
            this.VJ.clear();
            this.Jsa = 0;
          }
          delete([a, b]) {
            const c = this.VJ.get(a);
            if (c == null || !c.delete(b)) return !1;
            this.Jsa--;
            c.size === 0 && this.VJ.delete(a);
            return !0;
          }
          forEach(a) {
            for (const [b, c] of this.VJ) for (const [d, e] of c) a([b, d], e);
          }
          *[DIc]() {
            for (const [a, b] of this.VJ)
              for (const [c, d] of b) yield [[a, c], d];
          }
          constructor() {
            this.Jsa = 0;
            this.VJ = new Map();
          }
        };
        var FIc,
          GIc,
          HIc,
          IIc,
          JIc,
          KIc,
          LIc,
          MIc,
          OIc = class extends w6 {
            render() {
              const { Ala: a, d$: b, ...c } = this.props,
                d = this.props.sheet;
              return i6("div", {
                ref: this.afb,
                className: j6(
                  "ZTz_iA",
                  d.direction === "ltr" ? "TA4X7w" : "WvuqMw"
                ),
                children: [
                  a?.$Ua &&
                    h6(H6, {
                      ...c,
                      sheet: d,
                      range: a.$Ua.range,
                      Rz: !0,
                      Sz: !0,
                      className: "_0C8M3w",
                      dw: this.dw,
                    }),
                  a?.zjb &&
                    h6(H6, {
                      ...c,
                      sheet: d,
                      range: a.zjb.range,
                      Rz: !1,
                      Sz: !0,
                      className: "_7n44yg",
                      dw: this.dw,
                    }),
                  a?.M2a &&
                    h6(H6, {
                      ...c,
                      sheet: d,
                      range: a.M2a.range,
                      Rz: !0,
                      Sz: !1,
                      className: "fF5r6w",
                      dw: this.dw,
                    }),
                  a?.xib &&
                    h6(H6, {
                      ...c,
                      sheet: d,
                      range: a.xib.range,
                      Rz: !1,
                      Sz: !1,
                      className: "llILYw",
                      dw: this.dw,
                    }),
                  h6(this.rmb, {}),
                ],
              });
            }
            componentDidMount() {
              const a = r6(() => {
                var b = this.props,
                  c = b.ea;
                b = b.Vh;
                const d = this.afb.current;
                if (d) {
                  c = c ? c.get() : 1;
                  const { width: e, height: f } = b.get();
                  d.style.width = `${e * c}px`;
                  d.style.height = `${f * c}px`;
                }
              });
              __c.fc(this, [a]);
            }
            constructor(...a) {
              super(...a);
              this.afb = Av();
              this.dw = new NIc();
              this.rmb = l6(() => {
                const b = this.props.d$;
                var c = this.props.D0,
                  d = this.props.sw;
                const e = this.props.container,
                  f = this.props.sheet;
                var g = this.props.jb,
                  h = this.props.ea;
                const k = f.layout.rows.first(),
                  l = f.layout.cols.first();
                if (!b || !k || !l) return null;
                const m = k6(() => b?.(e, f, k, l), [b, e, f, k, l])?.get();
                if (!m) return null;
                h = h.get();
                const n = g.$a.na(f, k);
                g = g.$a.ta(f, l);
                if (n == null || g == null) return null;
                const p = c?.();
                c = p?.fontSize ? p.fontSize * h : void 0;
                d = p?.fontFamily ? d?.z3(p.fontFamily) : void 0;
                return h6("div", {
                  className: "_6eq__A",
                  style: {
                    top: n * h + h,
                    left: g * h + h,
                    height: k.height * h - h * 2,
                    paddingLeft: `${__c.DV * h}px`,
                    fontSize: c,
                    fontFamily: d,
                  },
                  children: m,
                });
              });
            }
          };
        ({
          c: [MIc, HIc],
        } = E6(OIc, [], [pc], w6));
        HIc();
        var H6;
        new ((FIc = class extends D6 {
          constructor() {
            super(H6);
            IIc();
          }
        }),
        (() => {
          class a extends (JIc = w6) {
            static G(b) {
              K(b, { LNa: s6, bounds: s6 });
            }
            get LNa() {
              const b = this.props.viewport,
                c = this.props.Rz,
                d = this.props.Sz;
              return b == null || (!c && !d)
                ? b
                : s6(() => {
                    const e = b.get().sb();
                    return ln({
                      top: d ? 0 : e.top,
                      left: c ? 0 : e.left,
                      width: e.width,
                      height: e.height,
                    });
                  });
            }
            render() {
              const b = this.props.sheet,
                c = this.props.Vh,
                d = this.props.container,
                e = this.props.range,
                f = this.props.eM,
                g = this.props.Rz,
                h = this.props.Sz;
              return i6("div", {
                ref: this.lKa,
                className: j6("i0YQww", this.props.className),
                children: [
                  h6("div", {
                    ref: this.P$a,
                    className: "vUKoKg",
                    children: h6("div", {
                      ref: this.Q$a,
                      children: h6(I6, {
                        sheet: b,
                        container: d,
                        Vh: c,
                        bounds: e,
                        qs: this.props.qs,
                        qw: this.props.qw,
                        JH: this.props.JH,
                        tj: this.props.tj,
                        T7: this.props.T7,
                        jb: this.props.jb,
                        ea: this.props.ea,
                        OX: this.OX,
                        Ufa: this.Ufa,
                        TZ: this.TZ,
                        D0: this.props.D0,
                        dw: this.props.dw,
                      }),
                    }),
                  }),
                  h6(this.dwa, {}),
                  f && h6(f, { sheet: b, range: e, Rz: g, Sz: h }),
                ],
              });
            }
            componentDidMount() {
              const b = r6(() => {
                  var h = this.props,
                    k = h.ea,
                    l = h.sheet,
                    m = h.Vh,
                    n = h.jb,
                    p = this.lKa.current;
                  const q = this.P$a.current;
                  h = this.Q$a.current;
                  var r = this.bounds,
                    t = r.wc;
                  const w = r.Cd,
                    v = r.dc;
                  r = r.$c;
                  k = k ? k.get() : 1;
                  const { width: x, height: B } = m.get();
                  n = (m =
                    v && t && r && w
                      ? ZB(
                          n.$a,
                          l,
                          { ka: v, column: t },
                          { ka: r, column: w }
                        )?.sb()
                      : void 0)
                    ? m.width
                    : x;
                  t = m ? m.height : B;
                  p &&
                    ((p.style.width = `${n * k}px`),
                    (p.style.height = `${t * k}px`));
                  q &&
                    ((q.style.width = `${n * k}px`),
                    (q.style.height = `${t * k}px`));
                  l = l.direction === "rtl";
                  l = m ? m.left * k * (l ? 1 : -1) : 0;
                  p = m ? -m.top * k : 0;
                  h && (h.style.transform = `translate(${l}px, ${p}px)`);
                }),
                c = this.props.sheet;
              var d = this.props.g$;
              const e = this.props.Rz,
                f = this.props.Sz,
                g = e || f ? d?.(c, e, f) : void 0;
              d = r6(() => {
                const h = this.lKa.current;
                if (h != null) {
                  var k = e || f ? "sticky" : "relative",
                    l = f ? "0px" : "unset",
                    m = e ? "0px" : "unset",
                    n = e ? "0px" : "unset",
                    p = c.direction === "rtl";
                  if (g == null)
                    (h.style.position = k),
                      (h.style.top = l),
                      (h.style.left = p ? "unset" : m),
                      (h.style.right = p ? n : "unset");
                  else {
                    const q = g.get();
                    h.style.position = q.position ?? k;
                    h.style.top = q.top ?? l;
                    h.style.left = p ? "unset" : q.left ?? m;
                    h.style.right = p ? q.right ?? n : "unset";
                    h.style.transform = q.transform ?? "unset";
                  }
                }
              });
              __c.fc(this, [b, d]);
            }
            get bounds() {
              var b = this.props.sheet,
                c = this.props.jb,
                d = this.props.range;
              const e = c.layout.Gj.Gh(b);
              b = c.layout.Gj.sh(b);
              if (b.empty || e.empty)
                return { wc: void 0, Cd: void 0, dc: void 0, $c: void 0 };
              c = d.wc;
              const f = d.Cd,
                g = d.dc;
              d = d.$c;
              const h = b.first(),
                k = e.first(),
                l = b.last(),
                m = e.last();
              return {
                wc: c ? (b.has(c) ? c : void 0) : h,
                Cd: f ? (b.has(f) ? f : void 0) : l,
                dc: g ? (e.has(g) ? g : void 0) : k,
                $c: d ? (e.has(d) ? d : void 0) : m,
              };
            }
            constructor(...b) {
              super(...b);
              this.lKa = (H6.G(this), Av());
              this.P$a = Av();
              this.Q$a = Av();
              this.TZ = new PIc();
              this.mVb = s6(
                () =>
                  [...this.OX.get().keys()].sort((c, d) =>
                    this.props.jb.layout.Lg.Gh(this.props.sheet).pe(c, d)
                  ),
                { equals: __c.lm() }
              );
              this.kVb = s6(
                () =>
                  [...this.Ufa.get().keys()].sort((c, d) =>
                    this.props.jb.layout.Lg.sh(this.props.sheet).pe(c, d)
                  ),
                { equals: __c.lm() }
              );
              this.dwa = l6(() =>
                h6(this.props.Mmb, {
                  OX: this.mVb,
                  lVb: this.kVb,
                  Vyb: this.TZ.W9,
                  range: this.props.range,
                })
              );
              this.OX = s6(
                () => {
                  const c = this.props.sheet;
                  var d = this.props.ea;
                  const e = this.props.jb;
                  var f = this.LNa?.get();
                  if (f && (f.height <= 0 || f.width <= 0)) return new Map();
                  const g = this.bounds;
                  d = d.get();
                  var h = 50 * d,
                    k =
                      !f && g.dc && g.wc && g.$c && g.Cd
                        ? ZB(
                            e.$a,
                            c,
                            { ka: g.dc, column: g.wc },
                            { ka: g.$c, column: g.Cd }
                          )?.sb()
                        : void 0;
                  const l = f ? f.va.y - h : k?.top ?? 0;
                  f = f ? f.br.y + h : k?.height ?? 0;
                  h = new Map();
                  k = e.layout.Gj.Gh(c);
                  for (
                    let m = g.dc;
                    m != null && g.$c != null && k.pe(m, g.$c) <= 0;
                    m = k.next(m)
                  ) {
                    const n = e.$a.na(c, m);
                    if (n != null && !(n + m.height < l)) {
                      if (n > f) break;
                      h.set(m, n * d);
                    }
                  }
                  return h;
                },
                { equals: IHc.shallow }
              );
              this.Ufa = s6(
                () => {
                  const c = this.props.sheet;
                  var d = this.props.ea;
                  const e = this.props.jb;
                  var f = this.LNa?.get();
                  if (f && (f.height <= 0 || f.width <= 0)) return new Map();
                  const g = this.bounds;
                  d = d.get();
                  var h = 50 * d,
                    k =
                      !f && g.dc && g.wc && g.$c && g.Cd
                        ? ZB(
                            e.$a,
                            c,
                            { ka: g.dc, column: g.wc },
                            { ka: g.$c, column: g.Cd }
                          )?.sb()
                        : void 0;
                  const l = f ? f.va.x - h : k?.left ?? 0;
                  f = f ? f.br.x + h : k?.width ?? 0;
                  h = new Map();
                  k = e.layout.Gj.sh(c);
                  for (
                    let m = g.wc;
                    m != null && g.Cd != null && k.pe(m, g.Cd) <= 0;
                    m = k.next(m)
                  ) {
                    const n = e.$a.ta(c, m);
                    if (n != null && !(n + m.width < l)) {
                      if (n > f) break;
                      h.set(m, n * d);
                    }
                  }
                  return h;
                },
                { equals: IHc.shallow }
              );
            }
          }
          ({
            c: [H6, IIc],
          } = E6(a, [], [pc], JIc));
        })(),
        FIc)();
        var PIc = class {
            constructor() {
              this.cells = new EIc();
              this.uLa = (a, b, c) => {
                let d = this.cells.get([a, b]);
                d == null &&
                  ((d = z6.box(void 0, { deep: !1 })),
                  this.cells.set([a, b], d));
                d.set(c);
                return () => {
                  const e = this.cells.get([a, b]);
                  e === d && (e.set(void 0), this.cells.delete([a, b]));
                };
              };
              this.W9 = (a, b) => {
                let c = this.cells.get([a, b]);
                c == null &&
                  ((c = z6.box(void 0, { deep: !1 })),
                  this.cells.set([a, b], c));
                return c.get()?.hAa;
              };
            }
          },
          I6;
        new ((GIc = class extends D6 {
          constructor() {
            super(I6);
            KIc();
          }
        }),
        (() => {
          class a extends (LIc = w6) {
            static G(b) {
              K(b, { aR: z6.shallow, eu: s6, yUa: A6, hja: A6.bound, jWa: s6 });
            }
            get eu() {
              const b = this.props.qs?.get();
              if (b != null && b.length !== 0) return new __c.Pw(b);
            }
            render() {
              return i6("div", {
                onMouseDown: this.props.qw?.onMouseDown,
                onTouchStart: this.props.qw?.onTouchStart,
                ref: NHc(this.Md, this.eu?.Xk),
                children: [
                  h6("div", { ref: this.iza, className: "_5YlOqQ" }),
                  h6("div", { ref: this.lza, className: "_XCmKw" }),
                  this.aR.map((b) => b.cLb),
                ],
              });
            }
            componentDidMount() {
              const b = t6(
                  () => [
                    this.props.sheet,
                    this.props.Ufa.get(),
                    this.props.OX.get(),
                    this.jWa,
                  ],
                  ([e, f, g, h], k) => {
                    [k] = k || [];
                    e !== k && this.frb();
                    this.yUa(f, g, h);
                  },
                  { fireImmediately: !0 }
                ),
                c = r6(() => {
                  var e = this.props,
                    f = e.ea;
                  e = e.Vh;
                  const g = this.Md.current;
                  if (g) {
                    f = f ? f.get() : 1;
                    const { width: h, height: k } = e.get();
                    g.style.width = `${h * f}px`;
                    g.style.height = `${k * f}px`;
                  }
                }),
                d = this.aR.map((e) => zHc(e));
              __c.fc(this, [c, b, ...d]);
            }
            frb() {
              const b = z(this.iza.current),
                c = z(this.lza.current);
              b.innerHTML = "";
              c.innerHTML = "";
              this.MQa.length = 0;
              this.aR.length = 0;
            }
            yUa(b, c, d) {
              const e = z(this.iza.current),
                f = z(this.lza.current),
                g = new Map(c),
                h = new Map();
              d.forEach(([n, p], { ta: q, na: r }) => {
                g.has(n) || g.set(n, r);
                r = h.get(n);
                r || ((r = new Map()), h.set(n, r));
                r.set(p, q);
              });
              d = [];
              const k = new Map();
              for (var l of this.MQa) g.has(l.ka) ? k.set(l.ka, l) : d.push(l);
              for (const [n, p] of g) {
                l = k.get(n) || d.pop();
                l ||
                  ((l = new QIc(this.hja, n)),
                  e.appendChild(l.hia),
                  f.appendChild(l.iia),
                  this.MQa.push(l));
                var m = void 0;
                if (c.has(n))
                  if ((m = h.get(n)) && m.size > 0) {
                    const q = new Map(b);
                    for (const [r, t] of m) q.has(r) || q.set(r, t);
                    m = q;
                  } else m = b;
                else m = h.get(n) ?? new Map();
                l.update(p, n, m);
              }
              for (const n of d) n.hide();
            }
            hja(b, c) {
              const d = this.props.T7,
                e = this.props.jb,
                f = this.props.sheet,
                g = this.props.container,
                h = this.props.TZ,
                k = this.props.dw;
              b = new RIc(
                this.props.JH,
                this.props.tj,
                d(b, c),
                e,
                f,
                b,
                c,
                g,
                h.uLa,
                this.Yla,
                this.Xla,
                k
              );
              __c.fc(this, zHc(b));
              this.aR.push(b);
              return b;
            }
            get jWa() {
              const b = this.props.sheet,
                c = this.props.jb;
              var d = this.props.bounds,
                e = this.props.dw,
                f = d.wc,
                g = d.Cd,
                h = d.dc,
                k = d.$c;
              d = new EIc();
              if (!(f && g && h && k)) return d;
              g = ZB(c.$a, b, { ka: h, column: f }, { ka: k, column: g });
              if (!g) return d;
              f = g.va.x;
              g = g.br.x;
              e = AHc(e);
              for (const { ka: m, col: n, I: p } of e) {
                var l = c.$a.aU(b, n, m);
                l &&
                  ((e = l.va.x),
                  (h = l.br.x),
                  (k = l.va.y),
                  (l = this.Irb({
                    sheet: b,
                    ka: m,
                    col: n,
                    Bqb: e,
                    Aqb: h,
                    Fqb: l.width,
                    I: p,
                  })),
                  (l = l.start < g && l.end > f),
                  (h <= f || e >= g) && l && d.set([m, n], { ta: e, na: k }));
              }
              return d;
            }
            Irb({ sheet: b, ka: c, col: d, Bqb: e, Aqb: f, Fqb: g, I: h }) {
              b = b.layout.attrs.get(
                __c.Df({ textAlign: void 0 }),
                c,
                d
              )?.textAlign;
              switch (b) {
                case "end":
                  return { start: f - h, end: f };
                case "center":
                  return (e += g / 2), { start: e - h / 2, end: e + h / 2 };
                case void 0:
                case "auto":
                case "justify":
                case "start":
                  return { start: e, end: e + h };
                default:
                  throw new A(b);
              }
            }
            constructor(...b) {
              super(...b);
              this.Md = (I6.G(this), Av());
              this.iza = Av();
              this.lza = Av();
              this.MQa = [];
              this.aR = [];
              this.Yla = B6((c) => {
                const d = this.props.OX.get();
                return c === "first"
                  ? d.keys().next().value
                  : [...d.keys()].pop();
              });
              this.Xla = B6((c) => {
                const d = this.props.Ufa.get();
                return c === "first"
                  ? d.keys().next().value
                  : [...d.keys()].pop();
              });
            }
          }
          ({
            c: [I6, KIc],
          } = E6(a, [], [pc], LIc));
        })(),
        GIc)();
        var QIc = class {
            static G(a) {
              K(a, { update: A6 });
            }
            update(a, b, c) {
              [this.hia, this.iia].forEach((d) => {
                d.style.transform = `translateY(${a}px)`;
                d.classList.add("FPpqvg");
              });
              this.ka = b;
              for (const [d] of c)
                (c = this.aR.get(d)),
                  c ||
                    ((c = this.hja(d, b)),
                    this.aR.set(d, c),
                    this.hia.appendChild(c.gia),
                    this.iia.appendChild(c.tS)),
                  c.update(b);
            }
            hide() {
              [this.hia, this.iia].forEach((a) => {
                a.style.transform = "translate(-1000px, -1000px) scale(0)";
              });
            }
            constructor(a, b) {
              this.hja = a;
              this.ka = b;
              this.hia = (QIc.G(this), document.createElement("div"));
              this.iia = document.createElement("div");
              this.aR = new Map();
            }
          },
          RIc = class {
            static G(a) {
              K(a, {
                Wia: z6.ref,
                ka: z6.ref,
                update: A6,
                wz: s6,
                attrs: s6.struct,
                MGa: s6,
                sI: s6,
                renderer: s6,
                hAa: s6.struct,
                k$a: s6,
              });
            }
            update(a) {
              a !== this.ka &&
                ((this.ka = a),
                (this.$A.ka = a),
                this.VBa && this.VBa(),
                (this.VBa = this.uLa(this.ka, this.col, this)));
            }
            get cLb() {
              return this.Wia;
            }
            get wz() {
              const a = this.sheet.layout.cells.get(this.ka, this.col);
              return a ? a.ref : void 0;
            }
            get attrs() {
              const a = this.$A.attrs;
              return {
                wh: a?.wh,
                textAlign: a?.textAlign,
                direction: a?.direction,
                link: a?.link,
                fontSize: a?.fontSize,
                color: a?.color,
                RE: a?.RE,
              };
            }
            get MGa() {
              var a = this.$A.span;
              if (!a) return !1;
              if (a.dc === a.$c && a.wc === a.Cd) return !0;
              const b = this.Yla("first"),
                c = this.Yla("last"),
                d = this.Xla("first"),
                e = this.Xla("last");
              if (!(b && c && d && e)) return !1;
              const f = this.jb.layout.Gj.Gh(this.sheet),
                g = this.jb.layout.Gj.sh(this.sheet),
                h = this.jb.layout.Lg.Gh(this.sheet),
                k = this.jb.layout.Lg.sh(this.sheet),
                l = this.jb.$a.q4(a.dc, a.$c, f);
              a = this.jb.$a.q4(a.wc, a.Cd, g);
              let m;
              for (const p of l)
                if (h.has(p) && f.pe(p, b) >= 0 && f.pe(p, c) <= 0) {
                  m = p;
                  break;
                }
              let n;
              for (const p of a)
                if (k.has(p) && g.pe(p, d) >= 0 && g.pe(p, e) <= 0) {
                  n = p;
                  break;
                }
              return m === this.ka && n === this.col;
            }
            get sI() {
              const a = this.sheet,
                b = this.ka,
                c = this.col;
              if (!this.container)
                return {
                  type: void 0,
                  container: { config: a },
                  ka: b,
                  column: c,
                };
              switch (this.container.type) {
                case "fixed-page":
                  return this.container.XT(c, b);
                case "sheet-item":
                  return this.container.XT(c, b);
                case "sheet-element":
                  return this.container.XT(c, b);
                default:
                  throw new A(this.container);
              }
            }
            get renderer() {
              const a = this.wz;
              if (a && this.MGa && (a.content.ref || a.Ja.ref))
                return this.JH({
                  context: { container: this.sI, attrs: this.attrs },
                  Js: this.hJa,
                  tj: this.tj,
                });
            }
            get hAa() {
              this.nXa.reportObserved();
              var a = KHc(() => this.renderer);
              if (
                a &&
                ((a = a.type === "react" ? this.Gca : this.zI),
                a.childNodes.length !== 0 &&
                  ((a = a.childNodes[0]), a instanceof HTMLElement))
              )
                return { width: a.clientWidth, height: a.clientHeight };
            }
            get k$a() {
              var a = this.hAa;
              if (
                a &&
                this.$A.attrs?.wh === "overflow" &&
                ((a = a.width), !(a <= this.col.width))
              )
                return a;
            }
            constructor(a, b, c, d, e, f, g, h, k, l, m, n) {
              this.JH = a;
              this.$A = c;
              this.jb = d;
              this.sheet = e;
              this.col = f;
              this.container = h;
              this.uLa = k;
              this.Yla = l;
              this.Xla = m;
              this.dw = n;
              this.gia = (RIc.G(this), document.createElement("div"));
              this.tS = document.createElement("div");
              this.MM = document.createElement("div");
              this.zI = document.createElement("div");
              this.Gca = document.createElement("div");
              this.nXa = JHc("content size atom");
              this.hJa = A6(() => this.nXa.reportChanged());
              this.ka = g;
              this.gia.className = "_2JFriw";
              this.tS.className = "imy9ug";
              this.MM.className = j6("pDMp7w", {
                _0yZ6Qg: this.wz?.content.ref?.type !== "text3",
                qhF5uA:
                  this.wz?.content.ref?.type !== "text3" &&
                  this.wz?.content.ref?.type !== "text2",
              });
              this.zI.className = "_30B9pw";
              this.MM.appendChild(this.zI);
              this.tS.appendChild(this.MM);
              this.Gca.className = "G7zH2w";
              this.VBa = k(this.ka, this.col, this);
              this.tj = (p) => h6(b, { ...p, Js: this.hJa });
            }
          },
          NIc = class {
            constructor() {
              this.mca = new EIc();
              this.rza = JHc("overflowing-cells-registry");
              this.mMb = A6((a, b, c) => {
                let d = this.mca.get([a, b]);
                d == null &&
                  ((d = z6.box(void 0, { deep: !1 })), this.mca.set([a, b], d));
                d.set(c);
                this.rza.reportChanged();
                const e = d;
                return A6(() => {
                  const f = this.mca.get([a, b]);
                  f === e &&
                    (f.set(void 0),
                    this.mca.delete([a, b]),
                    this.rza.reportChanged());
                });
              });
            }
          };
        var SIc, TIc, UIc, u6;
        new ((SIc = class extends D6 {
          constructor() {
            super(u6);
            TIc();
          }
        }),
        (() => {
          class a extends (UIc = w6) {
            static G(b) {
              K(b, { Ala: s6 });
            }
            render() {
              const {
                  sheet: b,
                  container: c,
                  Vh: d,
                  jb: e,
                  qs: f,
                  qw: g,
                  g$: h,
                  JH: k,
                  wg: l,
                  tj: m,
                  viewport: n,
                  eM: p,
                  mjb: q = !1,
                  d$: r,
                  sw: t,
                  D0: w,
                } = this.props,
                v = b.direction === "ltr" ? "TA4X7w" : "WvuqMw",
                x = e.layout.Lg.Gh(b);
              if (!e.layout.Lg.sh(b).empty && !x.empty)
                return h6("div", {
                  className: j6("SNkrHw", v, { RaA0Nw: q }),
                  ...l,
                  children: h6(MIc, {
                    JH: k,
                    tj: m,
                    Mmb: this.dwa,
                    T7: this.T7,
                    jb: e,
                    sheet: b,
                    container: c,
                    Vh: d,
                    qs: f,
                    qw: g,
                    g$: h,
                    ea: this.ea,
                    viewport: n,
                    eM: p,
                    Ala: this.Ala,
                    d$: r,
                    sw: t,
                    D0: w,
                  }),
                });
            }
            get Ala() {
              var b = this.props.sheet,
                c = this.props.jb;
              const d = {},
                e = c.layout.Gj.J9(b),
                f = c.layout.Gj.I9(b);
              var g = c.layout.Gj.Gh(b),
                h = c.layout.Gj.sh(b);
              b = g.first();
              c = g.last();
              const k = h.first(),
                l = h.last();
              if (b != null && c != null && k != null && l != null)
                return (
                  (h = f ? h.next(f) : k),
                  (g = e ? g.next(e) : b),
                  e && f && (d.$Ua = { range: { wc: k, dc: b, Cd: f, $c: e } }),
                  e && h && (d.zjb = { range: { wc: h, dc: b, Cd: l, $c: e } }),
                  f && g && (d.M2a = { range: { wc: k, dc: g, Cd: f, $c: c } }),
                  g && h && (d.xib = { range: { wc: h, dc: g, Cd: l, $c: c } }),
                  d
                );
            }
            get ea() {
              return this.props.ea ? this.props.ea : s6(() => 1);
            }
            constructor(...b) {
              super(...b);
              this.dwa =
                (u6.G(this),
                l6((c) => {
                  const {
                    sheet: d,
                    Vh: e,
                    jb: f,
                    fGa: g,
                    ea: h,
                    Kha: k = "hidden",
                  } = this.props;
                  return h6(F6, {
                    sheet: d,
                    jb: f,
                    range: c.range,
                    Vh: e,
                    ea: h,
                    children: h6(CIc, {
                      ...c,
                      sheet: d,
                      jb: f,
                      ea: this.ea,
                      fGa: g,
                      overflow: k,
                      Vh: e,
                    }),
                  });
                }));
              this.T7 = (c, d) =>
                new __c.pQa(
                  this.props.Gm,
                  this.props.jb,
                  this.props.sw,
                  this.props.sheet,
                  c,
                  d,
                  this.ea,
                  this.Jx,
                  this.Lx
                );
              this.Jx = (c, d) => this.props.Jx?.(this.props.sheet, c, d);
              this.Lx = (c, d) => this.props.Lx?.(this.props.sheet, c, d);
            }
          }
          ({
            c: [u6, TIc],
          } = E6(a, [], [pc], UIc));
        })(),
        SIc)();
        __c.zQa = {
          hCb: function (a) {
            const b = a.Cv,
              c = a.re,
              d = a.ne,
              e = a.bq,
              f = a.Gm,
              g = a.jb,
              h = a.sw,
              k = a.M5;
            eHc({ aE: a.aE, jb: g, Zf: a.Zf, mRb: a.rW, ob: a.ob });
            const l = CHc({ JH: k, jb: g, Gm: f, sw: h });
            b.ywa = wHc({ vt: l, jb: g });
            c.ewa = nHc({ vt: l });
            ({ Qmb: a } = uHc({ vt: l, Ke: e(), Xeb: new rIc(), jb: g }));
            d.tp.xwa = a;
            const { Fkb: m, Gkb: n, Ekb: p } = mHc({ jb: g });
            return {
              GSa: l6((q) =>
                h6(PHc, {
                  ...q,
                  container: void 0,
                  vt: l,
                  Pmb: m,
                  Rmb: n,
                  Nmb: p,
                  tj: QHc,
                })
              ),
            };
          },
        };
      }.call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/45fb5f7e28da6b34.js.map
