var ax = Object.defineProperty;
var cx = (e, t, n) => t in e ? ax(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ni = (e, t, n) => cx(e, typeof t != "symbol" ? t + "" : t, n);
var Tr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Cw(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Lw(e) {
  if (e.__esModule) return e;
  var t = e.default;
  if (typeof t == "function") {
    var n = function r() {
      return this instanceof r ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    n.prototype = t.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(e).forEach(function(r) {
    var s = Object.getOwnPropertyDescriptor(e, r);
    Object.defineProperty(n, r, s.get ? s : {
      enumerable: !0,
      get: function() {
        return e[r];
      }
    });
  }), n;
}
(function() {
  (function(e) {
    (function(t) {
      var n = typeof globalThis < "u" && globalThis || typeof e < "u" && e || // eslint-disable-next-line no-undef
      typeof Tr < "u" && Tr || {}, r = {
        searchParams: "URLSearchParams" in n,
        iterable: "Symbol" in n && "iterator" in Symbol,
        blob: "FileReader" in n && "Blob" in n && function() {
          try {
            return new Blob(), !0;
          } catch {
            return !1;
          }
        }(),
        formData: "FormData" in n,
        arrayBuffer: "ArrayBuffer" in n
      };
      function s(w) {
        return w && DataView.prototype.isPrototypeOf(w);
      }
      if (r.arrayBuffer)
        var o = [
          "[object Int8Array]",
          "[object Uint8Array]",
          "[object Uint8ClampedArray]",
          "[object Int16Array]",
          "[object Uint16Array]",
          "[object Int32Array]",
          "[object Uint32Array]",
          "[object Float32Array]",
          "[object Float64Array]"
        ], i = ArrayBuffer.isView || function(w) {
          return w && o.indexOf(Object.prototype.toString.call(w)) > -1;
        };
      function a(w) {
        if (typeof w != "string" && (w = String(w)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(w) || w === "")
          throw new TypeError('Invalid character in header field name: "' + w + '"');
        return w.toLowerCase();
      }
      function u(w) {
        return typeof w != "string" && (w = String(w)), w;
      }
      function d(w) {
        var $ = {
          next: function() {
            var W = w.shift();
            return { done: W === void 0, value: W };
          }
        };
        return r.iterable && ($[Symbol.iterator] = function() {
          return $;
        }), $;
      }
      function f(w) {
        this.map = {}, w instanceof f ? w.forEach(function($, W) {
          this.append(W, $);
        }, this) : Array.isArray(w) ? w.forEach(function($) {
          if ($.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + $.length);
          this.append($[0], $[1]);
        }, this) : w && Object.getOwnPropertyNames(w).forEach(function($) {
          this.append($, w[$]);
        }, this);
      }
      f.prototype.append = function(w, $) {
        w = a(w), $ = u($);
        var W = this.map[w];
        this.map[w] = W ? W + ", " + $ : $;
      }, f.prototype.delete = function(w) {
        delete this.map[a(w)];
      }, f.prototype.get = function(w) {
        return w = a(w), this.has(w) ? this.map[w] : null;
      }, f.prototype.has = function(w) {
        return this.map.hasOwnProperty(a(w));
      }, f.prototype.set = function(w, $) {
        this.map[a(w)] = u($);
      }, f.prototype.forEach = function(w, $) {
        for (var W in this.map)
          this.map.hasOwnProperty(W) && w.call($, this.map[W], W, this);
      }, f.prototype.keys = function() {
        var w = [];
        return this.forEach(function($, W) {
          w.push(W);
        }), d(w);
      }, f.prototype.values = function() {
        var w = [];
        return this.forEach(function($) {
          w.push($);
        }), d(w);
      }, f.prototype.entries = function() {
        var w = [];
        return this.forEach(function($, W) {
          w.push([W, $]);
        }), d(w);
      }, r.iterable && (f.prototype[Symbol.iterator] = f.prototype.entries);
      function l(w) {
        if (!w._noBody) {
          if (w.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          w.bodyUsed = !0;
        }
      }
      function g(w) {
        return new Promise(function($, W) {
          w.onload = function() {
            $(w.result);
          }, w.onerror = function() {
            W(w.error);
          };
        });
      }
      function b(w) {
        var $ = new FileReader(), W = g($);
        return $.readAsArrayBuffer(w), W;
      }
      function k(w) {
        var $ = new FileReader(), W = g($), R = /charset=([A-Za-z0-9_-]+)/.exec(w.type), ne = R ? R[1] : "utf-8";
        return $.readAsText(w, ne), W;
      }
      function S(w) {
        for (var $ = new Uint8Array(w), W = new Array($.length), R = 0; R < $.length; R++)
          W[R] = String.fromCharCode($[R]);
        return W.join("");
      }
      function T(w) {
        if (w.slice)
          return w.slice(0);
        var $ = new Uint8Array(w.byteLength);
        return $.set(new Uint8Array(w)), $.buffer;
      }
      function O() {
        return this.bodyUsed = !1, this._initBody = function(w) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = w, w ? typeof w == "string" ? this._bodyText = w : r.blob && Blob.prototype.isPrototypeOf(w) ? this._bodyBlob = w : r.formData && FormData.prototype.isPrototypeOf(w) ? this._bodyFormData = w : r.searchParams && URLSearchParams.prototype.isPrototypeOf(w) ? this._bodyText = w.toString() : r.arrayBuffer && r.blob && s(w) ? (this._bodyArrayBuffer = T(w.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(w) || i(w)) ? this._bodyArrayBuffer = T(w) : this._bodyText = w = Object.prototype.toString.call(w) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof w == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(w) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var w = l(this);
          if (w)
            return w;
          if (this._bodyBlob)
            return Promise.resolve(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as blob");
          return Promise.resolve(new Blob([this._bodyText]));
        }), this.arrayBuffer = function() {
          if (this._bodyArrayBuffer) {
            var w = l(this);
            return w || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
              this._bodyArrayBuffer.buffer.slice(
                this._bodyArrayBuffer.byteOffset,
                this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength
              )
            ) : Promise.resolve(this._bodyArrayBuffer));
          } else {
            if (r.blob)
              return this.blob().then(b);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var w = l(this);
          if (w)
            return w;
          if (this._bodyBlob)
            return k(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(S(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(M);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var F = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function E(w) {
        var $ = w.toUpperCase();
        return F.indexOf($) > -1 ? $ : w;
      }
      function B(w, $) {
        if (!(this instanceof B))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        $ = $ || {};
        var W = $.body;
        if (w instanceof B) {
          if (w.bodyUsed)
            throw new TypeError("Already read");
          this.url = w.url, this.credentials = w.credentials, $.headers || (this.headers = new f(w.headers)), this.method = w.method, this.mode = w.mode, this.signal = w.signal, !W && w._bodyInit != null && (W = w._bodyInit, w.bodyUsed = !0);
        } else
          this.url = String(w);
        if (this.credentials = $.credentials || this.credentials || "same-origin", ($.headers || !this.headers) && (this.headers = new f($.headers)), this.method = E($.method || this.method || "GET"), this.mode = $.mode || this.mode || null, this.signal = $.signal || this.signal || function() {
          if ("AbortController" in n) {
            var J = new AbortController();
            return J.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && W)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(W), (this.method === "GET" || this.method === "HEAD") && ($.cache === "no-store" || $.cache === "no-cache")) {
          var R = /([?&])_=[^&]*/;
          if (R.test(this.url))
            this.url = this.url.replace(R, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var ne = /\?/;
            this.url += (ne.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      B.prototype.clone = function() {
        return new B(this, { body: this._bodyInit });
      };
      function M(w) {
        var $ = new FormData();
        return w.trim().split("&").forEach(function(W) {
          if (W) {
            var R = W.split("="), ne = R.shift().replace(/\+/g, " "), J = R.join("=").replace(/\+/g, " ");
            $.append(decodeURIComponent(ne), decodeURIComponent(J));
          }
        }), $;
      }
      function H(w) {
        var $ = new f(), W = w.replace(/\r?\n[\t ]+/g, " ");
        return W.split("\r").map(function(R) {
          return R.indexOf(`
`) === 0 ? R.substr(1, R.length) : R;
        }).forEach(function(R) {
          var ne = R.split(":"), J = ne.shift().trim();
          if (J) {
            var le = ne.join(":").trim();
            try {
              $.append(J, le);
            } catch (He) {
              console.warn("Response " + He.message);
            }
          }
        }), $;
      }
      O.call(B.prototype);
      function re(w, $) {
        if (!(this instanceof re))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if ($ || ($ = {}), this.type = "default", this.status = $.status === void 0 ? 200 : $.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = $.statusText === void 0 ? "" : "" + $.statusText, this.headers = new f($.headers), this.url = $.url || "", this._initBody(w);
      }
      O.call(re.prototype), re.prototype.clone = function() {
        return new re(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, re.error = function() {
        var w = new re(null, { status: 200, statusText: "" });
        return w.ok = !1, w.status = 0, w.type = "error", w;
      };
      var X = [301, 302, 303, 307, 308];
      re.redirect = function(w, $) {
        if (X.indexOf($) === -1)
          throw new RangeError("Invalid status code");
        return new re(null, { status: $, headers: { location: w } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function($, W) {
          this.message = $, this.name = W;
          var R = Error($);
          this.stack = R.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function z(w, $) {
        return new Promise(function(W, R) {
          var ne = new B(w, $);
          if (ne.signal && ne.signal.aborted)
            return R(new t.DOMException("Aborted", "AbortError"));
          var J = new XMLHttpRequest();
          function le() {
            J.abort();
          }
          J.onload = function() {
            var C = {
              statusText: J.statusText,
              headers: H(J.getAllResponseHeaders() || "")
            };
            ne.url.indexOf("file://") === 0 && (J.status < 200 || J.status > 599) ? C.status = 200 : C.status = J.status, C.url = "responseURL" in J ? J.responseURL : C.headers.get("X-Request-URL");
            var P = "response" in J ? J.response : J.responseText;
            setTimeout(function() {
              W(new re(P, C));
            }, 0);
          }, J.onerror = function() {
            setTimeout(function() {
              R(new TypeError("Network request failed"));
            }, 0);
          }, J.ontimeout = function() {
            setTimeout(function() {
              R(new TypeError("Network request timed out"));
            }, 0);
          }, J.onabort = function() {
            setTimeout(function() {
              R(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function He(C) {
            try {
              return C === "" && n.location.href ? n.location.href : C;
            } catch {
              return C;
            }
          }
          if (J.open(ne.method, He(ne.url), !0), ne.credentials === "include" ? J.withCredentials = !0 : ne.credentials === "omit" && (J.withCredentials = !1), "responseType" in J && (r.blob ? J.responseType = "blob" : r.arrayBuffer && (J.responseType = "arraybuffer")), $ && typeof $.headers == "object" && !($.headers instanceof f || n.Headers && $.headers instanceof n.Headers)) {
            var ze = [];
            Object.getOwnPropertyNames($.headers).forEach(function(C) {
              ze.push(a(C)), J.setRequestHeader(C, u($.headers[C]));
            }), ne.headers.forEach(function(C, P) {
              ze.indexOf(P) === -1 && J.setRequestHeader(P, C);
            });
          } else
            ne.headers.forEach(function(C, P) {
              J.setRequestHeader(P, C);
            });
          ne.signal && (ne.signal.addEventListener("abort", le), J.onreadystatechange = function() {
            J.readyState === 4 && ne.signal.removeEventListener("abort", le);
          }), J.send(typeof ne._bodyInit > "u" ? null : ne._bodyInit);
        });
      }
      return z.polyfill = !0, n.fetch || (n.fetch = z, n.Headers = f, n.Request = B, n.Response = re), t.Headers = f, t.Request = B, t.Response = re, t.fetch = z, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : Tr);
})();
const lx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function ux(e, t) {
  const n = {};
  return Object.assign(n, lx, t), await fetch(e, n);
}
function dx(e) {
  let t = ux, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function fx(...e) {
  const { fetchLib: t, middlewares: n } = dx(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var Ga;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Ga || (Ga = {}));
var qi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(qi || (qi = {}));
var lg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(lg || (lg = {}));
const hx = "https://api.mainnet.hiro.so", px = "https://api.testnet.hiro.so", gx = "http://localhost:3999", yx = ["mainnet", "testnet", "devnet", "mocknet"];
let qa = class {
  constructor(t) {
    this.version = qi.Mainnet, this.chainId = Ga.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === qi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? fx();
  }
  getNameInfo(t) {
    const n = `${this.bnsLookupUrl}/v1/names/${t}`;
    return this.fetchFn(n).then((r) => {
      if (r.status === 404)
        throw new Error("Name not found");
      if (r.status !== 200)
        throw new Error(`Bad response status: ${r.status}`);
      return r.json();
    }).then((r) => r.address ? Object.assign({}, r, { address: r.address }) : r);
  }
};
qa.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new lu();
    case "testnet":
      return new mx();
    case "devnet":
      return new wx();
    case "mocknet":
      return new Tw();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${yx.join(", ")}`);
  }
};
qa.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : qa.fromName(e);
let lu = class extends qa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? hx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = qi.Mainnet, this.chainId = Ga.Mainnet;
  }
}, mx = class extends qa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? px,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = qi.Testnet, this.chainId = Ga.Testnet;
  }
}, Tw = class extends qa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? gx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = qi.Testnet, this.chainId = Ga.Testnet;
  }
};
const wx = Tw, Nw = "xtrata.wallet.bridge.v1", bx = (e) => typeof e == "object" && e !== null && e.protocol === Nw, Sx = (e) => bx(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", xx = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class Ac extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const ug = 12e4;
class kx {
  constructor(t) {
    Ni(this, "pending", /* @__PURE__ */ new Map());
    Ni(this, "listenTarget");
    Ni(this, "closed", !1);
    /**
     * Validate and route an incoming message.
     *
     * Three checks, all required:
     *  1. `event.origin` matches the wallet origin exactly — no prefix or suffix
     *     matching, since `https://wallet.xtrata.xyz.evil.com` would pass those.
     *  2. `event.source` is our iframe's window — origin alone is not enough, as
     *     any frame from that origin could otherwise answer.
     *  3. The id matches a request we actually sent, so an unsolicited or replayed
     *     response is dropped rather than resolving a stale caller.
     */
    Ni(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !Sx(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new Ac("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new Ac("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new Ac("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = xx(), o = { protocol: Nw, kind: "request", id: s, method: t, params: n };
    return new Promise((i, a) => {
      const u = setTimeout(() => {
        this.pending.delete(s), a(
          new Ac(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? ug}ms.`
          )
        );
      }, this.options.timeoutMs ?? ug);
      this.pending.set(s, { resolve: i, reject: a, timer: u }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new Ac("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const vx = ["SP", "SM"], Ax = ["ST", "SN"], Ex = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return vx.includes(n) ? "mainnet" : Ax.includes(n) ? "testnet" : null;
}, $x = () => {
  const e = /* @__PURE__ */ new Map();
  return {
    getItem: (t) => e.get(t) ?? null,
    setItem: (t, n) => {
      e.set(t, n);
    },
    removeItem: (t) => {
      e.delete(t);
    }
  };
}, Ix = () => typeof window > "u" || !window.localStorage ? $x() : window.localStorage, Fd = "xtrata.v15.1.wallet.session", dg = "mainnet", xu = { isConnected: !1 }, Cx = (e) => e.address ? Ex(e.address) ?? e.network : e.network, Bw = (e) => !e.isConnected || !e.address ? { ...xu } : Cx(e) !== dg ? { ...xu } : {
  isConnected: !0,
  address: e.address,
  network: dg,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, Lx = (e) => {
  if (!e)
    return { ...xu };
  try {
    const t = JSON.parse(e);
    return Bw(t);
  } catch {
    return { ...xu };
  }
}, Tx = (e) => {
  const t = Bw(e);
  return JSON.stringify(t);
}, Nx = (e) => {
  const t = Ix();
  return {
    load: () => Lx(t.getItem(Fd)),
    save: (n) => {
      t.setItem(Fd, Tx(n));
    },
    clear: () => {
      t.removeItem(Fd);
    }
  };
}, Bx = "https://browser.blockstack.org/auth", Mx = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Mw = ["store_write"], _x = "blockstack-session", Px = {
  logLevel: "debug"
}, aa = {
  MISSING_PARAMETER: "missing_parameter",
  REMOTE_SERVICE_ERROR: "remote_service_error",
  INVALID_STATE: "invalid_state",
  NO_SESSION_DATA: "no_session_data",
  DOES_NOT_EXIST: "does_not_exist",
  FAILED_DECRYPTION_ERROR: "failed_decryption_error",
  INVALID_DID_ERROR: "invalid_did_error",
  NOT_ENOUGH_FUNDS_ERROR: "not_enough_error",
  INVALID_AMOUNT_ERROR: "invalid_amount_error",
  LOGIN_FAILED_ERROR: "login_failed",
  SIGNATURE_VERIFICATION_ERROR: "signature_verification_failure",
  CONFLICT_ERROR: "conflict_error",
  NOT_ENOUGH_PROOF_ERROR: "not_enough_proof_error",
  BAD_PATH_ERROR: "bad_path_error",
  VALIDATION_ERROR: "validation_error",
  PAYLOAD_TOO_LARGE_ERROR: "payload_too_large_error",
  PRECONDITION_FAILED_ERROR: "precondition_failed_error",
  UNKNOWN: "unknown"
};
Object.freeze(aa);
class dc extends Error {
  constructor(t) {
    super();
    let n = t.message, r = `Error Code: ${t.code}`, s = this.stack;
    if (s)
      r += `Stack Trace:
${s}`;
    else
      try {
        throw new Error();
      } catch (o) {
        s = o.stack;
      }
    n += `
If you believe this exception is caused by a bug in stacks.js,
      please file a bug report: https://github.com/blockstack/stacks.js/issues

${r}`, this.message = n, this.code = t.code, this.parameter = t.parameter ? t.parameter : void 0;
  }
  toString() {
    return `${super.toString()}
    code: ${this.code} param: ${this.parameter ? this.parameter : "n/a"}`;
  }
}
class Hx extends dc {
  constructor(t, n = "") {
    super({ code: aa.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class fg extends dc {
  constructor(t = "") {
    super({ code: aa.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class wl extends dc {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: aa.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class hg extends dc {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: aa.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class jf extends dc {
  constructor(t) {
    super({ code: aa.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class _w extends dc {
  constructor(t) {
    super({ code: aa.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const pg = ["debug", "info", "warn", "error", "none"], Rf = {};
for (let e = 0; e < pg.length; e++) {
  const t = pg[e];
  Rf[t] = e;
}
class Ua {
  static error(t) {
    this.shouldLog("error") && console.error(this.logMessage("error", t));
  }
  static warn(t) {
    this.shouldLog("warn") && console.warn(this.logMessage("warn", t));
  }
  static info(t) {
    this.shouldLog("info") && console.log(this.logMessage("info", t));
  }
  static debug(t) {
    this.shouldLog("debug") && console.log(this.logMessage("debug", t));
  }
  static logMessage(t, n) {
    return `[${t.toUpperCase()}] ${n}`;
  }
  static shouldLog(t) {
    return Rf[Px.logLevel] <= Rf[t];
  }
}
function Ox() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function Ux() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function jd(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function Dx() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function Fx() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function jx(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function Qh(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = Fx(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    Ua.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = jx(s, e.toString(), n);
    throw Ua.error(o), new Error(o);
  }
  if (r)
    return {};
}
function mi(e, t) {
  return ep(xr(e), t);
}
function xr(e) {
  if (typeof e == "bigint")
    return e;
  if (typeof e == "string")
    return BigInt(e);
  if (typeof e == "number") {
    if (!Number.isInteger(e))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (e > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(e);
  }
  if (Dr(e, Uint8Array))
    return BigInt(`0x${ft(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function Rx(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function gg(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function rl(e, t = 8) {
  return (typeof e == "bigint" ? e : xr(e)).toString(16).padStart(t * 2, "0");
}
function Zu(e) {
  return parseInt(e, 16);
}
function ep(e, t = 16) {
  const n = rl(e, t);
  return tn(n);
}
function zx(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function Vx(e, t) {
  return e & BigInt(1) << t;
}
function zf(e) {
  return Xx(BigInt(`0x${ft(e)}`), BigInt(e.byteLength * 8));
}
function Xx(e, t) {
  return Vx(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const Gx = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ft(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += Gx[n];
  return t;
}
function tn(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = Rx(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function ca(e) {
  return new TextEncoder().encode(e);
}
function ol(e) {
  return new TextDecoder().decode(e);
}
function qx(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function Yx(e) {
  return String.fromCharCode.apply(null, e);
}
function Kx(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function yg(e) {
  if (e.some(Kx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Wo(...e) {
  if (!e.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (e.length === 1)
    return e[0];
  const t = e.reduce((r, s) => r + s.length, 0), n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function Rn(e) {
  return Wo(...e.map((t) => typeof t == "number" ? yg([t]) : t instanceof Array ? yg(t) : t));
}
function Dr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Pw = "https://api.mainnet.hiro.so", Hw = "https://api.testnet.hiro.so", Ow = "http://localhost:3999", Wx = "https://hub.blockstack.org", Jx = 33, Rd = 32;
function Zx(e) {
  if (e.length < Rd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Rd * 2), r = e.slice(2 + Rd * 2);
  return {
    recoveryId: Zu(t),
    r: n,
    s: r
  };
}
function tp(e) {
  const t = typeof e == "string" ? tn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function Qx(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function ek(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function tk(e, t) {
  return e[t];
}
function nk(e, t, n = 0) {
  return e[n] = t, e;
}
function rk(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Yi(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const ok = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function sk(e, t) {
  const n = {};
  return Object.assign(n, ok, t), await fetch(e, n);
}
function ik(e) {
  let t = sk, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function ak(...e) {
  const { fetchLib: t, middlewares: n } = ik(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
class Uw {
  constructor(t = Mw.slice(), n = ((a) => (a = Qh("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = Bx) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function Vf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function ck(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Dw(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function lk(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Vf(e.outputLen), Vf(e.blockLen);
}
function uk(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function dk(e, t) {
  Dw(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Oi = {
  number: Vf,
  bool: ck,
  bytes: Dw,
  hash: lk,
  exists: uk,
  output: dk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const zd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Oo = (e, t) => e << 32 - t | e >>> t, fk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!fk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function hk(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function np(e) {
  if (typeof e == "string" && (e = hk(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Fw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function la(e) {
  const t = (r) => e().update(np(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let jw = class extends Fw {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Oi.hash(t);
    const r = np(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(t) {
    return Oi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Oi.exists(this), Oi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Qu = (e, t, n) => new jw(e, t).update(n).digest();
Qu.create = (e, t) => new jw(e, t);
function pk(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let rp = class extends Fw {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = zd(this.buffer);
  }
  update(t) {
    Oi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = np(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = zd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Oi.exists(this), Oi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    pk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = zd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const gk = (e, t, n) => e & t ^ ~e & n, yk = (e, t, n) => e & t ^ e & n ^ t & n, mk = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), Bs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ms = new Uint32Array(64);
let Rw = class extends rp {
  constructor() {
    super(64, 32, 8, !1), this.A = Bs[0] | 0, this.B = Bs[1] | 0, this.C = Bs[2] | 0, this.D = Bs[3] | 0, this.E = Bs[4] | 0, this.F = Bs[5] | 0, this.G = Bs[6] | 0, this.H = Bs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Ms[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ms[l - 15], b = Ms[l - 2], k = Oo(g, 7) ^ Oo(g, 18) ^ g >>> 3, S = Oo(b, 17) ^ Oo(b, 19) ^ b >>> 10;
      Ms[l] = S + Ms[l - 7] + k + Ms[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Oo(a, 6) ^ Oo(a, 11) ^ Oo(a, 25), b = f + g + gk(a, u, d) + mk[l] + Ms[l] | 0, S = (Oo(r, 2) ^ Oo(r, 13) ^ Oo(r, 22)) + yk(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Ms.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, wk = class extends Rw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Ya = la(() => new Rw());
la(() => new wk());
const bk = {}, zw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bk
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Qt = BigInt(0), An = BigInt(1), ai = BigInt(2), Pc = BigInt(3), mg = BigInt(8), un = Object.freeze({
  a: Qt,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: An,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), wg = (e, t) => (e + t / ai) / t, bl = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = un, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -An * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = wg(o * e, t), u = wg(-r * e, t);
    let d = qe(e - a * n - u * s, t), f = qe(-a * r - u * o, t);
    const l = d > i, g = f > i;
    if (l && (d = t - d), g && (f = t - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: l, k1: d, k2neg: g, k2: f };
  }
}, Co = 32, Ki = 32, Vw = 32, ku = Co + 1, vu = 2 * Co + 1;
function bg(e) {
  const { a: t, b: n } = un, r = qe(e * e), s = qe(r * e);
  return qe(s + t * e + n);
}
const Sl = un.a === Qt;
class op extends Error {
  constructor(t) {
    super(t);
  }
}
function Sg(e) {
  if (!(e instanceof rn))
    throw new TypeError("JacobianPoint expected");
}
class rn {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof zt))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(zt.ZERO) ? rn.ZERO : new rn(t.x, t.y, An);
  }
  static toAffineBatch(t) {
    const n = Ak(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return rn.toAffineBatch(t).map(rn.fromAffine);
  }
  equals(t) {
    Sg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t, u = qe(s * s), d = qe(a * a), f = qe(n * d), l = qe(o * u), g = qe(qe(r * a) * d), b = qe(qe(i * s) * u);
    return f === l && g === b;
  }
  negate() {
    return new rn(this.x, qe(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = qe(t * t), o = qe(n * n), i = qe(o * o), a = t + o, u = qe(ai * (qe(a * a) - s - i)), d = qe(Pc * s), f = qe(d * d), l = qe(f - ai * u), g = qe(d * (u - l) - mg * i), b = qe(ai * n * r);
    return new rn(l, g, b);
  }
  add(t) {
    Sg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t;
    if (o === Qt || i === Qt)
      return this;
    if (n === Qt || r === Qt)
      return t;
    const u = qe(s * s), d = qe(a * a), f = qe(n * d), l = qe(o * u), g = qe(qe(r * a) * d), b = qe(qe(i * s) * u), k = qe(l - f), S = qe(b - g);
    if (k === Qt)
      return S === Qt ? this.double() : rn.ZERO;
    const T = qe(k * k), O = qe(k * T), F = qe(f * T), E = qe(S * S - O - ai * F), B = qe(S * (F - E) - g * O), M = qe(s * a * k);
    return new rn(E, B, M);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = rn.ZERO;
    if (typeof t == "bigint" && t === Qt)
      return n;
    let r = vg(t);
    if (r === An)
      return this;
    if (!Sl) {
      let l = n, g = this;
      for (; r > Qt; )
        r & An && (l = l.add(g)), g = g.double(), r >>= An;
      return l;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = bl.splitScalar(r), u = n, d = n, f = this;
    for (; o > Qt || a > Qt; )
      o & An && (u = u.add(f)), a & An && (d = d.add(f)), f = f.double(), o >>= An, a >>= An;
    return s && (u = u.negate()), i && (d = d.negate()), d = new rn(qe(d.x * bl.beta), d.y, d.z), u.add(d);
  }
  precomputeWindow(t) {
    const n = Sl ? 128 / t + 1 : 256 / t + 1, r = [];
    let s = this, o = s;
    for (let i = 0; i < n; i++) {
      o = s, r.push(o);
      for (let a = 1; a < 2 ** (t - 1); a++)
        o = o.add(s), r.push(o);
      s = o.double();
    }
    return r;
  }
  wNAF(t, n) {
    !n && this.equals(rn.BASE) && (n = zt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Xf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = rn.normalizeZ(s), Xf.set(n, s)));
    let o = rn.ZERO, i = rn.BASE;
    const a = 1 + (Sl ? 128 / r : 256 / r), u = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, l = BigInt(r);
    for (let g = 0; g < a; g++) {
      const b = g * u;
      let k = Number(t & d);
      t >>= l, k > u && (k -= f, t += An);
      const S = b, T = b + Math.abs(k) - 1, O = g % 2 !== 0, F = k < 0;
      k === 0 ? i = i.add(xl(O, s[S])) : o = o.add(xl(F, s[T]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = vg(t), s, o;
    if (Sl) {
      const { k1neg: i, k1: a, k2neg: u, k2: d } = bl.splitScalar(r);
      let { p: f, f: l } = this.wNAF(a, n), { p: g, f: b } = this.wNAF(d, n);
      f = xl(i, f), g = xl(u, g), g = new rn(qe(g.x * bl.beta), g.y, g.z), s = f.add(g), o = l.add(b);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return rn.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(rn.ZERO);
    t == null && (t = o ? mg : fc(s));
    const i = t, a = qe(i * i), u = qe(a * i), d = qe(n * a), f = qe(r * u), l = qe(s * i);
    if (o)
      return zt.ZERO;
    if (l !== An)
      throw new Error("invZ was invalid");
    return new zt(d, f);
  }
}
rn.BASE = new rn(un.Gx, un.Gy, An);
rn.ZERO = new rn(Qt, An, Qt);
function xl(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Xf = /* @__PURE__ */ new WeakMap();
class zt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Xf.delete(this);
  }
  hasEvenY() {
    return this.y % ai === Qt;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = Qr(n ? t : t.subarray(1));
    if (!uu(r))
      throw new Error("Point is not on curve");
    const s = bg(r);
    let o = vk(s);
    const i = (o & An) === An;
    n ? i && (o = qe(-o)) : (t[0] & 1) === 1 !== i && (o = qe(-o));
    const a = new zt(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(t) {
    const n = Qr(t.subarray(1, Co + 1)), r = Qr(t.subarray(Co + 1, Co * 2 + 1)), s = new zt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Jo(t), r = n.length, s = n[0];
    if (r === Co)
      return this.fromCompressedHex(n);
    if (r === ku && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === vu && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${ku} compressed bytes or ${vu} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return zt.BASE.multiply(Wi(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = qw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = sp(Jo(t)), { n: a } = un, u = r === 2 || r === 3 ? s + a : s, d = fc(u, a), f = qe(-i * d, a), l = qe(o * d, a), g = r & 1 ? "03" : "02", b = zt.fromHex(g + di(u)), k = zt.BASE.multiplyAndAddUnsafe(b, f, l);
    if (!k)
      throw new Error("Cannot recover signature: point at infinify");
    return k.assertValidity(), k;
  }
  toRawBytes(t = !1) {
    return fi(this.toHex(t));
  }
  toHex(t = !1) {
    const n = di(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${di(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!uu(n) || !uu(r))
      throw new Error(t);
    const s = qe(r * r), o = bg(n);
    if (qe(s - o) !== Qt)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new zt(this.x, qe(-this.y));
  }
  double() {
    return rn.fromAffine(this).double().toAffine();
  }
  add(t) {
    return rn.fromAffine(this).add(rn.fromAffine(t)).toAffine();
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiply(t) {
    return rn.fromAffine(this).multiply(t, this).toAffine();
  }
  multiplyAndAddUnsafe(t, n, r) {
    const s = rn.fromAffine(this), o = n === Qt || n === An || this !== zt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = rn.fromAffine(t).multiplyUnsafe(r), a = o.add(i);
    return a.equals(rn.ZERO) ? void 0 : a.toAffine();
  }
}
zt.BASE = new zt(un.Gx, un.Gy);
zt.ZERO = new zt(Qt, Qt);
function xg(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function kg(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Ka(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Qr(n), left: e.subarray(t + 2) };
}
function Sk(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${Ka(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = kg(e.subarray(2)), { data: r, left: s } = kg(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Ka(s)}`);
  return { r: t, s: r };
}
class Zr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Ka(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Zr(Au(s.slice(0, 64)), Au(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = Sk(n ? t : fi(t));
    return new Zr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!Ja(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Ja(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = un.n >> An;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Zr(this.r, qe(-this.s, un.n)) : this;
  }
  toDERRawBytes() {
    return fi(this.toDERHex());
  }
  toDERHex() {
    const t = xg(Ec(this.s)), n = xg(Ec(this.r)), r = t.length / 2, s = n.length / 2, o = Ec(r), i = Ec(s);
    return `30${Ec(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return fi(this.toCompactHex());
  }
  toCompactHex() {
    return di(this.r) + di(this.s);
  }
}
function si(...e) {
  if (!e.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (e.length === 1)
    return e[0];
  const t = e.reduce((r, s) => r + s.length, 0), n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
const xk = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ka(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += xk[e[n]];
  return t;
}
const kk = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function di(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(Qt <= e && e < kk))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function Wa(e) {
  const t = fi(di(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function Ec(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function Au(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function fi(e) {
  if (typeof e != "string")
    throw new TypeError("hexToBytes: expected string, got " + typeof e);
  if (e.length % 2)
    throw new Error("hexToBytes: received invalid unpadded hex" + e.length);
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function Qr(e) {
  return Au(Ka(e));
}
function Jo(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : fi(e);
}
function vg(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && Ja(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function qe(e, t = un.P) {
  const n = e % t;
  return n >= Qt ? n : t + n;
}
function oo(e, t) {
  const { P: n } = un;
  let r = e;
  for (; t-- > Qt; )
    r *= r, r %= n;
  return r;
}
function vk(e) {
  const { P: t } = un, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), u = e * e * e % t, d = u * u * e % t, f = oo(d, Pc) * d % t, l = oo(f, Pc) * d % t, g = oo(l, ai) * u % t, b = oo(g, r) * g % t, k = oo(b, s) * b % t, S = oo(k, i) * k % t, T = oo(S, a) * S % t, O = oo(T, i) * k % t, F = oo(O, Pc) * d % t, E = oo(F, o) * b % t, B = oo(E, n) * u % t, M = oo(B, ai);
  if (M * M % t !== e)
    throw new Error("Cannot find square root");
  return M;
}
function fc(e, t = un.P) {
  if (e === Qt || t <= Qt)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = qe(e, t), r = t, s = Qt, o = An;
  for (; n !== Qt; ) {
    const a = r / n, u = r % n, d = s - o * a;
    r = n, n = u, s = o, o = d;
  }
  if (r !== An)
    throw new Error("invert: does not exist");
  return qe(s, t);
}
function Ak(e, t = un.P) {
  const n = new Array(e.length), r = e.reduce((o, i, a) => i === Qt ? o : (n[a] = o, qe(o * i, t)), An), s = fc(r, t);
  return e.reduceRight((o, i, a) => i === Qt ? o : (n[a] = qe(o * n[a], t), qe(o * i, t)), s), n;
}
function Ek(e) {
  const t = e.length * 8 - Ki * 8, n = Qr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function sp(e, t = !1) {
  const n = Ek(e);
  if (t)
    return n;
  const { n: r } = un;
  return n >= r ? n - r : n;
}
let Va, Hc;
class Xw {
  constructor(t, n) {
    if (this.hashLen = t, this.qByteLen = n, typeof t != "number" || t < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(t).fill(1), this.k = new Uint8Array(t).fill(0), this.counter = 0;
  }
  hmac(...t) {
    return Dn.hmacSha256(this.k, ...t);
  }
  hmacSync(...t) {
    return Hc(this.k, ...t);
  }
  checkSync() {
    if (typeof Hc != "function")
      throw new op("hmacSha256Sync needs to be set");
  }
  incr() {
    if (this.counter >= 1e3)
      throw new Error("Tried 1,000 k values for sign(), all were invalid");
    this.counter += 1;
  }
  async reseed(t = new Uint8Array()) {
    this.k = await this.hmac(this.v, Uint8Array.from([0]), t), this.v = await this.hmac(this.v), t.length !== 0 && (this.k = await this.hmac(this.v, Uint8Array.from([1]), t), this.v = await this.hmac(this.v));
  }
  reseedSync(t = new Uint8Array()) {
    this.checkSync(), this.k = this.hmacSync(this.v, Uint8Array.from([0]), t), this.v = this.hmacSync(this.v), t.length !== 0 && (this.k = this.hmacSync(this.v, Uint8Array.from([1]), t), this.v = this.hmacSync(this.v));
  }
  async generate() {
    this.incr();
    let t = 0;
    const n = [];
    for (; t < this.qByteLen; ) {
      this.v = await this.hmac(this.v);
      const r = this.v.slice();
      n.push(r), t += this.v.length;
    }
    return si(...n);
  }
  generateSync() {
    this.checkSync(), this.incr();
    let t = 0;
    const n = [];
    for (; t < this.qByteLen; ) {
      this.v = this.hmacSync(this.v);
      const r = this.v.slice();
      n.push(r), t += this.v.length;
    }
    return si(...n);
  }
}
function Ja(e) {
  return Qt < e && e < un.n;
}
function uu(e) {
  return Qt < e && e < un.P;
}
function Gw(e, t, n, r = !0) {
  const { n: s } = un, o = sp(e, !0);
  if (!Ja(o))
    return;
  const i = fc(o, s), a = zt.BASE.multiply(o), u = qe(a.x, s);
  if (u === Qt)
    return;
  const d = qe(i * qe(t + n * u, s), s);
  if (d === Qt)
    return;
  let f = new Zr(u, d), l = (a.x === f.r ? 0 : 2) | Number(a.y & An);
  return r && f.hasHighS() && (f = f.normalizeS(), l ^= 1), { sig: f, recovery: l };
}
function Wi(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * Ki)
      throw new Error("Expected 32 bytes of private key");
    t = Au(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== Ki)
      throw new Error("Expected 32 bytes of private key");
    t = Qr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ja(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function ip(e) {
  return e instanceof zt ? (e.assertValidity(), e) : zt.fromHex(e);
}
function qw(e) {
  if (e instanceof Zr)
    return e.assertValidity(), e;
  try {
    return Zr.fromDER(e);
  } catch {
    return Zr.fromCompact(e);
  }
}
function sl(e, t = !1) {
  return zt.fromPrivateKey(e).toRawBytes(t);
}
function $k(e, t, n, r = !1) {
  return zt.fromSignature(e, t, n).toRawBytes(r);
}
function Ag(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === ku || r === vu : n ? r === ku * 2 || r === vu * 2 : e instanceof zt;
}
function ap(e, t, n = !1) {
  if (Ag(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!Ag(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = ip(t);
  return r.assertValidity(), r.multiply(Wi(e)).toRawBytes(n);
}
function Yw(e) {
  const t = e.length > Co ? e.slice(0, Co) : e;
  return Qr(t);
}
function Ik(e) {
  const t = Yw(e), n = qe(t, un.n);
  return Kw(n < Qt ? t : n);
}
function Kw(e) {
  return Wa(e);
}
function Ww(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Jo(e), s = Wi(t), o = [Kw(s), Ik(r)];
  if (n != null) {
    n === !0 && (n = Dn.randomBytes(Co));
    const u = Jo(n);
    if (u.length !== Co)
      throw new Error(`sign: Expected ${Co} bytes of extra data`);
    o.push(u);
  }
  const i = si(...o), a = Yw(r);
  return { seed: i, m: a, d: s };
}
function Jw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function Ck(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Ww(e, t, n.extraEntropy), i = new Xw(Vw, Ki);
  await i.reseed(r);
  let a;
  for (; !(a = Gw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return Jw(a, n);
}
function ed(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Ww(e, t, n.extraEntropy), i = new Xw(Vw, Ki);
  i.reseedSync(r);
  let a;
  for (; !(a = Gw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return Jw(a, n);
}
const Lk = { strict: !0 };
function Tk(e, t, n, r = Lk) {
  let s;
  try {
    s = qw(e), t = Jo(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = sp(t);
  let u;
  try {
    u = ip(n);
  } catch {
    return !1;
  }
  const { n: d } = un, f = fc(i, d), l = qe(a * f, d), g = qe(o * f, d), b = zt.BASE.multiplyAndAddUnsafe(u, l, g);
  return b ? qe(b.x, d) === o : !1;
}
function Eu(e) {
  return qe(Qr(e), un.n);
}
class Za {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Jo(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Qr(n.subarray(0, 32)), s = Qr(n.subarray(32, 64));
    return new Za(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!uu(t) || !Ja(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return di(this.r) + di(this.s);
  }
  toRawBytes() {
    return fi(this.toHex());
  }
}
function Nk(e) {
  return zt.fromPrivateKey(e).toRawX();
}
class Zw {
  constructor(t, n, r = Dn.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Jo(t);
    const { x: s, scalar: o } = this.getScalar(Wi(n));
    if (this.px = s, this.d = o, this.rand = Jo(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = zt.fromPrivateKey(t), r = n.hasEvenY() ? t : un.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return Wa(t ^ Qr(n));
  }
  finalizeNonce(t) {
    const n = qe(Qr(t), un.n);
    if (n === Qt)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new Za(t.x, qe(n + r * s, un.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHash, i = this.initNonce(n, await o(ri.aux, s)), { R: a, rx: u, k: d } = this.finalizeNonce(await o(ri.nonce, i, r, t)), f = Eu(await o(ri.challenge, u, r, t)), l = this.finalizeSig(a, d, f, n);
    return await tb(l, t, r) || this.error(), l;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHashSync, i = this.initNonce(n, o(ri.aux, s)), { R: a, rx: u, k: d } = this.finalizeNonce(o(ri.nonce, i, r, t)), f = Eu(o(ri.challenge, u, r, t)), l = this.finalizeSig(a, d, f, n);
    return nb(l, t, r) || this.error(), l;
  }
}
async function Bk(e, t, n) {
  return new Zw(e, t, n).calc();
}
function Mk(e, t, n) {
  return new Zw(e, t, n).calcSync();
}
function Qw(e, t, n) {
  const r = e instanceof Za, s = r ? e : Za.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Jo(t),
    P: ip(n)
  };
}
function eb(e, t, n, r) {
  const s = zt.BASE.multiplyAndAddUnsafe(t, Wi(n), qe(-r, un.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function tb(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Qw(e, t, n), a = Eu(await Dn.taggedHash(ri.challenge, Wa(r), i.toRawX(), o));
    return eb(r, i, s, a);
  } catch {
    return !1;
  }
}
function nb(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Qw(e, t, n), a = Eu(Dn.taggedHashSync(ri.challenge, Wa(r), i.toRawX(), o));
    return eb(r, i, s, a);
  } catch (r) {
    if (r instanceof op)
      throw r;
    return !1;
  }
}
const _k = {
  Signature: Za,
  getPublicKey: Nk,
  sign: Bk,
  verify: tb,
  signSync: Mk,
  verifySync: nb
};
zt.BASE._setWindowSize(8);
const Rr = {
  node: zw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, ri = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, kl = {}, Dn = {
  bytesToHex: Ka,
  hexToBytes: fi,
  concatBytes: si,
  mod: qe,
  invert: fc,
  isValidPrivateKey(e) {
    try {
      return Wi(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Wa,
  _normalizePrivateKey: Wi,
  hashToPrivateKey: (e) => {
    e = Jo(e);
    const t = Ki + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = qe(Qr(e), un.n - An) + An;
    return Wa(n);
  },
  randomBytes: (e = 32) => {
    if (Rr.web)
      return Rr.web.getRandomValues(new Uint8Array(e));
    if (Rr.node) {
      const { randomBytes: t } = Rr.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Dn.hashToPrivateKey(Dn.randomBytes(Ki + 8)),
  precompute(e = 8, t = zt.BASE) {
    const n = t === zt.BASE ? t : new zt(t.x, t.y);
    return n._setWindowSize(e), n.multiply(Pc), n;
  },
  sha256: async (...e) => {
    if (Rr.web) {
      const t = await Rr.web.subtle.digest("SHA-256", si(...e));
      return new Uint8Array(t);
    } else if (Rr.node) {
      const { createHash: t } = Rr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (Rr.web) {
      const n = await Rr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = si(...t), s = await Rr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Rr.node) {
      const { createHmac: n } = Rr.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = kl[e];
    if (n === void 0) {
      const r = await Dn.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = si(r, r), kl[e] = n;
    }
    return Dn.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof Va != "function")
      throw new op("sha256Sync is undefined, you need to set it");
    let n = kl[e];
    if (n === void 0) {
      const r = Va(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = si(r, r), kl[e] = n;
    }
    return Va(n, ...t);
  },
  _JacobianPoint: rn
};
Object.defineProperties(Dn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return Va;
    },
    set(e) {
      Va || (Va = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return Hc;
    },
    set(e) {
      Hc || (Hc = e);
    }
  }
});
const Pk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: un,
  Point: zt,
  Signature: Zr,
  getPublicKey: sl,
  getSharedSecret: ap,
  recoverPublicKey: $k,
  schnorr: _k,
  sign: Ck,
  signSync: ed,
  utils: Dn,
  verify: Tk
}, Symbol.toStringTag, { value: "Module" }));
var il = {};
il.byteLength = Fk;
var Hk = il.toByteArray = Rk, Ok = il.fromByteArray = Xk, Vo = [], io = [], Uk = typeof Uint8Array < "u" ? Uint8Array : Array, Vd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Ca = 0, Dk = Vd.length; Ca < Dk; ++Ca)
  Vo[Ca] = Vd[Ca], io[Vd.charCodeAt(Ca)] = Ca;
io[45] = 62;
io[95] = 63;
function rb(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function Fk(e) {
  var t = rb(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function jk(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function Rk(e) {
  var t, n = rb(e), r = n[0], s = n[1], o = new Uk(jk(e, r, s)), i = 0, a = s > 0 ? r - 4 : r, u;
  for (u = 0; u < a; u += 4)
    t = io[e.charCodeAt(u)] << 18 | io[e.charCodeAt(u + 1)] << 12 | io[e.charCodeAt(u + 2)] << 6 | io[e.charCodeAt(u + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = io[e.charCodeAt(u)] << 2 | io[e.charCodeAt(u + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = io[e.charCodeAt(u)] << 10 | io[e.charCodeAt(u + 1)] << 4 | io[e.charCodeAt(u + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function zk(e) {
  return Vo[e >> 18 & 63] + Vo[e >> 12 & 63] + Vo[e >> 6 & 63] + Vo[e & 63];
}
function Vk(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(zk(r));
  return s.join("");
}
function Xk(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(Vk(e, i, i + o > a ? a : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    Vo[t >> 2] + Vo[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    Vo[t >> 10] + Vo[t >> 4 & 63] + Vo[t << 2 & 63] + "="
  )), s.join("");
}
function Gk() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const qk = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Yk() {
  if (Gk())
    return {
      lib: crypto.subtle,
      name: "subtleCrypto"
    };
  try {
    return {
      lib: require("crypto"),
      name: "nodeCrypto"
    };
  } catch {
    throw new Error(qk);
  }
}
class Kk {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array(Wo(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array(Wo(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class Wk {
  constructor(t) {
    this.subtleCrypto = t;
  }
  async encrypt(t, n, r, s) {
    let o, i;
    if (t === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (t === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), u = await this.subtleCrypto.encrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(u);
  }
  async decrypt(t, n, r, s) {
    let o, i;
    if (t === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (t === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), u = await this.subtleCrypto.decrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(u);
  }
}
async function ob() {
  const e = await Yk();
  return e.name === "subtleCrypto" ? new Wk(e.lib) : new Kk(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function Jk(e) {
  if (e.length >= 255)
    throw new TypeError("Alphabet too long");
  for (var t = new Uint8Array(256), n = 0; n < t.length; n++)
    t[n] = 255;
  for (var r = 0; r < e.length; r++) {
    var s = e.charAt(r), o = s.charCodeAt(0);
    if (t[o] !== 255)
      throw new TypeError(s + " is ambiguous");
    t[o] = r;
  }
  var i = e.length, a = e.charAt(0), u = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function f(b) {
    if (b instanceof Uint8Array || (ArrayBuffer.isView(b) ? b = new Uint8Array(b.buffer, b.byteOffset, b.byteLength) : Array.isArray(b) && (b = Uint8Array.from(b))), !(b instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (b.length === 0)
      return "";
    for (var k = 0, S = 0, T = 0, O = b.length; T !== O && b[T] === 0; )
      T++, k++;
    for (var F = (O - T) * d + 1 >>> 0, E = new Uint8Array(F); T !== O; ) {
      for (var B = b[T], M = 0, H = F - 1; (B !== 0 || M < S) && H !== -1; H--, M++)
        B += 256 * E[H] >>> 0, E[H] = B % i >>> 0, B = B / i >>> 0;
      if (B !== 0)
        throw new Error("Non-zero carry");
      S = M, T++;
    }
    for (var re = F - S; re !== F && E[re] === 0; )
      re++;
    for (var X = a.repeat(k); re < F; ++re)
      X += e.charAt(E[re]);
    return X;
  }
  function l(b) {
    if (typeof b != "string")
      throw new TypeError("Expected String");
    if (b.length === 0)
      return new Uint8Array();
    for (var k = 0, S = 0, T = 0; b[k] === a; )
      S++, k++;
    for (var O = (b.length - k) * u + 1 >>> 0, F = new Uint8Array(O); b[k]; ) {
      var E = b.charCodeAt(k);
      if (E > 255)
        return;
      var B = t[E];
      if (B === 255)
        return;
      for (var M = 0, H = O - 1; (B !== 0 || M < T) && H !== -1; H--, M++)
        B += i * F[H] >>> 0, F[H] = B % 256 >>> 0, B = B / 256 >>> 0;
      if (B !== 0)
        throw new Error("Non-zero carry");
      T = M, k++;
    }
    for (var re = O - T; re !== O && F[re] === 0; )
      re++;
    for (var X = new Uint8Array(S + (O - re)), z = S; re !== O; )
      X[z++] = F[re++];
    return X;
  }
  function g(b) {
    var k = l(b);
    if (k)
      return k;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: f,
    decodeUnsafe: l,
    decode: g
  };
}
var sb = Jk;
const Zk = sb, Qk = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var ev = Zk(Qk);
const tv = /* @__PURE__ */ Cw(ev), nv = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), ib = Uint8Array.from({ length: 16 }, (e, t) => t), rv = ib.map((e) => (9 * e + 5) % 16);
let cp = [ib], lp = [rv];
for (let e = 0; e < 4; e++)
  for (let t of [cp, lp])
    t.push(t[e].map((n) => nv[n]));
const ab = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), ov = cp.map((e, t) => e.map((n) => ab[t][n])), sv = lp.map((e, t) => e.map((n) => ab[t][n])), iv = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), av = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), vl = (e, t) => e << t | e >>> 32 - t;
function Eg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Al = new Uint32Array(16);
let cv = class extends rp {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let b = 0; b < 16; b++, n += 4)
      Al[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, S = iv[b], T = av[b], O = cp[b], F = lp[b], E = ov[b], B = sv[b];
      for (let M = 0; M < 16; M++) {
        const H = vl(r + Eg(b, o, a, d) + Al[O[M]] + S, E[M]) + l | 0;
        r = l, l = d, d = vl(a, 10) | 0, a = o, o = H;
      }
      for (let M = 0; M < 16; M++) {
        const H = vl(s + Eg(k, i, u, f) + Al[F[M]] + T, B[M]) + g | 0;
        s = g, g = f, f = vl(u, 10) | 0, u = i, i = H;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Al.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const lv = la(() => new cv());
function uv(e) {
  return lv(e);
}
const El = BigInt(2 ** 32 - 1), Gf = BigInt(32);
function cb(e, t = !1) {
  return t ? { h: Number(e & El), l: Number(e >> Gf & El) } : { h: Number(e >> Gf & El) | 0, l: Number(e & El) | 0 };
}
function dv(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = cb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const fv = (e, t) => BigInt(e >>> 0) << Gf | BigInt(t >>> 0), hv = (e, t, n) => e >>> n, pv = (e, t, n) => e << 32 - n | t >>> n, gv = (e, t, n) => e >>> n | t << 32 - n, yv = (e, t, n) => e << 32 - n | t >>> n, mv = (e, t, n) => e << 64 - n | t >>> n - 32, wv = (e, t, n) => e >>> n - 32 | t << 64 - n, bv = (e, t) => t, Sv = (e, t) => e, xv = (e, t, n) => e << n | t >>> 32 - n, kv = (e, t, n) => t << n | e >>> 32 - n, vv = (e, t, n) => t << n - 32 | e >>> 64 - n, Av = (e, t, n) => e << n - 32 | t >>> 64 - n;
function Ev(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const $v = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), Iv = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, Cv = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Lv = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, Tv = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Nv = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Bt = {
  fromBig: cb,
  split: dv,
  toBig: fv,
  shrSH: hv,
  shrSL: pv,
  rotrSH: gv,
  rotrSL: yv,
  rotrBH: mv,
  rotrBL: wv,
  rotr32H: bv,
  rotr32L: Sv,
  rotlSH: xv,
  rotlSL: kv,
  rotlBH: vv,
  rotlBL: Av,
  add: Ev,
  add3L: $v,
  add3H: Iv,
  add4L: Cv,
  add4H: Lv,
  add5H: Nv,
  add5L: Tv
}, [Bv, Mv] = Bt.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), _s = new Uint32Array(80), Ps = new Uint32Array(80);
let td = class extends rp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: S, Hl: T } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = T | 0;
  }
  process(t, n) {
    for (let E = 0; E < 16; E++, n += 4)
      _s[E] = t.getUint32(n), Ps[E] = t.getUint32(n += 4);
    for (let E = 16; E < 80; E++) {
      const B = _s[E - 15] | 0, M = Ps[E - 15] | 0, H = Bt.rotrSH(B, M, 1) ^ Bt.rotrSH(B, M, 8) ^ Bt.shrSH(B, M, 7), re = Bt.rotrSL(B, M, 1) ^ Bt.rotrSL(B, M, 8) ^ Bt.shrSL(B, M, 7), X = _s[E - 2] | 0, z = Ps[E - 2] | 0, w = Bt.rotrSH(X, z, 19) ^ Bt.rotrBH(X, z, 61) ^ Bt.shrSH(X, z, 6), $ = Bt.rotrSL(X, z, 19) ^ Bt.rotrBL(X, z, 61) ^ Bt.shrSL(X, z, 6), W = Bt.add4L(re, $, Ps[E - 7], Ps[E - 16]), R = Bt.add4H(W, H, w, _s[E - 7], _s[E - 16]);
      _s[E] = R | 0, Ps[E] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: S, Gl: T, Hh: O, Hl: F } = this;
    for (let E = 0; E < 80; E++) {
      const B = Bt.rotrSH(l, g, 14) ^ Bt.rotrSH(l, g, 18) ^ Bt.rotrBH(l, g, 41), M = Bt.rotrSL(l, g, 14) ^ Bt.rotrSL(l, g, 18) ^ Bt.rotrBL(l, g, 41), H = l & b ^ ~l & S, re = g & k ^ ~g & T, X = Bt.add5L(F, M, re, Mv[E], Ps[E]), z = Bt.add5H(X, O, B, H, Bv[E], _s[E]), w = X | 0, $ = Bt.rotrSH(r, s, 28) ^ Bt.rotrBH(r, s, 34) ^ Bt.rotrBH(r, s, 39), W = Bt.rotrSL(r, s, 28) ^ Bt.rotrBL(r, s, 34) ^ Bt.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      O = S | 0, F = T | 0, S = b | 0, T = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Bt.add(d | 0, f | 0, z | 0, w | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Bt.add3L(w, W, ne);
      r = Bt.add3H(J, z, $, R), s = J | 0;
    }
    ({ h: r, l: s } = Bt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Bt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Bt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Bt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Bt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Bt.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: S, l: T } = Bt.add(this.Gh | 0, this.Gl | 0, S | 0, T | 0), { h: O, l: F } = Bt.add(this.Hh | 0, this.Hl | 0, O | 0, F | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, S, T, O, F);
  }
  roundClean() {
    _s.fill(0), Ps.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, _v = class extends td {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, Pv = class extends td {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Hv = class extends td {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Ov = la(() => new td());
la(() => new _v());
la(() => new Pv());
la(() => new Hv());
function lb(e) {
  return Ya(e);
}
function Uv(e) {
  return Ov(e);
}
const Dv = 0;
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Qu.create(Ya, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Fv() {
  return ft(Dn.randomPrivateKey());
}
function jv(e) {
  const t = Ya(Ya(e));
  return tv.encode(Wo(e, t).slice(0, e.length + 4));
}
function Rv(e, t) {
  return jv(Wo(new Uint8Array([e]), t.slice(0, 20)));
}
function ub(e, t = Dv) {
  const n = typeof e == "string" ? tn(e) : e, r = uv(lb(n));
  return Rv(t, r);
}
function db(e) {
  const t = tp(e);
  return ft(sl(t.slice(0, 32), !0));
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Qu.create(Ya, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var $u;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})($u || ($u = {}));
async function zv(e, t, n) {
  return await (await ob()).encrypt("aes-256-cbc", t, e, n);
}
async function Vv(e, t, n) {
  return await (await ob()).decrypt("aes-256-cbc", t, e, n);
}
function fb(e, t) {
  return Qu(Ya, e, t);
}
function Xv(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function hb(e) {
  const t = Uv(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function Gv(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function qv(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: $u.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: $u.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !Gv(e))
    return t;
  try {
    return zt.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function Yv(e, t, n, r) {
  const s = qv(e);
  if (!s.result)
    throw s;
  const o = Dn.randomPrivateKey(), i = sl(o, !0);
  let a = ap(o, e, !0);
  a = a.slice(1);
  const u = hb(a), d = Dn.randomBytes(16), f = await zv(d, u.encryptionKey, t), l = Wo(d, i, f), g = fb(u.hmacKey, l);
  let b;
  if (!r || r === "hex")
    b = ft(f);
  else if (r === "base64")
    b = Ok(f);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const k = {
    iv: ft(d),
    ephemeralPK: ft(i),
    cipherText: b,
    mac: ft(g),
    wasString: n
  };
  return r && r !== "hex" && (k.cipherTextEncoding = r), k;
}
async function pb(e, t) {
  if (!t.ephemeralPK)
    throw new hg("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = ap(e, n, !0);
  r = r.slice(1);
  const s = hb(r), o = tn(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = tn(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = Hk(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const a = Wo(o, tn(n), i), u = fb(s.hmacKey, a), d = tn(t.mac);
  if (!Xv(d, u))
    throw new hg("Decryption failed: failure in MAC check");
  const f = await Vv(o, s.encryptionKey, i);
  return t.wasString ? ol(f) : f;
}
function Kv(e, t) {
  const n = typeof t == "string" ? ca(t) : t, r = db(e), s = lb(n), o = ed(s, e);
  return {
    signature: ft(o),
    publicKey: r
  };
}
async function Wv(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = db(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? ca(e) : e, i = await Yv(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const u = Kv(r, a), d = {
      signature: u.signature,
      publicKey: u.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function Jv(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return pb(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var dr = {}, Qa = {}, Ir = {};
Object.defineProperty(Ir, "__esModule", { value: !0 });
Ir.decode = Ir.encode = Ir.unescape = Ir.escape = Ir.pad = void 0;
const gb = il;
function up(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
Ir.pad = up;
function yb(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
Ir.escape = yb;
function mb(e) {
  return up(e).replace(/-/g, "+").replace(/_/g, "/");
}
Ir.unescape = mb;
function Zv(e) {
  return yb((0, gb.fromByteArray)(new TextEncoder().encode(e)));
}
Ir.encode = Zv;
function Qv(e) {
  return new TextDecoder().decode((0, gb.toByteArray)(up(mb(e))));
}
Ir.decode = Qv;
var nd = {}, rd = {}, wb = {}, bs = {}, od = {};
Object.defineProperty(od, "__esModule", { value: !0 });
od.crypto = void 0;
od.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = a, e.u8 = u, e.u32 = d, e.clean = f, e.createView = l, e.rotr = g, e.rotl = b, e.byteSwap = k, e.byteSwap32 = S, e.bytesToHex = F, e.hexToBytes = M, e.asyncLoop = re, e.utf8ToBytes = X, e.bytesToUtf8 = z, e.toBytes = w, e.kdfInputToBytes = $, e.concatBytes = W, e.checkOpts = R, e.createHasher = J, e.createOptHasher = le, e.createXOFer = He, e.randomBytes = ze;
  const t = od;
  function n(C) {
    return C instanceof Uint8Array || ArrayBuffer.isView(C) && C.constructor.name === "Uint8Array";
  }
  function r(C) {
    if (!Number.isSafeInteger(C) || C < 0)
      throw new Error("positive integer expected, got " + C);
  }
  function s(C, ...P) {
    if (!n(C))
      throw new Error("Uint8Array expected");
    if (P.length > 0 && !P.includes(C.length))
      throw new Error("Uint8Array expected of length " + P + ", got length=" + C.length);
  }
  function o(C) {
    if (typeof C != "function" || typeof C.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(C.outputLen), r(C.blockLen);
  }
  function i(C, P = !0) {
    if (C.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (P && C.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a(C, P) {
    s(C);
    const de = P.outputLen;
    if (C.length < de)
      throw new Error("digestInto() expects output buffer of length at least " + de);
  }
  function u(C) {
    return new Uint8Array(C.buffer, C.byteOffset, C.byteLength);
  }
  function d(C) {
    return new Uint32Array(C.buffer, C.byteOffset, Math.floor(C.byteLength / 4));
  }
  function f(...C) {
    for (let P = 0; P < C.length; P++)
      C[P].fill(0);
  }
  function l(C) {
    return new DataView(C.buffer, C.byteOffset, C.byteLength);
  }
  function g(C, P) {
    return C << 32 - P | C >>> P;
  }
  function b(C, P) {
    return C << P | C >>> 32 - P >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function k(C) {
    return C << 24 & 4278190080 | C << 8 & 16711680 | C >>> 8 & 65280 | C >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? (C) => C : (C) => k(C), e.byteSwapIfBE = e.swap8IfBE;
  function S(C) {
    for (let P = 0; P < C.length; P++)
      C[P] = k(C[P]);
    return C;
  }
  e.swap32IfBE = e.isLE ? (C) => C : S;
  const T = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", O = /* @__PURE__ */ Array.from({ length: 256 }, (C, P) => P.toString(16).padStart(2, "0"));
  function F(C) {
    if (s(C), T)
      return C.toHex();
    let P = "";
    for (let de = 0; de < C.length; de++)
      P += O[C[de]];
    return P;
  }
  const E = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function B(C) {
    if (C >= E._0 && C <= E._9)
      return C - E._0;
    if (C >= E.A && C <= E.F)
      return C - (E.A - 10);
    if (C >= E.a && C <= E.f)
      return C - (E.a - 10);
  }
  function M(C) {
    if (typeof C != "string")
      throw new Error("hex string expected, got " + typeof C);
    if (T)
      return Uint8Array.fromHex(C);
    const P = C.length, de = P / 2;
    if (P % 2)
      throw new Error("hex string expected, got unpadded hex of length " + P);
    const Ie = new Uint8Array(de);
    for (let Ne = 0, Ze = 0; Ne < de; Ne++, Ze += 2) {
      const qt = B(C.charCodeAt(Ze)), nt = B(C.charCodeAt(Ze + 1));
      if (qt === void 0 || nt === void 0) {
        const Ae = C[Ze] + C[Ze + 1];
        throw new Error('hex string expected, got non-hex character "' + Ae + '" at index ' + Ze);
      }
      Ie[Ne] = qt * 16 + nt;
    }
    return Ie;
  }
  const H = async () => {
  };
  e.nextTick = H;
  async function re(C, P, de) {
    let Ie = Date.now();
    for (let Ne = 0; Ne < C; Ne++) {
      de(Ne);
      const Ze = Date.now() - Ie;
      Ze >= 0 && Ze < P || (await (0, e.nextTick)(), Ie += Ze);
    }
  }
  function X(C) {
    if (typeof C != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(C));
  }
  function z(C) {
    return new TextDecoder().decode(C);
  }
  function w(C) {
    return typeof C == "string" && (C = X(C)), s(C), C;
  }
  function $(C) {
    return typeof C == "string" && (C = X(C)), s(C), C;
  }
  function W(...C) {
    let P = 0;
    for (let Ie = 0; Ie < C.length; Ie++) {
      const Ne = C[Ie];
      s(Ne), P += Ne.length;
    }
    const de = new Uint8Array(P);
    for (let Ie = 0, Ne = 0; Ie < C.length; Ie++) {
      const Ze = C[Ie];
      de.set(Ze, Ne), Ne += Ze.length;
    }
    return de;
  }
  function R(C, P) {
    if (P !== void 0 && {}.toString.call(P) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(C, P);
  }
  class ne {
  }
  e.Hash = ne;
  function J(C) {
    const P = (Ie) => C().update(w(Ie)).digest(), de = C();
    return P.outputLen = de.outputLen, P.blockLen = de.blockLen, P.create = () => C(), P;
  }
  function le(C) {
    const P = (Ie, Ne) => C(Ne).update(w(Ie)).digest(), de = C({});
    return P.outputLen = de.outputLen, P.blockLen = de.blockLen, P.create = (Ie) => C(Ie), P;
  }
  function He(C) {
    const P = (Ie, Ne) => C(Ne).update(w(Ie)).digest(), de = C({});
    return P.outputLen = de.outputLen, P.blockLen = de.blockLen, P.create = (Ie) => C(Ie), P;
  }
  e.wrapConstructor = J, e.wrapConstructorWithOpts = le, e.wrapXOFConstructorWithOpts = He;
  function ze(C = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(C));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(C));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(bs);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = bs;
  class n extends t.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, t.ahash)(o);
      const a = (0, t.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const u = this.blockLen, d = new Uint8Array(u);
      d.set(a.length > u ? o.create().update(a).digest() : a);
      for (let f = 0; f < d.length; f++)
        d[f] ^= 54;
      this.iHash.update(d), this.oHash = o.create();
      for (let f = 0; f < d.length; f++)
        d[f] ^= 106;
      this.oHash.update(d), (0, t.clean)(d);
    }
    update(o) {
      return (0, t.aexists)(this), this.iHash.update(o), this;
    }
    digestInto(o) {
      (0, t.aexists)(this), (0, t.abytes)(o, this.outputLen), this.finished = !0, this.iHash.digestInto(o), this.oHash.update(o), this.oHash.digestInto(o), this.destroy();
    }
    digest() {
      const o = new Uint8Array(this.oHash.outputLen);
      return this.digestInto(o), o;
    }
    _cloneInto(o) {
      o || (o = Object.create(Object.getPrototypeOf(this), {}));
      const { oHash: i, iHash: a, finished: u, destroyed: d, blockLen: f, outputLen: l } = this;
      return o = o, o.finished = u, o.destroyed = d, o.blockLen = f, o.outputLen = l, o.oHash = i._cloneInto(o.oHash), o.iHash = a._cloneInto(o.iHash), o;
    }
    clone() {
      return this._cloneInto();
    }
    destroy() {
      this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
    }
  }
  e.HMAC = n;
  const r = (s, o, i) => new n(s, o).update(i).digest();
  e.hmac = r, e.hmac.create = (s, o) => new n(s, o);
})(wb);
var Wr = {}, gn = {}, Cr = {};
Object.defineProperty(Cr, "__esModule", { value: !0 });
Cr.SHA512_IV = Cr.SHA384_IV = Cr.SHA224_IV = Cr.SHA256_IV = Cr.HashMD = void 0;
Cr.setBigUint64 = bb;
Cr.Chi = eA;
Cr.Maj = tA;
const Uo = bs;
function bb(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
function eA(e, t, n) {
  return e & t ^ ~e & n;
}
function tA(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
let nA = class extends Uo.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, Uo.createView)(this.buffer);
  }
  update(t) {
    (0, Uo.aexists)(this), t = (0, Uo.toBytes)(t), (0, Uo.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = (0, Uo.createView)(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, Uo.aexists)(this), (0, Uo.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Uo.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    bb(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, Uo.createView)(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = a, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
};
Cr.HashMD = nA;
Cr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
Cr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
Cr.SHA384_IV = Uint32Array.from([
  3418070365,
  3238371032,
  1654270250,
  914150663,
  2438529370,
  812702999,
  355462360,
  4144912697,
  1731405415,
  4290775857,
  2394180231,
  1750603025,
  3675008525,
  1694076839,
  1203062813,
  3204075428
]);
Cr.SHA512_IV = Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);
var $t = {};
Object.defineProperty($t, "__esModule", { value: !0 });
$t.toBig = $t.shrSL = $t.shrSH = $t.rotrSL = $t.rotrSH = $t.rotrBL = $t.rotrBH = $t.rotr32L = $t.rotr32H = $t.rotlSL = $t.rotlSH = $t.rotlBL = $t.rotlBH = $t.add5L = $t.add5H = $t.add4L = $t.add4H = $t.add3L = $t.add3H = void 0;
$t.add = _b;
$t.fromBig = dp;
$t.split = Sb;
const $l = /* @__PURE__ */ BigInt(2 ** 32 - 1), qf = /* @__PURE__ */ BigInt(32);
function dp(e, t = !1) {
  return t ? { h: Number(e & $l), l: Number(e >> qf & $l) } : { h: Number(e >> qf & $l) | 0, l: Number(e & $l) | 0 };
}
function Sb(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = dp(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const xb = (e, t) => BigInt(e >>> 0) << qf | BigInt(t >>> 0);
$t.toBig = xb;
const kb = (e, t, n) => e >>> n;
$t.shrSH = kb;
const vb = (e, t, n) => e << 32 - n | t >>> n;
$t.shrSL = vb;
const Ab = (e, t, n) => e >>> n | t << 32 - n;
$t.rotrSH = Ab;
const Eb = (e, t, n) => e << 32 - n | t >>> n;
$t.rotrSL = Eb;
const $b = (e, t, n) => e << 64 - n | t >>> n - 32;
$t.rotrBH = $b;
const Ib = (e, t, n) => e >>> n - 32 | t << 64 - n;
$t.rotrBL = Ib;
const Cb = (e, t) => t;
$t.rotr32H = Cb;
const Lb = (e, t) => e;
$t.rotr32L = Lb;
const Tb = (e, t, n) => e << n | t >>> 32 - n;
$t.rotlSH = Tb;
const Nb = (e, t, n) => t << n | e >>> 32 - n;
$t.rotlSL = Nb;
const Bb = (e, t, n) => t << n - 32 | e >>> 64 - n;
$t.rotlBH = Bb;
const Mb = (e, t, n) => e << n - 32 | t >>> 64 - n;
$t.rotlBL = Mb;
function _b(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Pb = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
$t.add3L = Pb;
const Hb = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
$t.add3H = Hb;
const Ob = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
$t.add4L = Ob;
const Ub = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
$t.add4H = Ub;
const Db = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
$t.add5L = Db;
const Fb = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
$t.add5H = Fb;
const rA = {
  fromBig: dp,
  split: Sb,
  toBig: xb,
  shrSH: kb,
  shrSL: vb,
  rotrSH: Ab,
  rotrSL: Eb,
  rotrBH: $b,
  rotrBL: Ib,
  rotr32H: Cb,
  rotr32L: Lb,
  rotlSH: Tb,
  rotlSL: Nb,
  rotlBH: Bb,
  rotlBL: Mb,
  add: _b,
  add3L: Pb,
  add3H: Hb,
  add4L: Ob,
  add4H: Ub,
  add5H: Fb,
  add5L: Db
};
$t.default = rA;
Object.defineProperty(gn, "__esModule", { value: !0 });
gn.sha512_224 = gn.sha512_256 = gn.sha384 = gn.sha512 = gn.sha224 = gn.sha256 = gn.SHA512_256 = gn.SHA512_224 = gn.SHA384 = gn.SHA512 = gn.SHA224 = gn.SHA256 = void 0;
const dt = Cr, Mt = $t, Xn = bs, oA = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), Hs = /* @__PURE__ */ new Uint32Array(64);
let fp = class extends dt.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = dt.SHA256_IV[0] | 0, this.B = dt.SHA256_IV[1] | 0, this.C = dt.SHA256_IV[2] | 0, this.D = dt.SHA256_IV[3] | 0, this.E = dt.SHA256_IV[4] | 0, this.F = dt.SHA256_IV[5] | 0, this.G = dt.SHA256_IV[6] | 0, this.H = dt.SHA256_IV[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Hs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Hs[l - 15], b = Hs[l - 2], k = (0, Xn.rotr)(g, 7) ^ (0, Xn.rotr)(g, 18) ^ g >>> 3, S = (0, Xn.rotr)(b, 17) ^ (0, Xn.rotr)(b, 19) ^ b >>> 10;
      Hs[l] = S + Hs[l - 7] + k + Hs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = (0, Xn.rotr)(a, 6) ^ (0, Xn.rotr)(a, 11) ^ (0, Xn.rotr)(a, 25), b = f + g + (0, dt.Chi)(a, u, d) + oA[l] + Hs[l] | 0, S = ((0, Xn.rotr)(r, 2) ^ (0, Xn.rotr)(r, 13) ^ (0, Xn.rotr)(r, 22)) + (0, dt.Maj)(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    (0, Xn.clean)(Hs);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Xn.clean)(this.buffer);
  }
};
gn.SHA256 = fp;
let jb = class extends fp {
  constructor() {
    super(28), this.A = dt.SHA224_IV[0] | 0, this.B = dt.SHA224_IV[1] | 0, this.C = dt.SHA224_IV[2] | 0, this.D = dt.SHA224_IV[3] | 0, this.E = dt.SHA224_IV[4] | 0, this.F = dt.SHA224_IV[5] | 0, this.G = dt.SHA224_IV[6] | 0, this.H = dt.SHA224_IV[7] | 0;
  }
};
gn.SHA224 = jb;
const Rb = Mt.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), sA = Rb[0], iA = Rb[1], Os = /* @__PURE__ */ new Uint32Array(80), Us = /* @__PURE__ */ new Uint32Array(80);
let al = class extends dt.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = dt.SHA512_IV[0] | 0, this.Al = dt.SHA512_IV[1] | 0, this.Bh = dt.SHA512_IV[2] | 0, this.Bl = dt.SHA512_IV[3] | 0, this.Ch = dt.SHA512_IV[4] | 0, this.Cl = dt.SHA512_IV[5] | 0, this.Dh = dt.SHA512_IV[6] | 0, this.Dl = dt.SHA512_IV[7] | 0, this.Eh = dt.SHA512_IV[8] | 0, this.El = dt.SHA512_IV[9] | 0, this.Fh = dt.SHA512_IV[10] | 0, this.Fl = dt.SHA512_IV[11] | 0, this.Gh = dt.SHA512_IV[12] | 0, this.Gl = dt.SHA512_IV[13] | 0, this.Hh = dt.SHA512_IV[14] | 0, this.Hl = dt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: S, Hl: T } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = T | 0;
  }
  process(t, n) {
    for (let E = 0; E < 16; E++, n += 4)
      Os[E] = t.getUint32(n), Us[E] = t.getUint32(n += 4);
    for (let E = 16; E < 80; E++) {
      const B = Os[E - 15] | 0, M = Us[E - 15] | 0, H = Mt.rotrSH(B, M, 1) ^ Mt.rotrSH(B, M, 8) ^ Mt.shrSH(B, M, 7), re = Mt.rotrSL(B, M, 1) ^ Mt.rotrSL(B, M, 8) ^ Mt.shrSL(B, M, 7), X = Os[E - 2] | 0, z = Us[E - 2] | 0, w = Mt.rotrSH(X, z, 19) ^ Mt.rotrBH(X, z, 61) ^ Mt.shrSH(X, z, 6), $ = Mt.rotrSL(X, z, 19) ^ Mt.rotrBL(X, z, 61) ^ Mt.shrSL(X, z, 6), W = Mt.add4L(re, $, Us[E - 7], Us[E - 16]), R = Mt.add4H(W, H, w, Os[E - 7], Os[E - 16]);
      Os[E] = R | 0, Us[E] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: S, Gl: T, Hh: O, Hl: F } = this;
    for (let E = 0; E < 80; E++) {
      const B = Mt.rotrSH(l, g, 14) ^ Mt.rotrSH(l, g, 18) ^ Mt.rotrBH(l, g, 41), M = Mt.rotrSL(l, g, 14) ^ Mt.rotrSL(l, g, 18) ^ Mt.rotrBL(l, g, 41), H = l & b ^ ~l & S, re = g & k ^ ~g & T, X = Mt.add5L(F, M, re, iA[E], Us[E]), z = Mt.add5H(X, O, B, H, sA[E], Os[E]), w = X | 0, $ = Mt.rotrSH(r, s, 28) ^ Mt.rotrBH(r, s, 34) ^ Mt.rotrBH(r, s, 39), W = Mt.rotrSL(r, s, 28) ^ Mt.rotrBL(r, s, 34) ^ Mt.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      O = S | 0, F = T | 0, S = b | 0, T = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Mt.add(d | 0, f | 0, z | 0, w | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Mt.add3L(w, W, ne);
      r = Mt.add3H(J, z, $, R), s = J | 0;
    }
    ({ h: r, l: s } = Mt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Mt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Mt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Mt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Mt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Mt.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: S, l: T } = Mt.add(this.Gh | 0, this.Gl | 0, S | 0, T | 0), { h: O, l: F } = Mt.add(this.Hh | 0, this.Hl | 0, O | 0, F | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, S, T, O, F);
  }
  roundClean() {
    (0, Xn.clean)(Os, Us);
  }
  destroy() {
    (0, Xn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
gn.SHA512 = al;
let zb = class extends al {
  constructor() {
    super(48), this.Ah = dt.SHA384_IV[0] | 0, this.Al = dt.SHA384_IV[1] | 0, this.Bh = dt.SHA384_IV[2] | 0, this.Bl = dt.SHA384_IV[3] | 0, this.Ch = dt.SHA384_IV[4] | 0, this.Cl = dt.SHA384_IV[5] | 0, this.Dh = dt.SHA384_IV[6] | 0, this.Dl = dt.SHA384_IV[7] | 0, this.Eh = dt.SHA384_IV[8] | 0, this.El = dt.SHA384_IV[9] | 0, this.Fh = dt.SHA384_IV[10] | 0, this.Fl = dt.SHA384_IV[11] | 0, this.Gh = dt.SHA384_IV[12] | 0, this.Gl = dt.SHA384_IV[13] | 0, this.Hh = dt.SHA384_IV[14] | 0, this.Hl = dt.SHA384_IV[15] | 0;
  }
};
gn.SHA384 = zb;
const gr = /* @__PURE__ */ Uint32Array.from([
  2352822216,
  424955298,
  1944164710,
  2312950998,
  502970286,
  855612546,
  1738396948,
  1479516111,
  258812777,
  2077511080,
  2011393907,
  79989058,
  1067287976,
  1780299464,
  286451373,
  2446758561
]), yr = /* @__PURE__ */ Uint32Array.from([
  573645204,
  4230739756,
  2673172387,
  3360449730,
  596883563,
  1867755857,
  2520282905,
  1497426621,
  2519219938,
  2827943907,
  3193839141,
  1401305490,
  721525244,
  746961066,
  246885852,
  2177182882
]);
let Vb = class extends al {
  constructor() {
    super(28), this.Ah = gr[0] | 0, this.Al = gr[1] | 0, this.Bh = gr[2] | 0, this.Bl = gr[3] | 0, this.Ch = gr[4] | 0, this.Cl = gr[5] | 0, this.Dh = gr[6] | 0, this.Dl = gr[7] | 0, this.Eh = gr[8] | 0, this.El = gr[9] | 0, this.Fh = gr[10] | 0, this.Fl = gr[11] | 0, this.Gh = gr[12] | 0, this.Gl = gr[13] | 0, this.Hh = gr[14] | 0, this.Hl = gr[15] | 0;
  }
};
gn.SHA512_224 = Vb;
let Xb = class extends al {
  constructor() {
    super(32), this.Ah = yr[0] | 0, this.Al = yr[1] | 0, this.Bh = yr[2] | 0, this.Bl = yr[3] | 0, this.Ch = yr[4] | 0, this.Cl = yr[5] | 0, this.Dh = yr[6] | 0, this.Dl = yr[7] | 0, this.Eh = yr[8] | 0, this.El = yr[9] | 0, this.Fh = yr[10] | 0, this.Fl = yr[11] | 0, this.Gh = yr[12] | 0, this.Gl = yr[13] | 0, this.Hh = yr[14] | 0, this.Hl = yr[15] | 0;
  }
};
gn.SHA512_256 = Xb;
gn.sha256 = (0, Xn.createHasher)(() => new fp());
gn.sha224 = (0, Xn.createHasher)(() => new jb());
gn.sha512 = (0, Xn.createHasher)(() => new al());
gn.sha384 = (0, Xn.createHasher)(() => new zb());
gn.sha512_256 = (0, Xn.createHasher)(() => new Xb());
gn.sha512_224 = (0, Xn.createHasher)(() => new Vb());
Object.defineProperty(Wr, "__esModule", { value: !0 });
Wr.sha224 = Wr.SHA224 = Wr.sha256 = Wr.SHA256 = void 0;
const sd = gn;
Wr.SHA256 = sd.SHA256;
Wr.sha256 = sd.sha256;
Wr.SHA224 = sd.SHA224;
Wr.sha224 = sd.sha224;
const aA = /* @__PURE__ */ Lw(Pk);
var ec = {};
Object.defineProperty(ec, "__esModule", { value: !0 });
ec.joseToDer = ec.derToJose = void 0;
const Gb = il, qb = Ir;
function Xd(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const cA = {
  ES256: Xd(256),
  ES384: Xd(384),
  ES512: Xd(521)
};
function Yb(e) {
  const t = cA[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const Iu = 128, Kb = 0, lA = 32, uA = 16, dA = 2, Wb = uA | lA | Kb << 6, Cu = dA | Kb << 6;
function Jb(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, Gb.toByteArray)((0, qb.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function fA(e, t) {
  const n = Jb(e), r = Yb(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Wb)
    throw new Error('Could not find expected "seq"');
  let a = n[i++];
  if (a === (Iu | 1) && (a = n[i++]), o - i < a)
    throw new Error(`"seq" specified length of "${a}", only "${o - i}" remaining`);
  if (n[i++] !== Cu)
    throw new Error('Could not find expected "int" for "r"');
  const u = n[i++];
  if (o - i - 2 < u)
    throw new Error(`"r" specified length of "${u}", only "${o - i - 2}" available`);
  if (s < u)
    throw new Error(`"r" specified length of "${u}", max of "${s}" is acceptable`);
  const d = i;
  if (i += u, n[i++] !== Cu)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (o - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${o - i}"`);
  if (s < f)
    throw new Error(`"s" specified length of "${f}", max of "${s}" is acceptable`);
  const l = i;
  if (i += f, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - u, b = r - f, k = new Uint8Array(g + u + b + f);
  for (i = 0; i < g; ++i)
    k[i] = 0;
  k.set(n.subarray(d + Math.max(-g, 0), d + u), i), i = r;
  for (const S = i; i < S + b; ++i)
    k[i] = 0;
  return k.set(n.subarray(l + Math.max(-b, 0), l + f), i), (0, qb.escape)((0, Gb.fromByteArray)(k));
}
ec.derToJose = fA;
function $g(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= Iu && --r, r;
}
function hA(e, t) {
  e = Jb(e);
  const n = Yb(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = $g(e, 0, n), o = $g(e, n, e.length), i = n - s, a = n - o, u = 2 + i + 1 + 1 + a, d = u < Iu, f = new Uint8Array((d ? 2 : 3) + u);
  let l = 0;
  return f[l++] = Wb, d ? f[l++] = u : (f[l++] = Iu | 1, f[l++] = u & 255), f[l++] = Cu, f[l++] = i, s < 0 ? (f[l++] = 0, f.set(e.subarray(0, n), l), l += n) : (f.set(e.subarray(s, n), l), l += n - s), f[l++] = Cu, f[l++] = a, o < 0 ? (f[l++] = 0, f.set(e.subarray(n), l)) : f.set(e.subarray(n + o), l), f;
}
ec.joseToDer = hA;
var ys = {};
Object.defineProperty(ys, "__esModule", { value: !0 });
ys.InvalidTokenError = ys.MissingParametersError = void 0;
class pA extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
ys.MissingParametersError = pA;
class gA extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
ys.InvalidTokenError = gA;
Object.defineProperty(rd, "__esModule", { value: !0 });
rd.SECP256K1Client = void 0;
const yA = wb, mA = Wr, du = aA, Ig = ec, Cg = ys, Lg = bs;
du.utils.hmacSha256Sync = (e, ...t) => {
  const n = yA.hmac.create(mA.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class Zb {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, Lg.bytesToHex)(du.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new Cg.MissingParametersError("a signing input hash and private key are all required");
    const s = du.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, Lg.bytesToHex)(s);
    if (r === "jose")
      return (0, Ig.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, Ig.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new Cg.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return du.verify(n, t, r, { strict: !1 });
  }
}
rd.SECP256K1Client = Zb;
Zb.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = rd;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(nd);
var Ji = {};
const wA = /* @__PURE__ */ Lw(zw);
var bA = Tr && Tr.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(f) {
      try {
        d(r.next(f));
      } catch (l) {
        i(l);
      }
    }
    function u(f) {
      try {
        d(r.throw(f));
      } catch (l) {
        i(l);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(a, u);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Ji, "__esModule", { value: !0 });
Ji.hashSha256Async = Ji.hashSha256 = void 0;
const SA = Wr;
function Qb(e) {
  return (0, SA.sha256)(e);
}
Ji.hashSha256 = Qb;
function xA(e) {
  return bA(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof e == "string" ? new TextEncoder().encode(e) : e, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = wA;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(e).digest());
      }
    } catch (t) {
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Qb(e));
    }
  });
}
Ji.hashSha256Async = xA;
var kA = Tr && Tr.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(f) {
      try {
        d(r.next(f));
      } catch (l) {
        i(l);
      }
    }
    function u(f) {
      try {
        d(r.throw(f));
      } catch (l) {
        i(l);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(a, u);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Qa, "__esModule", { value: !0 });
Qa.TokenSigner = Qa.createUnsecuredToken = void 0;
const Yf = Ir, Tg = nd, vA = ys, Ng = Ji;
function Kf(e, t) {
  const n = [], r = Yf.encode(JSON.stringify(t));
  n.push(r);
  const s = Yf.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function AA(e) {
  return Kf(e, { typ: "JWT", alg: "none" }) + ".";
}
Qa.createUnsecuredToken = AA;
class EA {
  constructor(t, n) {
    if (!(t && n))
      throw new vA.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !Tg.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = Tg.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = Kf(t, s), i = (0, Ng.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return kA(this, void 0, void 0, function* () {
      const s = this.header(r), o = Kf(t, s), i = yield (0, Ng.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Yf.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
Qa.TokenSigner = EA;
var id = {};
Object.defineProperty(id, "__esModule", { value: !0 });
id.TokenVerifier = void 0;
const $A = Ir, Bg = nd, IA = ys, Il = Ji;
class CA {
  constructor(t, n) {
    if (!(t && n))
      throw new IA.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !Bg.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = Bg.cryptoClients[t], this.rawPublicKey = n;
  }
  verify(t) {
    return typeof t == "string" ? this.verifyCompact(t, !1) : typeof t == "object" ? this.verifyExpanded(t, !1) : !1;
  }
  verifyAsync(t) {
    return typeof t == "string" ? this.verifyCompact(t, !0) : typeof t == "object" ? this.verifyExpanded(t, !0) : Promise.resolve(!1);
  }
  verifyCompact(t, n) {
    const r = t.split("."), s = r[0] + "." + r[1], o = (i) => {
      const a = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(i, a, this.rawPublicKey);
    };
    if (n)
      return (0, Il.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Il.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), $A.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((a) => {
      const u = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(i, u, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, Il.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, Il.hashSha256)(r);
      return o(i);
    }
  }
}
id.TokenVerifier = CA;
var ad = {};
Object.defineProperty(ad, "__esModule", { value: !0 });
ad.decodeToken = void 0;
const Cl = Ir;
function LA(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(Cl.decode(t[0])), r = JSON.parse(Cl.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = Cl.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(Cl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
ad.decodeToken = LA;
(function(e) {
  var t = Tr && Tr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var a = Object.getOwnPropertyDescriptor(s, o);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, a);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = Tr && Tr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(Qa, e), n(id, e), n(ad, e), n(ys, e), n(nd, e);
})(dr);
function TA(e) {
  return `did:btc-addr:${e}`;
}
function NA(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new fg("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new fg('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function e1(e) {
  if (e)
    return NA(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const BA = "1.4.0";
function MA() {
  return Fv();
}
function _A(e, t, n, r = Mw.slice(), s, o = Ox().getTime(), i = {}) {
  const a = (b) => {
    const k = Qh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${b}=undefined])`
    });
    return k == null ? void 0 : k.origin;
  };
  t || (t = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const u = Object.assign({}, i, {
    jti: Dx(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: t,
    version: BA,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = dr.SECP256K1Client.derivePublicKey(e);
  u.public_keys = [d];
  const f = ub(d);
  return u.iss = TA(f), new dr.TokenSigner("ES256k", e).sign(u);
}
async function Mg(e, t) {
  const n = ol(tn(t)), r = JSON.parse(n), s = await pb(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function PA(e) {
  const t = dr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new dr.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function HA(e) {
  const t = dr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = e1(t.iss);
  if (n.length === 1) {
    if (ub(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function OA(e) {
  const t = dr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  if (t.iat) {
    if (typeof t.iat != "number")
      return !1;
    const n = new Date(t.iat * 1e3);
    return !((/* @__PURE__ */ new Date()).getTime() < n.getTime());
  } else
    return !0;
}
function UA(e) {
  const t = dr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  if (t.exp) {
    if (typeof t.exp != "number")
      return !1;
    const n = new Date(t.exp * 1e3);
    return !((/* @__PURE__ */ new Date()).getTime() > n.getTime());
  } else
    return !0;
}
function DA(e) {
  const t = [
    UA(e),
    OA(e),
    PA(e),
    HA(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const _g = "1.0.0";
class hi {
  constructor(t) {
    this.version = _g, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== _g)
      throw new jf(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new hi(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class t1 {
  constructor(t) {
    if (t) {
      const n = new hi(t);
      this.setSessionData(n);
    }
  }
  getSessionData() {
    throw new Error("Abstract class");
  }
  setSessionData(t) {
    throw new Error("Abstract class");
  }
  deleteSessionData() {
    throw new Error("Abstract class");
  }
}
class Pg extends t1 {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new hi({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new _w("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new hi({})), !0;
  }
}
class Hg extends t1 {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = _x, !localStorage.getItem(this.key)) {
      const r = new hi({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new _w("No session data was found in localStorage");
    const n = JSON.parse(t);
    return hi.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new hi({})), !0;
  }
}
var Gc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Gc || (Gc = {}));
var Lu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Lu || (Lu = {}));
Gc.Mainnet;
var ps;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(ps || (ps = {}));
var Go;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Go || (Go = {}));
ps.Mainnet;
const n1 = {
  chainId: Gc.Mainnet,
  transactionVersion: ps.Mainnet,
  peerNetworkId: Lu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Go.MainnetSingleSig,
    multiSig: Go.MainnetMultiSig
  },
  client: { baseUrl: Pw }
}, Wf = {
  chainId: Gc.Testnet,
  transactionVersion: ps.Testnet,
  peerNetworkId: Lu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Go.TestnetSingleSig,
    multiSig: Go.TestnetMultiSig
  },
  client: { baseUrl: Hw }
}, fu = {
  ...Wf,
  addressVersion: { ...Wf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Ow }
}, FA = {
  ...fu,
  addressVersion: { ...fu.addressVersion },
  client: { ...fu.client }
};
function jA(e) {
  switch (e) {
    case "mainnet":
      return n1;
    case "testnet":
      return Wf;
    case "devnet":
      return fu;
    case "mocknet":
      return FA;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function r1(e) {
  return typeof e == "string" ? jA(e) : e;
}
var Og;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Og || (Og = {}));
var Ug;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(Ug || (Ug = {}));
var ko;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(ko || (ko = {}));
const Gd = ["onChainOnly", "offChainOnly", "any"];
Gd[0] + "", ko.OnChainOnly, Gd[1] + "", ko.OffChainOnly, Gd[2] + "", ko.Any, ko.OnChainOnly + "", ko.OnChainOnly, ko.OffChainOnly + "", ko.OffChainOnly, ko.Any + "", ko.Any;
var Dg;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Dg || (Dg = {}));
var Fg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(Fg || (Fg = {}));
var jg;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(jg || (jg = {}));
var fs;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(fs || (fs = {}));
var Rg;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Rg || (Rg = {}));
var zg;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(zg || (zg = {}));
var Vg;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(Vg || (Vg = {}));
var Xg;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(Xg || (Xg = {}));
var Gg;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Gg || (Gg = {}));
var qg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(qg || (qg = {}));
var Yg;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Yg || (Yg = {}));
var Kg;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Kg || (Kg = {}));
var Wg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(Wg || (Wg = {}));
function Jf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function RA(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function o1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function zA(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Jf(e.outputLen), Jf(e.blockLen);
}
function VA(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function XA(e, t) {
  o1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ui = {
  number: Jf,
  bool: RA,
  bytes: o1,
  hash: zA,
  exists: VA,
  output: XA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const qd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Do = (e, t) => e << 32 - t | e >>> t, GA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!GA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function qA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function hp(e) {
  if (typeof e == "string" && (e = qA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let s1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ua(e) {
  const t = (r) => e().update(hp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let i1 = class extends s1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ui.hash(t);
    const r = hp(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(t) {
    return Ui.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ui.exists(this), Ui.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const a1 = (e, t, n) => new i1(e, t).update(n).digest();
a1.create = (e, t) => new i1(e, t);
function YA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let pp = class extends s1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = qd(this.buffer);
  }
  update(t) {
    Ui.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = hp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = qd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ui.exists(this), Ui.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    YA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = qd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const KA = (e, t, n) => e & t ^ ~e & n, WA = (e, t, n) => e & t ^ e & n ^ t & n, JA = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), Ds = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Fs = new Uint32Array(64);
let c1 = class extends pp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ds[0] | 0, this.B = Ds[1] | 0, this.C = Ds[2] | 0, this.D = Ds[3] | 0, this.E = Ds[4] | 0, this.F = Ds[5] | 0, this.G = Ds[6] | 0, this.H = Ds[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Fs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Fs[l - 15], b = Fs[l - 2], k = Do(g, 7) ^ Do(g, 18) ^ g >>> 3, S = Do(b, 17) ^ Do(b, 19) ^ b >>> 10;
      Fs[l] = S + Fs[l - 7] + k + Fs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Do(a, 6) ^ Do(a, 11) ^ Do(a, 25), b = f + g + KA(a, u, d) + JA[l] + Fs[l] | 0, S = (Do(r, 2) ^ Do(r, 13) ^ Do(r, 22)) + WA(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Fs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, ZA = class extends c1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const l1 = ua(() => new c1());
ua(() => new ZA());
var da = {}, gp = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = bs;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, a) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let u = [], d = 0;
    for (let b = i.length - 1; b >= 0; b--)
      if (d < 4) {
        const k = n.indexOf(i[b]) >> d;
        let S = 0;
        b !== 0 && (S = n.indexOf(i[b - 1]));
        const T = 1 + d, O = S % (1 << T) << 5 - T, F = e.c32[k + O];
        d = T, u.unshift(F);
      } else
        d = 0;
    let f = 0;
    for (let b = 0; b < u.length && u[b] === "0"; b++)
      f++;
    u = u.slice(f);
    const l = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), g = l ? l[0].length : 0;
    for (let b = 0; b < g; b++)
      u.unshift(e.c32[0]);
    if (a) {
      const b = a - u.length;
      for (let k = 0; k < b; k++)
        u.unshift(e.c32[0]);
    }
    return u.join("");
  }
  e.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  e.c32normalize = s;
  function o(i, a) {
    if (i = s(i), !i.match(`^[${e.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const u = i.match(`^${e.c32[0]}*`), d = u ? u[0].length : 0;
    let f = [], l = 0, g = 0;
    for (let S = i.length - 1; S >= 0; S--) {
      g === 4 && (f.unshift(n[l]), g = 0, l = 0);
      const O = (e.c32.indexOf(i[S]) << g) + l, F = n[O % 16];
      if (g += 1, l = O >> 4, l > 1 << g)
        throw new Error("Panic error in decoding.");
      f.unshift(F);
    }
    f.unshift(n[l]), f.length % 2 === 1 && f.unshift("0");
    let b = 0;
    for (let S = 0; S < f.length && f[S] === "0"; S++)
      b++;
    f = f.slice(b - b % 2);
    let k = f.join("");
    for (let S = 0; S < d; S++)
      k = `00${k}`;
    if (a) {
      const S = a * 2 - k.length;
      for (let T = 0; T < S; T += 2)
        k = `00${k}`;
    }
    return k;
  }
  e.c32decode = o;
})(gp);
var Zi = {};
Object.defineProperty(Zi, "__esModule", { value: !0 });
Zi.c32checkDecode = Zi.c32checkEncode = void 0;
const Jg = Wr, Zg = bs, Oc = gp;
function u1(e) {
  const t = (0, Jg.sha256)((0, Jg.sha256)((0, Zg.hexToBytes)(e)));
  return (0, Zg.bytesToHex)(t.slice(0, 4));
}
function QA(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = u1(`${n}${t}`), s = (0, Oc.c32encode)(`${t}${r}`);
  return `${Oc.c32[e]}${s}`;
}
Zi.c32checkEncode = QA;
function eE(e) {
  e = (0, Oc.c32normalize)(e);
  const t = (0, Oc.c32decode)(e.slice(1)), n = e[0], r = Oc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), u1(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
Zi.c32checkDecode = eE;
var d1 = {}, tc = {};
Object.defineProperty(tc, "__esModule", { value: !0 });
tc.decode = tc.encode = void 0;
const Tu = Wr, Qg = bs, f1 = sb, h1 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function tE(e, t = "00") {
  const n = typeof e == "string" ? (0, Qg.hexToBytes)(e) : e, r = typeof t == "string" ? (0, Qg.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, Tu.sha256)((0, Tu.sha256)(new Uint8Array([...r, ...n])));
  return f1(h1).encode([...r, ...n, ...s.slice(0, 4)]);
}
tc.encode = tE;
function nE(e) {
  const t = f1(h1).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, Tu.sha256)((0, Tu.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
tc.decode = nE;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = Zi, n = tc, r = bs;
  e.versions = {
    mainnet: {
      p2pkh: 22,
      p2sh: 20
      // 'M'
    },
    testnet: {
      p2pkh: 26,
      p2sh: 21
      // 'N'
    }
  };
  const s = {};
  s[0] = e.versions.mainnet.p2pkh, s[5] = e.versions.mainnet.p2sh, s[111] = e.versions.testnet.p2pkh, s[196] = e.versions.testnet.p2sh;
  const o = {};
  o[e.versions.mainnet.p2pkh] = 0, o[e.versions.mainnet.p2sh] = 5, o[e.versions.testnet.p2pkh] = 111, o[e.versions.testnet.p2sh] = 196;
  function i(f, l) {
    if (!l.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, t.c32checkEncode)(f, l)}`;
  }
  e.c32address = i;
  function a(f) {
    if (f.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (f[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, t.c32checkDecode)(f.slice(1));
  }
  e.c32addressDecode = a;
  function u(f, l = -1) {
    const g = n.decode(f), b = (0, r.bytesToHex)(g.data), k = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let S;
    return l < 0 ? (S = k, s[k] !== void 0 && (S = s[k])) : S = l, i(S, b);
  }
  e.b58ToC32 = u;
  function d(f, l = -1) {
    const g = a(f), b = g[0], k = g[1];
    let S;
    l < 0 ? (S = b, o[b] !== void 0 && (S = o[b])) : S = l;
    let T = S.toString(16);
    return T.length === 1 && (T = `0${T}`), n.encode(k, T);
  }
  e.c32ToB58 = d;
})(d1);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = gp;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = Zi;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = d1;
  Object.defineProperty(e, "c32address", { enumerable: !0, get: function() {
    return r.c32address;
  } }), Object.defineProperty(e, "c32addressDecode", { enumerable: !0, get: function() {
    return r.c32addressDecode;
  } }), Object.defineProperty(e, "c32ToB58", { enumerable: !0, get: function() {
    return r.c32ToB58;
  } }), Object.defineProperty(e, "b58ToC32", { enumerable: !0, get: function() {
    return r.b58ToC32;
  } }), Object.defineProperty(e, "versions", { enumerable: !0, get: function() {
    return r.versions;
  } });
})(da);
function rE(e, t) {
  switch (t = r1(t ?? n1), e) {
    case fs.P2PKH:
      switch (t.transactionVersion) {
        case ps.Mainnet:
          return Go.MainnetSingleSig;
        case ps.Testnet:
          return Go.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case fs.P2SH:
    case fs.P2SHNonSequential:
    case fs.P2WPKH:
    case fs.P2WSH:
    case fs.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case ps.Mainnet:
          return Go.MainnetMultiSig;
        case ps.Testnet:
          return Go.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const oE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), p1 = Uint8Array.from({ length: 16 }, (e, t) => t), sE = p1.map((e) => (9 * e + 5) % 16);
let yp = [p1], mp = [sE];
for (let e = 0; e < 4; e++)
  for (let t of [yp, mp])
    t.push(t[e].map((n) => oE[n]));
const g1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), iE = yp.map((e, t) => e.map((n) => g1[t][n])), aE = mp.map((e, t) => e.map((n) => g1[t][n])), cE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), lE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ll = (e, t) => e << t | e >>> 32 - t;
function ey(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Tl = new Uint32Array(16);
let uE = class extends pp {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let b = 0; b < 16; b++, n += 4)
      Tl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, S = cE[b], T = lE[b], O = yp[b], F = mp[b], E = iE[b], B = aE[b];
      for (let M = 0; M < 16; M++) {
        const H = Ll(r + ey(b, o, a, d) + Tl[O[M]] + S, E[M]) + l | 0;
        r = l, l = d, d = Ll(a, 10) | 0, a = o, o = H;
      }
      for (let M = 0; M < 16; M++) {
        const H = Ll(s + ey(k, i, u, f) + Tl[F[M]] + T, B[M]) + g | 0;
        s = g, g = f, f = Ll(u, 10) | 0, u = i, i = H;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Tl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const dE = ua(() => new uE()), Nl = BigInt(2 ** 32 - 1), Zf = BigInt(32);
function y1(e, t = !1) {
  return t ? { h: Number(e & Nl), l: Number(e >> Zf & Nl) } : { h: Number(e >> Zf & Nl) | 0, l: Number(e & Nl) | 0 };
}
function fE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = y1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const hE = (e, t) => BigInt(e >>> 0) << Zf | BigInt(t >>> 0), pE = (e, t, n) => e >>> n, gE = (e, t, n) => e << 32 - n | t >>> n, yE = (e, t, n) => e >>> n | t << 32 - n, mE = (e, t, n) => e << 32 - n | t >>> n, wE = (e, t, n) => e << 64 - n | t >>> n - 32, bE = (e, t, n) => e >>> n - 32 | t << 64 - n, SE = (e, t) => t, xE = (e, t) => e, kE = (e, t, n) => e << n | t >>> 32 - n, vE = (e, t, n) => t << n | e >>> 32 - n, AE = (e, t, n) => t << n - 32 | e >>> 64 - n, EE = (e, t, n) => e << n - 32 | t >>> 64 - n;
function $E(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const IE = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), CE = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, LE = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), TE = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, NE = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), BE = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, _t = {
  fromBig: y1,
  split: fE,
  toBig: hE,
  shrSH: pE,
  shrSL: gE,
  rotrSH: yE,
  rotrSL: mE,
  rotrBH: wE,
  rotrBL: bE,
  rotr32H: SE,
  rotr32L: xE,
  rotlSH: kE,
  rotlSL: vE,
  rotlBH: AE,
  rotlBL: EE,
  add: $E,
  add3L: IE,
  add3H: CE,
  add4L: LE,
  add4H: TE,
  add5H: BE,
  add5L: NE
}, [ME, _E] = _t.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), js = new Uint32Array(80), Rs = new Uint32Array(80);
let cd = class extends pp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: S, Hl: T } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = T | 0;
  }
  process(t, n) {
    for (let E = 0; E < 16; E++, n += 4)
      js[E] = t.getUint32(n), Rs[E] = t.getUint32(n += 4);
    for (let E = 16; E < 80; E++) {
      const B = js[E - 15] | 0, M = Rs[E - 15] | 0, H = _t.rotrSH(B, M, 1) ^ _t.rotrSH(B, M, 8) ^ _t.shrSH(B, M, 7), re = _t.rotrSL(B, M, 1) ^ _t.rotrSL(B, M, 8) ^ _t.shrSL(B, M, 7), X = js[E - 2] | 0, z = Rs[E - 2] | 0, w = _t.rotrSH(X, z, 19) ^ _t.rotrBH(X, z, 61) ^ _t.shrSH(X, z, 6), $ = _t.rotrSL(X, z, 19) ^ _t.rotrBL(X, z, 61) ^ _t.shrSL(X, z, 6), W = _t.add4L(re, $, Rs[E - 7], Rs[E - 16]), R = _t.add4H(W, H, w, js[E - 7], js[E - 16]);
      js[E] = R | 0, Rs[E] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: S, Gl: T, Hh: O, Hl: F } = this;
    for (let E = 0; E < 80; E++) {
      const B = _t.rotrSH(l, g, 14) ^ _t.rotrSH(l, g, 18) ^ _t.rotrBH(l, g, 41), M = _t.rotrSL(l, g, 14) ^ _t.rotrSL(l, g, 18) ^ _t.rotrBL(l, g, 41), H = l & b ^ ~l & S, re = g & k ^ ~g & T, X = _t.add5L(F, M, re, _E[E], Rs[E]), z = _t.add5H(X, O, B, H, ME[E], js[E]), w = X | 0, $ = _t.rotrSH(r, s, 28) ^ _t.rotrBH(r, s, 34) ^ _t.rotrBH(r, s, 39), W = _t.rotrSL(r, s, 28) ^ _t.rotrBL(r, s, 34) ^ _t.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      O = S | 0, F = T | 0, S = b | 0, T = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = _t.add(d | 0, f | 0, z | 0, w | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = _t.add3L(w, W, ne);
      r = _t.add3H(J, z, $, R), s = J | 0;
    }
    ({ h: r, l: s } = _t.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = _t.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = _t.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = _t.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = _t.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = _t.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: S, l: T } = _t.add(this.Gh | 0, this.Gl | 0, S | 0, T | 0), { h: O, l: F } = _t.add(this.Hh | 0, this.Hl | 0, O | 0, F | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, S, T, O, F);
  }
  roundClean() {
    js.fill(0), Rs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, PE = class extends cd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, HE = class extends cd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, OE = class extends cd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ua(() => new cd());
ua(() => new PE());
ua(() => new HE());
ua(() => new OE());
var Nu = { exports: {} };
Nu.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", u = "[object Date]", d = "[object Error]", f = "[object Function]", l = "[object GeneratorFunction]", g = "[object Map]", b = "[object Number]", k = "[object Object]", S = "[object Promise]", T = "[object RegExp]", O = "[object Set]", F = "[object String]", E = "[object Symbol]", B = "[object WeakMap]", M = "[object ArrayBuffer]", H = "[object DataView]", re = "[object Float32Array]", X = "[object Float64Array]", z = "[object Int8Array]", w = "[object Int16Array]", $ = "[object Int32Array]", W = "[object Uint8Array]", R = "[object Uint8ClampedArray]", ne = "[object Uint16Array]", J = "[object Uint32Array]", le = /[\\^$.*+?()[\]{}|]/g, He = /\w*$/, ze = /^\[object .+?Constructor\]$/, C = /^(?:0|[1-9]\d*)$/, P = {};
  P[o] = P[i] = P[M] = P[H] = P[a] = P[u] = P[re] = P[X] = P[z] = P[w] = P[$] = P[g] = P[b] = P[k] = P[T] = P[O] = P[F] = P[E] = P[W] = P[R] = P[ne] = P[J] = !0, P[d] = P[f] = P[B] = !1;
  var de = typeof Tr == "object" && Tr && Tr.Object === Object && Tr, Ie = typeof self == "object" && self && self.Object === Object && self, Ne = de || Ie || Function("return this")(), Ze = t && !t.nodeType && t, qt = Ze && !0 && e && !e.nodeType && e, nt = qt && qt.exports === Ze;
  function Ae(y, L) {
    return y.set(L[0], L[1]), y;
  }
  function ee(y, L) {
    return y.add(L), y;
  }
  function ye(y, L) {
    for (var q = -1, Y = y ? y.length : 0; ++q < Y && L(y[q], q, y) !== !1; )
      ;
    return y;
  }
  function ie(y, L) {
    for (var q = -1, Y = L.length, _e = y.length; ++q < Y; )
      y[_e + q] = L[q];
    return y;
  }
  function A(y, L, q, Y) {
    for (var _e = -1, xe = y ? y.length : 0; ++_e < xe; )
      q = L(q, y[_e], _e, y);
    return q;
  }
  function U(y, L) {
    for (var q = -1, Y = Array(y); ++q < y; )
      Y[q] = L(q);
    return Y;
  }
  function oe(y, L) {
    return y == null ? void 0 : y[L];
  }
  function Ee(y) {
    var L = !1;
    if (y != null && typeof y.toString != "function")
      try {
        L = !!(y + "");
      } catch {
      }
    return L;
  }
  function Se(y) {
    var L = -1, q = Array(y.size);
    return y.forEach(function(Y, _e) {
      q[++L] = [_e, Y];
    }), q;
  }
  function Ye(y, L) {
    return function(q) {
      return y(L(q));
    };
  }
  function ot(y) {
    var L = -1, q = Array(y.size);
    return y.forEach(function(Y) {
      q[++L] = Y;
    }), q;
  }
  var Qe = Array.prototype, ke = Function.prototype, Ue = Object.prototype, it = Ne["__core-js_shared__"], xt = function() {
    var y = /[^.]+$/.exec(it && it.keys && it.keys.IE_PROTO || "");
    return y ? "Symbol(src)_1." + y : "";
  }(), Dt = ke.toString, D = Ue.hasOwnProperty, ae = Ue.toString, fe = RegExp(
    "^" + Dt.call(D).replace(le, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), Q = nt ? Ne.Buffer : void 0, ge = Ne.Symbol, Le = Ne.Uint8Array, ht = Ye(Object.getPrototypeOf, Object), be = Object.create, I = Ue.propertyIsEnumerable, _ = Qe.splice, se = Object.getOwnPropertySymbols, V = Q ? Q.isBuffer : void 0, ue = Ye(Object.keys, Object), me = jr(Ne, "DataView"), pe = jr(Ne, "Map"), We = jr(Ne, "Promise"), et = jr(Ne, "Set"), Pe = jr(Ne, "WeakMap"), It = jr(Object, "create"), sn = pr(me), Sn = pr(pe), v = pr(We), G = pr(et), ce = pr(Pe), Z = ge ? ge.prototype : void 0, te = Z ? Z.valueOf : void 0;
  function $e(y) {
    var L = -1, q = y ? y.length : 0;
    for (this.clear(); ++L < q; ) {
      var Y = y[L];
      this.set(Y[0], Y[1]);
    }
  }
  function Ve() {
    this.__data__ = It ? It(null) : {};
  }
  function Fe(y) {
    return this.has(y) && delete this.__data__[y];
  }
  function Te(y) {
    var L = this.__data__;
    if (It) {
      var q = L[y];
      return q === r ? void 0 : q;
    }
    return D.call(L, y) ? L[y] : void 0;
  }
  function lt(y) {
    var L = this.__data__;
    return It ? L[y] !== void 0 : D.call(L, y);
  }
  function st(y, L) {
    var q = this.__data__;
    return q[y] = It && L === void 0 ? r : L, this;
  }
  $e.prototype.clear = Ve, $e.prototype.delete = Fe, $e.prototype.get = Te, $e.prototype.has = lt, $e.prototype.set = st;
  function kt(y) {
    var L = -1, q = y ? y.length : 0;
    for (this.clear(); ++L < q; ) {
      var Y = y[L];
      this.set(Y[0], Y[1]);
    }
  }
  function Xt() {
    this.__data__ = [];
  }
  function Ft(y) {
    var L = this.__data__, q = Yn(L, y);
    if (q < 0)
      return !1;
    var Y = L.length - 1;
    return q == Y ? L.pop() : _.call(L, q, 1), !0;
  }
  function Ct(y) {
    var L = this.__data__, q = Yn(L, y);
    return q < 0 ? void 0 : L[q][1];
  }
  function mn(y) {
    return Yn(this.__data__, y) > -1;
  }
  function qn(y, L) {
    var q = this.__data__, Y = Yn(q, y);
    return Y < 0 ? q.push([y, L]) : q[Y][1] = L, this;
  }
  kt.prototype.clear = Xt, kt.prototype.delete = Ft, kt.prototype.get = Ct, kt.prototype.has = mn, kt.prototype.set = qn;
  function hn(y) {
    var L = -1, q = y ? y.length : 0;
    for (this.clear(); ++L < q; ) {
      var Y = y[L];
      this.set(Y[0], Y[1]);
    }
  }
  function No() {
    this.__data__ = {
      hash: new $e(),
      map: new (pe || kt)(),
      string: new $e()
    };
  }
  function Fr(y) {
    return ho(this, y).delete(y);
  }
  function ya(y) {
    return ho(this, y).get(y);
  }
  function Br(y) {
    return ho(this, y).has(y);
  }
  function ma(y, L) {
    return ho(this, y).set(y, L), this;
  }
  hn.prototype.clear = No, hn.prototype.delete = Fr, hn.prototype.get = ya, hn.prototype.has = Br, hn.prototype.set = ma;
  function Bo(y) {
    this.__data__ = new kt(y);
  }
  function jt() {
    this.__data__ = new kt();
  }
  function xn(y) {
    return this.__data__.delete(y);
  }
  function wa(y) {
    return this.__data__.get(y);
  }
  function ba(y) {
    return this.__data__.has(y);
  }
  function Mo(y, L) {
    var q = this.__data__;
    if (q instanceof kt) {
      var Y = q.__data__;
      if (!pe || Y.length < n - 1)
        return Y.push([y, L]), this;
      q = this.__data__ = new hn(Y);
    }
    return q.set(y, L), this;
  }
  Bo.prototype.clear = jt, Bo.prototype.delete = xn, Bo.prototype.get = wa, Bo.prototype.has = ba, Bo.prototype.set = Mo;
  function to(y, L) {
    var q = yo(y) || Ii(y) ? U(y.length, String) : [], Y = q.length, _e = !!Y;
    for (var xe in y)
      D.call(y, xe) && !(_e && (xe == "length" || Sc(xe, Y))) && q.push(xe);
    return q;
  }
  function kn(y, L, q) {
    var Y = y[L];
    (!(D.call(y, L) && go(Y, q)) || q === void 0 && !(L in y)) && (y[L] = q);
  }
  function Yn(y, L) {
    for (var q = y.length; q--; )
      if (go(y[q][0], L))
        return q;
    return -1;
  }
  function Mr(y, L) {
    return y && St(L, ss(L), y);
  }
  function j(y, L, q, Y, _e, xe, Je) {
    var tt;
    if (Y && (tt = xe ? Y(y, _e, xe, Je) : Y(y)), tt !== void 0)
      return tt;
    if (!Es(y))
      return y;
    var yt = yo(y);
    if (yt) {
      if (tt = rs(y), !L)
        return Ei(y, tt);
    } else {
      var mt = hr(y), $n = mt == f || mt == l;
      if (Ci(y))
        return _r(y, L);
      if (mt == k || mt == o || $n && !xe) {
        if (Ee(y))
          return xe ? y : {};
        if (tt = As($n ? {} : y), !L)
          return no(y, Mr(tt, y));
      } else {
        if (!P[mt])
          return xe ? y : {};
        tt = bc(y, mt, j, L);
      }
    }
    Je || (Je = new Bo());
    var Kn = Je.get(y);
    if (Kn)
      return Kn;
    if (Je.set(y, tt), !yt)
      var wo = q ? vs(y) : ss(y);
    return ye(wo || y, function(Li, cr) {
      wo && (cr = Li, Li = y[cr]), kn(tt, cr, j(Li, L, q, Y, cr, y, Je));
    }), tt;
  }
  function bt(y) {
    return Es(y) ? be(y) : {};
  }
  function Vn(y, L, q) {
    var Y = L(y);
    return yo(y) ? Y : ie(Y, q(y));
  }
  function vi(y) {
    return ae.call(y);
  }
  function Sa(y) {
    if (!Es(y) || vr(y))
      return !1;
    var L = mo(y) || Ee(y) ? fe : ze;
    return L.test(pr(y));
  }
  function xs(y) {
    if (!wn(y))
      return ue(y);
    var L = [];
    for (var q in Object(y))
      D.call(y, q) && q != "constructor" && L.push(q);
    return L;
  }
  function _r(y, L) {
    if (L)
      return y.slice();
    var q = new y.constructor(y.length);
    return y.copy(q), q;
  }
  function _o(y) {
    var L = new y.constructor(y.byteLength);
    return new Le(L).set(new Le(y)), L;
  }
  function ts(y, L) {
    var q = L ? _o(y.buffer) : y.buffer;
    return new y.constructor(q, y.byteOffset, y.byteLength);
  }
  function Ai(y, L, q) {
    var Y = L ? q(Se(y), !0) : Se(y);
    return A(Y, Ae, new y.constructor());
  }
  function ks(y) {
    var L = new y.constructor(y.source, He.exec(y));
    return L.lastIndex = y.lastIndex, L;
  }
  function wc(y, L, q) {
    var Y = L ? q(ot(y), !0) : ot(y);
    return A(Y, ee, new y.constructor());
  }
  function Po(y) {
    return te ? Object(te.call(y)) : {};
  }
  function ns(y, L) {
    var q = L ? _o(y.buffer) : y.buffer;
    return new y.constructor(q, y.byteOffset, y.length);
  }
  function Ei(y, L) {
    var q = -1, Y = y.length;
    for (L || (L = Array(Y)); ++q < Y; )
      L[q] = y[q];
    return L;
  }
  function St(y, L, q, Y) {
    q || (q = {});
    for (var _e = -1, xe = L.length; ++_e < xe; ) {
      var Je = L[_e], tt = void 0;
      kn(q, Je, tt === void 0 ? y[Je] : tt);
    }
    return q;
  }
  function no(y, L) {
    return St(y, po(y), L);
  }
  function vs(y) {
    return Vn(y, ss, po);
  }
  function ho(y, L) {
    var q = y.__data__;
    return ar(L) ? q[typeof L == "string" ? "string" : "hash"] : q.map;
  }
  function jr(y, L) {
    var q = oe(y, L);
    return Sa(q) ? q : void 0;
  }
  var po = se ? Ye(se, Object) : x, hr = vi;
  (me && hr(new me(new ArrayBuffer(1))) != H || pe && hr(new pe()) != g || We && hr(We.resolve()) != S || et && hr(new et()) != O || Pe && hr(new Pe()) != B) && (hr = function(y) {
    var L = ae.call(y), q = L == k ? y.constructor : void 0, Y = q ? pr(q) : void 0;
    if (Y)
      switch (Y) {
        case sn:
          return H;
        case Sn:
          return g;
        case v:
          return S;
        case G:
          return O;
        case ce:
          return B;
      }
    return L;
  });
  function rs(y) {
    var L = y.length, q = y.constructor(L);
    return L && typeof y[0] == "string" && D.call(y, "index") && (q.index = y.index, q.input = y.input), q;
  }
  function As(y) {
    return typeof y.constructor == "function" && !wn(y) ? bt(ht(y)) : {};
  }
  function bc(y, L, q, Y) {
    var _e = y.constructor;
    switch (L) {
      case M:
        return _o(y);
      case a:
      case u:
        return new _e(+y);
      case H:
        return ts(y, Y);
      case re:
      case X:
      case z:
      case w:
      case $:
      case W:
      case R:
      case ne:
      case J:
        return ns(y, Y);
      case g:
        return Ai(y, Y, q);
      case b:
      case F:
        return new _e(y);
      case T:
        return ks(y);
      case O:
        return wc(y, Y, q);
      case E:
        return Po(y);
    }
  }
  function Sc(y, L) {
    return L = L ?? s, !!L && (typeof y == "number" || C.test(y)) && y > -1 && y % 1 == 0 && y < L;
  }
  function ar(y) {
    var L = typeof y;
    return L == "string" || L == "number" || L == "symbol" || L == "boolean" ? y !== "__proto__" : y === null;
  }
  function vr(y) {
    return !!xt && xt in y;
  }
  function wn(y) {
    var L = y && y.constructor, q = typeof L == "function" && L.prototype || Ue;
    return y === q;
  }
  function pr(y) {
    if (y != null) {
      try {
        return Dt.call(y);
      } catch {
      }
      try {
        return y + "";
      } catch {
      }
    }
    return "";
  }
  function $i(y) {
    return j(y, !0, !0);
  }
  function go(y, L) {
    return y === L || y !== y && L !== L;
  }
  function Ii(y) {
    return Bn(y) && D.call(y, "callee") && (!I.call(y, "callee") || ae.call(y) == o);
  }
  var yo = Array.isArray;
  function os(y) {
    return y != null && xa(y.length) && !mo(y);
  }
  function Bn(y) {
    return er(y) && os(y);
  }
  var Ci = V || N;
  function mo(y) {
    var L = Es(y) ? ae.call(y) : "";
    return L == f || L == l;
  }
  function xa(y) {
    return typeof y == "number" && y > -1 && y % 1 == 0 && y <= s;
  }
  function Es(y) {
    var L = typeof y;
    return !!y && (L == "object" || L == "function");
  }
  function er(y) {
    return !!y && typeof y == "object";
  }
  function ss(y) {
    return os(y) ? to(y) : xs(y);
  }
  function x() {
    return [];
  }
  function N() {
    return !1;
  }
  e.exports = $i;
})(Nu, Nu.exports);
var UE = Nu.exports;
const m1 = /* @__PURE__ */ Cw(UE);
var Qf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Qf || (Qf = {}));
function DE(e, t) {
  return { type: Qf.Address, version: e, hash160: t };
}
function FE(e) {
  return da.c32address(e.version, e.hash160);
}
const jE = (e) => dE(l1(e)), RE = (e) => ft(jE(e));
Dn.hmacSha256Sync = (e, ...t) => {
  const n = a1.create(l1, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function zE(e, t = "mainnet") {
  t = r1(t), e = typeof e == "string" ? tn(e) : e;
  const n = rE(fs.P2PKH, t), r = DE(n, RE(e));
  return FE(r);
}
function VE(e, t) {
  const n = dr.decodeToken(e), r = n.payload;
  if (typeof r == "string")
    throw new Error("Unexpected token payload type of string");
  if (r.hasOwnProperty("subject") && r.subject) {
    if (!r.subject.hasOwnProperty("publicKey"))
      throw new Error("Token doesn't have a subject public key");
  } else
    throw new Error("Token doesn't have a subject");
  if (r.hasOwnProperty("issuer") && r.issuer) {
    if (!r.issuer.hasOwnProperty("publicKey"))
      throw new Error("Token doesn't have an issuer public key");
  } else
    throw new Error("Token doesn't have an issuer");
  if (!r.hasOwnProperty("claim"))
    throw new Error("Token doesn't have a claim");
  const s = r.issuer.publicKey, o = zE(s);
  if (t !== s) {
    if (t !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new dr.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function XE(e, t = null) {
  let n;
  t ? n = VE(e, t) : n = dr.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const ty = "_blockstackDidCheckEchoReply", GE = "echoReply", qE = "authContinuation";
function YE(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function KE() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[ty];
  if (typeof t == "boolean")
    return t;
  const n = YE(e.location.search), r = n[GE];
  if (r) {
    e[ty] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[qE];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class eh {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new Uw();
    else
      throw new Hx("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new Hg(t.sessionOptions) : this.store = new Hg() : t ? this.store = new Pg(t.sessionOptions) : this.store = new Pg();
  }
  makeAuthRequestToken(t, n, r, s, o, i = Ux().getTime(), a = {}) {
    const u = this.appConfig;
    if (!u)
      throw new jf("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || u.redirectURI(), r = r || u.manifestURI(), s = s || u.scopes, o = o || u.appDomain, _A(t, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = MA();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = Qh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (KE())
        return Ua.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      Ua.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = ak()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new wl("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = dr.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await DA(t))
      throw new wl("Invalid authentication response.");
    let a = o.private_key, u = o.core_token;
    if (jd(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await Mg(s, o.private_key);
          } catch {
            if (Ua.warn("Failed decryption of appPrivateKey, will try to use as given"), !Dn.isValidPrivateKey(o.private_key))
              throw new wl("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (u != null)
          try {
            u = await Mg(s, u);
          } catch {
            Ua.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new wl("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = Wx, f;
    jd(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), jd(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (f = o.associationToken);
    const l = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: e1(o.iss),
      appPrivateKey: a,
      coreSessionToken: u,
      authResponseToken: t,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: f
    }, g = o.profile_url;
    if (!l.profile && g) {
      const b = await n(g);
      if (!b.ok)
        l.profile = Object.assign({}, Mx);
      else {
        const k = await b.text(), S = JSON.parse(k);
        l.profile = XE(S[0].token);
      }
    } else
      l.profile = o.profile;
    return r.userData = l, this.store.setSessionData(r), l;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new jf("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Wv(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Jv(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
eh.prototype.makeAuthRequest = eh.prototype.makeAuthRequestToken;
const WE = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], JE = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = WE(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!ld(r.id));
  return t.concat(n);
}, ld = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), w1 = "STX_PROVIDER", ms = () => typeof window > "u" ? null : window.localStorage.getItem(w1), ZE = (e) => {
  typeof window < "u" && window.localStorage.setItem(w1, e);
}, QE = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function e3(e, t) {
  const n = {};
  return Object.assign(n, QE, t), await fetch(e, n);
}
function t3(e) {
  let t = e3, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function n3(...e) {
  const { fetchLib: t, middlewares: n } = t3(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var nc;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(nc || (nc = {}));
var Qi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Qi || (Qi = {}));
var ny;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(ny || (ny = {}));
const r3 = "https://api.mainnet.hiro.so", o3 = "https://api.testnet.hiro.so", s3 = "http://localhost:3999", i3 = ["mainnet", "testnet", "devnet", "mocknet"];
class ea {
  constructor(t) {
    this.version = Qi.Mainnet, this.chainId = nc.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Qi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? n3();
  }
  getNameInfo(t) {
    const n = `${this.bnsLookupUrl}/v1/names/${t}`;
    return this.fetchFn(n).then((r) => {
      if (r.status === 404)
        throw new Error("Name not found");
      if (r.status !== 200)
        throw new Error(`Bad response status: ${r.status}`);
      return r.json();
    }).then((r) => r.address ? Object.assign({}, r, { address: r.address }) : r);
  }
}
ea.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new th();
    case "testnet":
      return new nh();
    case "devnet":
      return new a3();
    case "mocknet":
      return new b1();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${i3.join(", ")}`);
  }
};
ea.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : ea.fromName(e);
class th extends ea {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? r3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Qi.Mainnet, this.chainId = nc.Mainnet;
  }
}
class nh extends ea {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? o3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Qi.Testnet, this.chainId = nc.Testnet;
  }
}
class b1 extends ea {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? s3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Qi.Testnet, this.chainId = nc.Testnet;
  }
}
const a3 = b1;
var ta;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(ta || (ta = {}));
var Bu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Bu || (Bu = {}));
ta.Mainnet;
var na;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(na || (na = {}));
var ra;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ra || (ra = {}));
na.Mainnet;
const c3 = {
  chainId: ta.Mainnet,
  transactionVersion: na.Mainnet,
  peerNetworkId: Bu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: ra.MainnetSingleSig,
    multiSig: ra.MainnetMultiSig
  },
  client: { baseUrl: Pw }
}, rh = {
  chainId: ta.Testnet,
  transactionVersion: na.Testnet,
  peerNetworkId: Bu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: ra.TestnetSingleSig,
    multiSig: ra.TestnetMultiSig
  },
  client: { baseUrl: Hw }
}, hu = {
  ...rh,
  addressVersion: { ...rh.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Ow }
}, l3 = {
  ...hu,
  addressVersion: { ...hu.addressVersion },
  client: { ...hu.client }
};
function u3(e) {
  switch (e) {
    case "mainnet":
      return c3;
    case "testnet":
      return rh;
    case "devnet":
      return hu;
    case "mocknet":
      return l3;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function d3(e) {
  return typeof e == "string" ? u3(e) : e;
}
function f3(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const ry = /* @__PURE__ */ new Map();
function S1(e, t) {
  const n = ry.get(e);
  if (n !== void 0)
    return n(t);
  const r = f3(e);
  return ry.set(e, r), S1(e, t);
}
let yn = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? tn(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return rk(this.readBytes(4), 0);
  }
  readUInt8() {
    return tk(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return Qx(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = ft(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = ft(n);
    return BigInt(`0x${r}`);
  }
  get readOffset() {
    return this.consumed;
  }
  set readOffset(t) {
    this.consumed = t;
  }
  get internalBytes() {
    return this.source;
  }
  readUInt8Enum(t, n) {
    const r = this.readUInt8();
    if (S1(t, r))
      return r;
    throw n(r);
  }
};
const h3 = 128, p3 = 128, x1 = 16, Xi = 32, oh = 80, ud = 65, g3 = 32, y3 = 64, Mu = 34, m3 = 1 + 16 * 1024 * 1024, w3 = 165, b3 = 16, S3 = 16, x3 = 20, k3 = S3 + 2 + x3, v3 = k3 + 4, A3 = m3 + (w3 + b3 * v3);
var on;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(on || (on = {}));
var sh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(sh || (sh = {}));
var Gr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Gr || (Gr = {}));
const Yd = ["onChainOnly", "offChainOnly", "any"];
Yd[0] + "", Gr.OnChainOnly, Yd[1] + "", Gr.OffChainOnly, Yd[2] + "", Gr.Any, Gr.OnChainOnly + "", Gr.OnChainOnly, Gr.OffChainOnly + "", Gr.OffChainOnly, Gr.Any + "", Gr.Any;
var _u;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(_u || (_u = {}));
var vn;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(vn || (vn = {}));
var On;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(On || (On = {}));
var fn;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(fn || (fn = {}));
var Nn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Nn || (Nn = {}));
var Uc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Uc || (Uc = {}));
var ih;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(ih || (ih = {}));
var ah;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(ah || (ah = {}));
var Lr;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Lr || (Lr = {}));
var oy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(oy || (oy = {}));
var ch;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(ch || (ch = {}));
var $o;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})($o || ($o = {}));
var sy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(sy || (sy = {}));
let dd = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Da = class extends dd {
  constructor(t) {
    super(t);
  }
}, $r = class extends dd {
  constructor(t) {
    super(t);
  }
}, Pu = class extends dd {
  constructor(t) {
    super(t);
  }
}, Di = class extends dd {
  constructor(t) {
    super(t);
  }
};
function lh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function E3(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function k1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function $3(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  lh(e.outputLen), lh(e.blockLen);
}
function I3(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function C3(e, t) {
  k1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Fi = {
  number: lh,
  bool: E3,
  bytes: k1,
  hash: $3,
  exists: I3,
  output: C3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Kd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Fo = (e, t) => e << 32 - t | e >>> t, L3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!L3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function T3(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function wp(e) {
  if (typeof e == "string" && (e = T3(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let v1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function fa(e) {
  const t = (r) => e().update(wp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let A1 = class extends v1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Fi.hash(t);
    const r = wp(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(t) {
    return Fi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Fi.exists(this), Fi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const E1 = (e, t, n) => new A1(e, t).update(n).digest();
E1.create = (e, t) => new A1(e, t);
function N3(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let bp = class extends v1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Kd(this.buffer);
  }
  update(t) {
    Fi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = wp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Kd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Fi.exists(this), Fi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    N3(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Kd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const B3 = (e, t, n) => e & t ^ ~e & n, M3 = (e, t, n) => e & t ^ e & n ^ t & n, _3 = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), zs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Vs = new Uint32Array(64);
let $1 = class extends bp {
  constructor() {
    super(64, 32, 8, !1), this.A = zs[0] | 0, this.B = zs[1] | 0, this.C = zs[2] | 0, this.D = zs[3] | 0, this.E = zs[4] | 0, this.F = zs[5] | 0, this.G = zs[6] | 0, this.H = zs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Vs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Vs[l - 15], b = Vs[l - 2], k = Fo(g, 7) ^ Fo(g, 18) ^ g >>> 3, S = Fo(b, 17) ^ Fo(b, 19) ^ b >>> 10;
      Vs[l] = S + Vs[l - 7] + k + Vs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Fo(a, 6) ^ Fo(a, 11) ^ Fo(a, 25), b = f + g + B3(a, u, d) + _3[l] + Vs[l] | 0, S = (Fo(r, 2) ^ Fo(r, 13) ^ Fo(r, 22)) + M3(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Vs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, P3 = class extends $1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Sp = fa(() => new $1());
fa(() => new P3());
const H3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), I1 = Uint8Array.from({ length: 16 }, (e, t) => t), O3 = I1.map((e) => (9 * e + 5) % 16);
let xp = [I1], kp = [O3];
for (let e = 0; e < 4; e++)
  for (let t of [xp, kp])
    t.push(t[e].map((n) => H3[n]));
const C1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), U3 = xp.map((e, t) => e.map((n) => C1[t][n])), D3 = kp.map((e, t) => e.map((n) => C1[t][n])), F3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), j3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Bl = (e, t) => e << t | e >>> 32 - t;
function iy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Ml = new Uint32Array(16);
let R3 = class extends bp {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let b = 0; b < 16; b++, n += 4)
      Ml[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, S = F3[b], T = j3[b], O = xp[b], F = kp[b], E = U3[b], B = D3[b];
      for (let M = 0; M < 16; M++) {
        const H = Bl(r + iy(b, o, a, d) + Ml[O[M]] + S, E[M]) + l | 0;
        r = l, l = d, d = Bl(a, 10) | 0, a = o, o = H;
      }
      for (let M = 0; M < 16; M++) {
        const H = Bl(s + iy(k, i, u, f) + Ml[F[M]] + T, B[M]) + g | 0;
        s = g, g = f, f = Bl(u, 10) | 0, u = i, i = H;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Ml.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const z3 = fa(() => new R3()), _l = BigInt(2 ** 32 - 1), uh = BigInt(32);
function L1(e, t = !1) {
  return t ? { h: Number(e & _l), l: Number(e >> uh & _l) } : { h: Number(e >> uh & _l) | 0, l: Number(e & _l) | 0 };
}
function V3(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = L1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const X3 = (e, t) => BigInt(e >>> 0) << uh | BigInt(t >>> 0), G3 = (e, t, n) => e >>> n, q3 = (e, t, n) => e << 32 - n | t >>> n, Y3 = (e, t, n) => e >>> n | t << 32 - n, K3 = (e, t, n) => e << 32 - n | t >>> n, W3 = (e, t, n) => e << 64 - n | t >>> n - 32, J3 = (e, t, n) => e >>> n - 32 | t << 64 - n, Z3 = (e, t) => t, Q3 = (e, t) => e, e4 = (e, t, n) => e << n | t >>> 32 - n, t4 = (e, t, n) => t << n | e >>> 32 - n, n4 = (e, t, n) => t << n - 32 | e >>> 64 - n, r4 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function o4(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const s4 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), i4 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, a4 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), c4 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, l4 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), u4 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Pt = {
  fromBig: L1,
  split: V3,
  toBig: X3,
  shrSH: G3,
  shrSL: q3,
  rotrSH: Y3,
  rotrSL: K3,
  rotrBH: W3,
  rotrBL: J3,
  rotr32H: Z3,
  rotr32L: Q3,
  rotlSH: e4,
  rotlSL: t4,
  rotlBH: n4,
  rotlBL: r4,
  add: o4,
  add3L: s4,
  add3H: i4,
  add4L: a4,
  add4H: c4,
  add5H: u4,
  add5L: l4
}, [d4, f4] = Pt.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), Xs = new Uint32Array(80), Gs = new Uint32Array(80);
let fd = class extends bp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: S, Hl: T } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = T | 0;
  }
  process(t, n) {
    for (let E = 0; E < 16; E++, n += 4)
      Xs[E] = t.getUint32(n), Gs[E] = t.getUint32(n += 4);
    for (let E = 16; E < 80; E++) {
      const B = Xs[E - 15] | 0, M = Gs[E - 15] | 0, H = Pt.rotrSH(B, M, 1) ^ Pt.rotrSH(B, M, 8) ^ Pt.shrSH(B, M, 7), re = Pt.rotrSL(B, M, 1) ^ Pt.rotrSL(B, M, 8) ^ Pt.shrSL(B, M, 7), X = Xs[E - 2] | 0, z = Gs[E - 2] | 0, w = Pt.rotrSH(X, z, 19) ^ Pt.rotrBH(X, z, 61) ^ Pt.shrSH(X, z, 6), $ = Pt.rotrSL(X, z, 19) ^ Pt.rotrBL(X, z, 61) ^ Pt.shrSL(X, z, 6), W = Pt.add4L(re, $, Gs[E - 7], Gs[E - 16]), R = Pt.add4H(W, H, w, Xs[E - 7], Xs[E - 16]);
      Xs[E] = R | 0, Gs[E] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: S, Gl: T, Hh: O, Hl: F } = this;
    for (let E = 0; E < 80; E++) {
      const B = Pt.rotrSH(l, g, 14) ^ Pt.rotrSH(l, g, 18) ^ Pt.rotrBH(l, g, 41), M = Pt.rotrSL(l, g, 14) ^ Pt.rotrSL(l, g, 18) ^ Pt.rotrBL(l, g, 41), H = l & b ^ ~l & S, re = g & k ^ ~g & T, X = Pt.add5L(F, M, re, f4[E], Gs[E]), z = Pt.add5H(X, O, B, H, d4[E], Xs[E]), w = X | 0, $ = Pt.rotrSH(r, s, 28) ^ Pt.rotrBH(r, s, 34) ^ Pt.rotrBH(r, s, 39), W = Pt.rotrSL(r, s, 28) ^ Pt.rotrBL(r, s, 34) ^ Pt.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      O = S | 0, F = T | 0, S = b | 0, T = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Pt.add(d | 0, f | 0, z | 0, w | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Pt.add3L(w, W, ne);
      r = Pt.add3H(J, z, $, R), s = J | 0;
    }
    ({ h: r, l: s } = Pt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Pt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Pt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Pt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Pt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Pt.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: S, l: T } = Pt.add(this.Gh | 0, this.Gl | 0, S | 0, T | 0), { h: O, l: F } = Pt.add(this.Hh | 0, this.Hl | 0, O | 0, F | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, S, T, O, F);
  }
  roundClean() {
    Xs.fill(0), Gs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, h4 = class extends fd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, p4 = class extends fd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, g4 = class extends fd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
fa(() => new fd());
fa(() => new h4());
const y4 = fa(() => new p4());
fa(() => new g4());
var Jt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(Jt || (Jt = {}));
var Qn;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(Qn || (Qn = {}));
function vp(e) {
  return Qn[e];
}
const m4 = () => ({ type: Jt.BoolTrue }), w4 = () => ({ type: Jt.BoolFalse }), b4 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Jt.Buffer, value: ft(e) };
}, ay = BigInt("0xffffffffffffffffffffffffffffffff"), S4 = BigInt(0), cy = BigInt("0x7fffffffffffffffffffffffffffffff"), ly = BigInt("-170141183460469231731687303715884105728"), x4 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = zf(tn(e))), Dr(e, Uint8Array) && (e = zf(e));
  const t = xr(e);
  if (t > cy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${cy}`);
  if (t < ly)
    throw new RangeError(`Cannot construct clarity integer form value less than ${ly}`);
  return { type: Jt.Int, value: t };
}, k4 = (e) => {
  const t = xr(e);
  if (t < S4)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > ay)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${ay}`);
  return { type: Jt.UInt, value: t };
};
function v4(e) {
  return { type: Jt.List, value: e };
}
function T1() {
  return { type: Jt.OptionalNone };
}
function N1(e) {
  return { type: Jt.OptionalSome, value: e };
}
var Ke;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Ke || (Ke = {}));
function A4() {
  return {
    type: Ke.Address,
    version: ra.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function uy(e) {
  if (e && F1(e, Mu))
    throw new Error(`Memo exceeds maximum length of ${Mu} bytes`);
  return { type: Ke.MemoString, content: e };
}
function Ap(e, t) {
  return {
    type: Ke.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function dh(e) {
  if (tn(e).byteLength != ud)
    throw Error("Invalid signature");
  return {
    type: Ke.MessageSignature,
    data: e
  };
}
function E4(e, t, n) {
  return typeof e == "string" && (e = j4(e)), typeof n == "string" && (n = uy(n)), {
    type: Ke.Payload,
    payloadType: on.TokenTransfer,
    recipient: e,
    amount: xr(t),
    memo: n ?? uy("")
  };
}
function $4(e, t, n, r) {
  return typeof t == "string" && (t = To(t)), typeof n == "string" && (n = To(n)), {
    type: Ke.Payload,
    payloadType: on.ContractCall,
    contractAddress: typeof e == "string" ? ki(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function I4(e) {
  return To(e, 4, 1e5);
}
function dy(e, t, n) {
  return typeof e == "string" && (e = To(e)), typeof t == "string" && (t = I4(t)), typeof n == "number" ? {
    type: Ke.Payload,
    payloadType: on.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Ke.Payload,
    payloadType: on.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function C4() {
  return { type: Ke.Payload, payloadType: on.PoisonMicroblock };
}
function fy(e, t) {
  if (e.byteLength != Xi)
    throw Error(`Coinbase buffer size must be ${Xi} bytes`);
  return t != null ? {
    type: Ke.Payload,
    payloadType: on.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Ke.Payload,
    payloadType: on.Coinbase,
    coinbaseBytes: e
  };
}
function L4(e, t, n) {
  if (e.byteLength != Xi)
    throw Error(`Coinbase buffer size must be ${Xi} bytes`);
  if (n.byteLength != oh)
    throw Error(`VRF proof buffer size must be ${oh} bytes`);
  return {
    type: Ke.Payload,
    payloadType: on.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Jt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function T4(e, t, n, r, s, o, i) {
  return {
    type: Ke.Payload,
    payloadType: on.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function To(e, t, n) {
  const r = t || 1, s = n || h3;
  if (F1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ke.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function N4(e, t, n) {
  return {
    type: Ke.Asset,
    address: ki(e),
    contractName: To(t),
    assetName: To(n)
  };
}
function ki(e) {
  const t = da.c32addressDecode(e);
  return {
    type: Ke.Address,
    version: t[0],
    hash160: t[1]
  };
}
function B4(e, t) {
  const n = ki(e), r = To(t);
  return {
    type: Ke.Principal,
    prefix: Lr.Contract,
    address: n,
    contractName: r
  };
}
function M4(e) {
  const t = ki(e);
  return {
    type: Ke.Principal,
    prefix: Lr.Standard,
    address: t
  };
}
function Fa(e, t) {
  return {
    pubKeyEncoding: e,
    type: Ke.TransactionAuthField,
    contents: t
  };
}
function us(e) {
  switch (e.type) {
    case Ke.Address:
      return cl(e);
    case Ke.Principal:
      return B1(e);
    case Ke.LengthPrefixedString:
      return oc(e);
    case Ke.MemoString:
      return P4(e);
    case Ke.Asset:
      return _1(e);
    case Ke.PostCondition:
      return H1(e);
    case Ke.PublicKey:
      return ph(e);
    case Ke.LengthPrefixedList:
      return Ep(e);
    case Ke.Payload:
      return O1(e);
    case Ke.TransactionAuthField:
      return F4(e);
    case Ke.MessageSignature:
      return $p(e);
  }
}
function cl(e) {
  const t = [];
  return t.push(tn(rl(e.version, 1))), t.push(tn(e.hash160)), Rn(t);
}
function rc(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = Zu(ft(t.readBytes(1))), r = ft(t.readBytes(20));
  return { type: Ke.Address, version: n, hash160: r };
}
function B1(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === Lr.Standard || e.prefix === Lr.Contract) && t.push(cl(e.address)), e.prefix === Lr.Contract && t.push(oc(e.contractName)), Rn(t);
}
function _4(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8Enum(Lr, (o) => {
    throw new $r(`Unexpected Principal payload type: ${o}`);
  });
  if (n === Lr.Origin)
    return { type: Ke.Principal, prefix: n };
  const r = rc(t);
  if (n === Lr.Standard)
    return { type: Ke.Principal, prefix: n, address: r };
  const s = co(t);
  return {
    type: Ke.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function oc(e) {
  const t = [], n = ca(e.content), r = n.byteLength;
  return t.push(tn(rl(r, e.lengthPrefixBytes))), t.push(n), Rn(t);
}
function co(e, t, n) {
  t = t || 1;
  const r = Dr(e, yn) ? e : new yn(e), s = Zu(ft(r.readBytes(t))), o = ol(r.readBytes(s));
  return To(o, t, n ?? 128);
}
function P4(e) {
  const t = [], n = ca(e.content), r = l$(ft(n), Mu * 2);
  return t.push(tn(r)), Rn(t);
}
function M1(e) {
  const t = Dr(e, yn) ? e : new yn(e);
  let n = ol(t.readBytes(Mu));
  return n = n.replace(/\u0000*$/, ""), { type: Ke.MemoString, content: n };
}
function _1(e) {
  const t = [];
  return t.push(cl(e.address)), t.push(oc(e.contractName)), t.push(oc(e.assetName)), Rn(t);
}
function fh(e) {
  const t = Dr(e, yn) ? e : new yn(e);
  return {
    type: Ke.Asset,
    address: rc(t),
    contractName: co(t),
    assetName: co(t)
  };
}
function Ep(e) {
  const t = e.values, n = [];
  n.push(tn(rl(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(us(r));
  return Rn(n);
}
function P1(e, t, n) {
  const r = Dr(e, yn) ? e : new yn(e), s = Zu(ft(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case Ke.Address:
        o.push(rc(r));
        break;
      case Ke.LengthPrefixedString:
        o.push(co(r));
        break;
      case Ke.MemoString:
        o.push(M1(r));
        break;
      case Ke.Asset:
        o.push(fh(r));
        break;
      case Ke.PostCondition:
        o.push(O4(r));
        break;
      case Ke.PublicKey:
        o.push(gh(r));
        break;
      case Ke.TransactionAuthField:
        o.push(D4(r));
        break;
    }
  return Ap(o, n);
}
function H4(e) {
  return ft(H1(e));
}
function H1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(B1(e.principal)), (e.conditionType === vn.Fungible || e.conditionType === vn.NonFungible) && t.push(_1(e.asset)), e.conditionType === vn.NonFungible && t.push(qo(e.assetName)), t.push(e.conditionCode), e.conditionType === vn.STX || e.conditionType === vn.Fungible || e.conditionType === vn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Da("The post-condition amount may not be larger than 8 bytes");
    t.push(mi(e.amount, 8));
  }
  return Rn(t);
}
function O4(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8Enum(vn, (a) => {
    throw new $r(`Could not read ${a} as PostConditionType`);
  }), r = _4(t);
  let s, o, i;
  switch (n) {
    case vn.STX:
      return s = t.readUInt8Enum(Uc, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ft(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: vn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case vn.Fungible:
      return o = fh(t), s = t.readUInt8Enum(Uc, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ft(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: vn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case vn.NonFungible:
      o = fh(t);
      const a = Xo(t);
      return s = t.readUInt8Enum(ih, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), {
        type: Ke.PostCondition,
        conditionType: vn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case vn.Staking:
      return s = t.readUInt8Enum(Uc, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ft(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: vn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case vn.PoX: {
      const u = t.readUInt8Enum(ah, (d) => {
        throw new $r(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Ke.PostCondition,
        conditionType: vn.PoX,
        principal: r,
        conditionCode: u
      };
    }
  }
}
function O1(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case on.TokenTransfer:
      t.push(qo(e.recipient)), t.push(mi(e.amount, 8)), t.push(us(e.memo));
      break;
    case on.ContractCall:
      t.push(us(e.contractAddress)), t.push(us(e.contractName)), t.push(us(e.functionName));
      const n = new Uint8Array(4);
      Yi(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(qo(r));
      });
      break;
    case on.SmartContract:
      t.push(us(e.contractName)), t.push(us(e.codeBody));
      break;
    case on.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(us(e.contractName)), t.push(us(e.codeBody));
      break;
    case on.PoisonMicroblock:
      break;
    case on.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case on.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(qo(e.recipient));
      break;
    case on.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(qo(e.recipient ? N1(e.recipient) : T1())), t.push(e.vrfProof);
      break;
    case on.TenureChange:
      t.push(tn(e.tenureHash)), t.push(tn(e.previousTenureHash)), t.push(tn(e.burnViewHash)), t.push(tn(e.previousTenureEnd)), t.push(Yi(new Uint8Array(4), e.previousTenureBlocks)), t.push(nk(new Uint8Array(1), e.cause)), t.push(tn(e.publicKeyHash));
      break;
  }
  return Rn(t);
}
function U4(e) {
  const t = Dr(e, yn) ? e : new yn(e);
  switch (t.readUInt8Enum(on, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case on.TokenTransfer:
      const r = Xo(t), s = xr(t.readBytes(8)), o = M1(t);
      return E4(r, s, o);
    case on.ContractCall:
      const i = rc(t), a = co(t), u = co(t), d = [], f = t.readUInt32BE();
      for (let B = 0; B < f; B++) {
        const M = Xo(t);
        d.push(M);
      }
      return $4(i, a, u, d);
    case on.SmartContract:
      const l = co(t), g = co(t, 4, 1e5);
      return dy(l, g);
    case on.VersionedSmartContract: {
      const B = t.readUInt8Enum(sh, (re) => {
        throw new Error(`Cannot recognize ClarityVersion: ${re}`);
      }), M = co(t), H = co(t, 4, A3);
      return dy(M, H, B);
    }
    case on.PoisonMicroblock:
      return C4();
    case on.Coinbase: {
      const B = t.readBytes(Xi);
      return fy(B);
    }
    case on.CoinbaseToAltRecipient: {
      const B = t.readBytes(Xi), M = Xo(t);
      return fy(B, M);
    }
    case on.NakamotoCoinbase: {
      const B = t.readBytes(Xi), M = Xo(t), H = t.readBytes(oh);
      return L4(B, M, H);
    }
    case on.TenureChange:
      const b = ft(t.readBytes(20)), k = ft(t.readBytes(20)), S = ft(t.readBytes(20)), T = ft(t.readBytes(32)), O = t.readUInt32BE(), F = t.readUInt8Enum(ch, (B) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${B}`);
      }), E = ft(t.readBytes(20));
      return T4(b, k, S, T, O, F, E);
  }
}
function hh(e) {
  const t = Dr(e, yn) ? e : new yn(e);
  return dh(ft(t.readBytes(ud)));
}
function D4(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8Enum($o, (r) => {
    throw new $r(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case $o.PublicKeyCompressed:
      return Fa(Nn.Compressed, gh(t));
    case $o.PublicKeyUncompressed:
      return Fa(Nn.Uncompressed, hc(S$(gh(t).data)));
    case $o.SignatureCompressed:
      return Fa(Nn.Compressed, hh(t));
    case $o.SignatureUncompressed:
      return Fa(Nn.Uncompressed, hh(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function $p(e) {
  return tn(e.data);
}
function F4(e) {
  const t = [];
  switch (e.contents.type) {
    case Ke.PublicKey:
      t.push(e.pubKeyEncoding === Nn.Compressed ? $o.PublicKeyCompressed : $o.PublicKeyUncompressed), t.push(tn(b$(e.contents.data)));
      break;
    case Ke.MessageSignature:
      t.push(e.pubKeyEncoding === Nn.Compressed ? $o.SignatureCompressed : $o.SignatureUncompressed), t.push($p(e.contents));
      break;
  }
  return Rn(t);
}
function ph(e) {
  return e.data.slice();
}
function gh(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8(), r = n === 4 ? y3 : g3;
  return hc(Rn([n, t.readBytes(r)]));
}
function Ip(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === fn.P2PKH || t === fn.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === fn.P2WPKH || t === fn.P2WSH || t === fn.P2WSHNonSequential) && !r.map((s) => s.data).every(pc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case fn.P2PKH:
      return Pl(e, u$(r[0].data));
    case fn.P2WPKH:
      return Pl(e, d$(r[0].data));
    case fn.P2SH:
    case fn.P2SHNonSequential:
      return Pl(e, f$(n, r.map(ph)));
    case fn.P2WSH:
    case fn.P2WSHNonSequential:
      return Pl(e, h$(n, r.map(ph)));
  }
}
function Pl(e, t) {
  return { type: Ke.Address, version: e, hash160: t };
}
function Cp(e) {
  return da.c32address(e.version, e.hash160);
}
function hy(e) {
  const [t, n, r] = e.split(/\.|::/);
  return N4(t, n, r);
}
function $c(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return B4(t, n);
  } else
    return M4(e);
}
function j4(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return V4(t, n);
  } else
    return R4(e);
}
function R4(e) {
  const t = ki(e);
  return { type: Jt.PrincipalStandard, value: Cp(t) };
}
function z4(e) {
  return { type: Jt.PrincipalStandard, value: Cp(e) };
}
function V4(e, t) {
  const n = ki(e), r = To(t);
  return U1(n, r);
}
function U1(e, t) {
  if (ca(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Jt.PrincipalContract,
    value: `${Cp(e)}.${t.content}`
  };
}
function X4(e) {
  return { type: Jt.ResponseErr, value: e };
}
function G4(e) {
  return { type: Jt.ResponseOk, value: e };
}
const q4 = (e) => ({ type: Jt.StringASCII, value: e }), Y4 = (e) => ({ type: Jt.StringUTF8, value: e });
function K4(e) {
  for (const t in e)
    if (!p$(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Jt.Tuple, value: e };
}
function Xo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new yn(tn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new yn(e) : t = e;
  switch (t.readUInt8Enum(Qn, (r) => {
    throw new $r(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Qn.int:
      return x4(zf(t.readBytes(16)));
    case Qn.uint:
      return k4(t.readBytes(16));
    case Qn.buffer:
      const r = t.readUInt32BE();
      return b4(t.readBytes(r));
    case Qn.true:
      return m4();
    case Qn.false:
      return w4();
    case Qn.address:
      const s = rc(t);
      return z4(s);
    case Qn.contract:
      const o = rc(t), i = co(t);
      return U1(o, i);
    case Qn.ok:
      return G4(Xo(t));
    case Qn.err:
      return X4(Xo(t));
    case Qn.none:
      return T1();
    case Qn.some:
      return N1(Xo(t));
    case Qn.list:
      const a = t.readUInt32BE(), u = [];
      for (let S = 0; S < a; S++)
        u.push(Xo(t));
      return v4(u);
    case Qn.tuple:
      const d = t.readUInt32BE(), f = {};
      for (let S = 0; S < d; S++) {
        const T = co(t).content;
        if (T === void 0)
          throw new $r('"content" is undefined');
        f[T] = Xo(t);
      }
      return K4(f);
    case Qn.ascii:
      const l = t.readUInt32BE(), g = Yx(t.readBytes(l));
      return q4(g);
    case Qn.utf8:
      const b = t.readUInt32BE(), k = ol(t.readBytes(b));
      return Y4(k);
    default:
      throw new $r("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Zo(e, t) {
  return Rn([vp(e), t]);
}
function W4(e) {
  return new Uint8Array([vp(e.type)]);
}
function J4(e) {
  return e.type === Jt.OptionalNone ? new Uint8Array([vp(e.type)]) : Zo(e.type, qo(e.value));
}
function Z4(e) {
  const t = new Uint8Array(4);
  return Yi(t, Math.ceil(e.value.length / 2), 0), Zo(e.type, Wo(t, tn(e.value)));
}
function Q4(e) {
  const t = ep(zx(BigInt(e.value), BigInt(p3)), x1);
  return Zo(e.type, t);
}
function e$(e) {
  const t = ep(BigInt(e.value), x1);
  return Zo(e.type, t);
}
function t$(e) {
  return Zo(e.type, cl(ki(e.value)));
}
function n$(e) {
  const [t, n] = g$(e.value);
  return Zo(e.type, Wo(cl(ki(t)), oc(To(n))));
}
function r$(e) {
  return Zo(e.type, qo(e.value));
}
function o$(e) {
  const t = [], n = new Uint8Array(4);
  Yi(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = qo(r);
    t.push(s);
  }
  return Zo(e.type, Rn(t));
}
function s$(e) {
  const t = [], n = new Uint8Array(4);
  Yi(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = To(s);
    t.push(oc(o));
    const i = qo(e.value[s]);
    t.push(i);
  }
  return Zo(e.type, Rn(t));
}
function D1(e, t) {
  const n = [], r = t == "ascii" ? qx(e.value) : ca(e.value), s = new Uint8Array(4);
  return Yi(s, r.length, 0), n.push(s), n.push(r), Zo(e.type, Rn(n));
}
function i$(e) {
  return D1(e, "ascii");
}
function a$(e) {
  return D1(e, "utf8");
}
function yh(e) {
  return ft(qo(e));
}
function qo(e) {
  switch (e.type) {
    case Jt.BoolTrue:
    case Jt.BoolFalse:
      return W4(e);
    case Jt.OptionalNone:
    case Jt.OptionalSome:
      return J4(e);
    case Jt.Buffer:
      return Z4(e);
    case Jt.UInt:
      return e$(e);
    case Jt.Int:
      return Q4(e);
    case Jt.PrincipalStandard:
      return t$(e);
    case Jt.PrincipalContract:
      return n$(e);
    case Jt.ResponseOk:
    case Jt.ResponseErr:
      return r$(e);
    case Jt.List:
      return o$(e);
    case Jt.Tuple:
      return s$(e);
    case Jt.StringASCII:
      return i$(e);
    case Jt.StringUTF8:
      return a$(e);
    default:
      throw new Da("Unable to serialize. Invalid Clarity Value.");
  }
}
const c$ = (e) => e.length % 2 ? `0${e}` : e, l$ = (e, t) => e.padEnd(t, "0"), F1 = (e, t) => e ? ca(e).length > t : !1;
function mh(e) {
  return m1(e);
}
const qc = (e) => z3(Sp(e)), Lp = (e) => ft(y4(e)), u$ = (e) => ft(qc(e)), d$ = (e) => {
  const t = qc(e), n = Wo(new Uint8Array([0]), new Uint8Array([t.length]), t), r = qc(n);
  return ft(r);
}, f$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = qc(r);
  return ft(s);
}, h$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = Sp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Rn(o), a = qc(i);
  return ft(a);
};
function p$(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function g$(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = E1.create(Sp, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function hc(e) {
  return e = typeof e == "string" ? tn(e) : e, {
    type: Ke.PublicKey,
    data: e
  };
}
function y$(e, t, n = Nn.Compressed) {
  const r = Zx(t), s = new Zr(gg(r.r), gg(r.s)), o = zt.fromSignature(e, s, r.recoveryId), i = n === Nn.Compressed;
  return o.toHex(i);
}
function m$(e) {
  return typeof e == "string" ? e : ft(e);
}
const Tp = m$;
function j1(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === Jx;
}
function pc(e) {
  return !Tp(e).startsWith("04");
}
function w$(e) {
  e = tp(e);
  const t = j1(e);
  return ft(sl(e.slice(0, 32), t));
}
function b$(e) {
  return zt.fromHex(Tp(e)).toHex(!0);
}
function S$(e) {
  return zt.fromHex(Tp(e)).toHex(!1);
}
function x$(e, t) {
  e = tp(e);
  const [n, r] = ed(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return rl(r, 1) + Zr.fromHex(n).toCompactHex();
}
function Np() {
  return {
    type: Ke.MessageSignature,
    data: ft(new Uint8Array(ud))
  };
}
function R1(e, t, n, r) {
  const s = Ip(0, e, 1, [hc(t)]).hash160, o = pc(t) ? Nn.Compressed : Nn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: xr(n),
    fee: xr(r),
    keyEncoding: o,
    signature: Np()
  };
}
function Yc(e) {
  return "signature" in e;
}
function py(e) {
  return e === fn.P2SH || e === fn.P2WSH;
}
function k$(e) {
  return e === fn.P2SHNonSequential || e === fn.P2WSHNonSequential;
}
function gy(e) {
  const t = mh(e);
  return t.nonce = 0, t.fee = 0, Yc(t) ? t.signature = Np() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function v$(e) {
  const t = [
    e.hashMode,
    tn(e.signer),
    mi(e.nonce, 8),
    mi(e.fee, 8),
    e.keyEncoding,
    $p(e.signature)
  ];
  return Rn(t);
}
function A$(e) {
  const t = [
    e.hashMode,
    tn(e.signer),
    mi(e.nonce, 8),
    mi(e.fee, 8)
  ], n = Ap(e.fields);
  t.push(Ep(n));
  const r = new Uint8Array(2);
  return ek(r, e.signaturesRequired, 0), t.push(r), Rn(t);
}
function E$(e, t) {
  const n = ft(t.readBytes(20)), r = BigInt(`0x${ft(t.readBytes(8))}`), s = BigInt(`0x${ft(t.readBytes(8))}`), o = t.readUInt8Enum(Nn, (a) => {
    throw new $r(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === fn.P2WPKH && o != Nn.Compressed)
    throw new $r("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = hh(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function $$(e, t) {
  const n = ft(t.readBytes(20)), r = BigInt("0x" + ft(t.readBytes(8))), s = BigInt("0x" + ft(t.readBytes(8))), o = P1(t, Ke.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Ke.PublicKey:
        pc(d.contents.data) || (i = !0);
        break;
      case Ke.MessageSignature:
        if (d.pubKeyEncoding === Nn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new Di("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === fn.P2WSH || e === fn.P2WSHNonSequential))
    throw new Di("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function Wd(e) {
  return Yc(e) ? v$(e) : A$(e);
}
function Jd(e) {
  const t = e.readUInt8Enum(fn, (n) => {
    throw new $r(`Could not parse ${n} as AddressHashMode`);
  });
  return t === fn.P2PKH || t === fn.P2WPKH ? E$(t, e) : $$(t, e);
}
function z1(e, t, n, r) {
  const o = e + ft(new Uint8Array([t])) + ft(mi(n, 8)) + ft(mi(r, 8));
  if (tn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Lp(tn(o));
}
function V1(e, t, n) {
  const r = 33 + ud, s = pc(t.data) ? Nn.Compressed : Nn.Uncompressed, o = e + c$(s.toString(16)) + n, i = tn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Lp(i);
}
function I$(e, t, n, r, s) {
  const o = z1(e, t, n, r), i = x$(s, o), a = hc(w$(s)), u = V1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function X1(e, t, n, r, s, o) {
  const i = z1(e, t, n, r), a = hc(y$(i, o, s)), u = V1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: u
  };
}
function C$() {
  const e = R1(fn.P2PKH, "", 0, 0);
  return e.signer = A4().hash160, e.keyEncoding = Nn.Compressed, e.signature = Np(), e;
}
function yy(e, t, n) {
  return Yc(e) ? L$(e, t, n) : T$(e, t, n);
}
function L$(e, t, n) {
  const { pubKey: r, nextSigHash: s } = X1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = Ip(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Di(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function T$(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case Ke.PublicKey:
        pc(u.contents.data) || (o = !0), r.push(u.contents);
        break;
      case Ke.MessageSignature:
        u.pubKeyEncoding === Nn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = X1(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents.data);
        if (py(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Di("Too many signatures");
        break;
    }
  if (py(e.hashMode) && i !== e.signaturesRequired || k$(e.hashMode) && i < e.signaturesRequired)
    throw new Di("Incorrect number of signatures");
  if (o && (e.hashMode === fn.P2WSH || e.hashMode === fn.P2WSHNonSequential))
    throw new Di("Uncompressed keys are not allowed in this hash mode");
  const a = Ip(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new Di(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function G1(e) {
  return {
    authType: On.Standard,
    spendingCondition: e
  };
}
function q1(e, t) {
  return {
    authType: On.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || R1(fn.P2PKH, "0".repeat(66), 0, 0)
  };
}
function my(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case On.Standard:
        return G1(gy(e.spendingCondition));
      case On.Sponsored:
        return q1(gy(e.spendingCondition), C$());
      default:
        throw new Pu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function N$(e, t) {
  switch (e.authType) {
    case On.Standard:
      return yy(e.spendingCondition, t, On.Standard);
    case On.Sponsored:
      return yy(e.spendingCondition, t, On.Standard);
    default:
      throw new Pu("Invalid origin auth type");
  }
}
function B$(e, t) {
  switch (e.authType) {
    case On.Standard:
      const n = {
        ...e.spendingCondition,
        fee: xr(t)
      };
      return { ...e, spendingCondition: n };
    case On.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: xr(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function M$(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: xr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function _$(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: xr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function P$(e, t) {
  const n = {
    ...t,
    nonce: xr(t.nonce),
    fee: xr(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function H$(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case On.Standard:
      t.push(Wd(e.spendingCondition));
      break;
    case On.Sponsored:
      t.push(Wd(e.spendingCondition)), t.push(Wd(e.sponsorSpendingCondition));
      break;
  }
  return Rn(t);
}
function O$(e) {
  const t = e.readUInt8Enum(On, (r) => {
    throw new $r(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case On.Standard:
      return n = Jd(e), G1(n);
    case On.Sponsored:
      n = Jd(e);
      const r = Jd(e);
      return q1(n, r);
  }
}
class U$ {
  constructor({ auth: t, payload: n, postConditions: r = Ap([]), postConditionMode: s = _u.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = d3(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: xr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Gr.Any;
  }
  signBegin() {
    const t = mh(this);
    return t.auth = my(t.auth), t.txid();
  }
  verifyBegin() {
    const t = mh(this);
    return t.auth = my(t.auth), t.txid();
  }
  verifyOrigin() {
    return N$(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, On.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === On.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, On.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = typeof t == "object" && "type" in t ? t : hc(t), r = this.auth.spendingCondition;
    if (r && !Yc(r)) {
      const s = pc(n.data);
      r.fields.push(Fa(s ? Nn.Compressed : Nn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = I$(n, r, t.fee, t.nonce, s);
    if (Yc(t))
      t.signature = dh(o);
    else {
      const a = j1(s);
      t.fields.push(Fa(a ? Nn.Compressed : Nn.Uncompressed, dh(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return Lp(t);
  }
  setSponsor(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Pu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = P$(this.auth, t);
  }
  setFee(t) {
    this.auth = B$(this.auth, t);
  }
  setNonce(t) {
    this.auth = M$(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Pu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = _$(this.auth, t);
  }
  serialize() {
    return ft(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new Da('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new Da('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Da('"auth" is undefined');
    if (this.payload === void 0)
      throw new Da('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Yi(n, this.chainId, 0), t.push(n), t.push(H$(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(Ep(this.postConditions)), t.push(O1(this.payload)), Rn(t);
  }
}
function D$(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8Enum(na, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = O$(t), o = t.readUInt8Enum(Gr, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = t.readUInt8Enum(_u, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), a = P1(t, Ke.PostCondition), u = U4(t), d = new U$({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: u,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const wy = BigInt("18446744073709551615");
function Zd(e) {
  const t = xr(e);
  if (t < 0n || t > wy)
    throw new RangeError(`Post-condition amount must be between 0 and ${wy} (u64 max), received: ${t}`);
  return t;
}
var wh;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(wh || (wh = {}));
var bh;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(bh || (bh = {}));
function F$(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: vn.STX,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: Hl(e.condition),
        amount: Zd(e.amount)
      };
    case "ft-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: vn.Fungible,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: Hl(e.condition),
        amount: Zd(e.amount),
        asset: hy(e.asset)
      };
    case "nft-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: vn.NonFungible,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: Hl(e.condition),
        asset: hy(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: vn.Staking,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: Hl(e.condition),
        amount: Zd(e.amount)
      };
    case "pox-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: vn.PoX,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: j$(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function Hl(e) {
  return wh[e];
}
function j$(e) {
  return bh[e];
}
function Y1(e) {
  const t = F$(e);
  return H4(t);
}
function R$(e, t, n) {
  return Mp(K1(e), n);
}
function K1(e, t) {
  let n = e;
  if (typeof n == "number") {
    if (!Number.isInteger(n))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (n > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(n);
  }
  if (typeof n == "string")
    if (n.toLowerCase().startsWith("0x")) {
      let r = n.slice(2);
      r = r.padStart(r.length + r.length % 2, "0"), n = Kc(r);
    } else
      try {
        return BigInt(n);
      } catch (r) {
        if (r instanceof SyntaxError)
          throw new RangeError(`Invalid value. String integer '${n}' is not finite.`);
      }
  if (typeof n == "bigint")
    return n;
  if (n instanceof Uint8Array)
    return BigInt(`0x${X$(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Bp(e, t = 8) {
  return (typeof e == "bigint" ? e : K1(e)).toString(16).padStart(t * 2, "0");
}
function Mp(e, t = 16) {
  const n = Bp(e, t);
  return Kc(n);
}
function z$(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const V$ = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function X$(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += V$[n];
  return t;
}
function Kc(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e;
  const t = e.length % 2 ? `0${e}` : e, n = new Uint8Array(t.length / 2);
  for (let r = 0; r < n.length; r++) {
    const s = r * 2, o = t.slice(s, s + 2), i = Number.parseInt(o, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    n[r] = i;
  }
  return n;
}
function _p(e) {
  return new TextEncoder().encode(e);
}
function G$(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function q$(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function by(e) {
  if (e.some(q$))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Pp(...e) {
  if (!e.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (e.length === 1)
    return e[0];
  const t = e.reduce((r, s) => r + s.length, 0), n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function Ss(e) {
  return Pp(...e.map((t) => typeof t == "number" ? by([t]) : t instanceof Array ? by(t) : t));
}
function hd(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var Sh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Sh || (Sh = {}));
Sh.Mainnet;
const Y$ = 128, K$ = 128, W1 = 16;
var xh;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(xh || (xh = {}));
var Sy;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Sy || (Sy = {}));
var xy;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(xy || (xy = {}));
var vo;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(vo || (vo = {}));
const Qd = ["onChainOnly", "offChainOnly", "any"];
Qd[0] + "", vo.OnChainOnly, Qd[1] + "", vo.OffChainOnly, Qd[2] + "", vo.Any, vo.OnChainOnly + "", vo.OnChainOnly, vo.OffChainOnly + "", vo.OffChainOnly, vo.Any + "", vo.Any;
var kh;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(kh || (kh = {}));
kh.Mainnet;
var ky;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(ky || (ky = {}));
var Pi;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Pi || (Pi = {}));
var vy;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(vy || (vy = {}));
var Ay;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Ay || (Ay = {}));
var Ey;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ey || (Ey = {}));
var $y;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})($y || ($y = {}));
var Iy;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Iy || (Iy = {}));
var Cy;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Cy || (Cy = {}));
var vh;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(vh || (vh = {}));
var Ly;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ly || (Ly = {}));
var Ty;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Ty || (Ty = {}));
function Ah(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function W$(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function J1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function J$(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Ah(e.outputLen), Ah(e.blockLen);
}
function Z$(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function Q$(e, t) {
  J1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ef = {
  number: Ah,
  bool: W$,
  bytes: J1,
  hash: J$,
  exists: Z$,
  output: Q$
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const tf = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), jo = (e, t) => e << 32 - t | e >>> t, e8 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!e8)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function t8(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Z1(e) {
  if (typeof e == "string" && (e = t8(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let n8 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ha(e) {
  const t = (r) => e().update(Z1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function r8(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let Hp = class extends n8 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = tf(this.buffer);
  }
  update(t) {
    ef.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Z1(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = tf(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ef.exists(this), ef.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    r8(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = tf(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const o8 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Q1 = Uint8Array.from({ length: 16 }, (e, t) => t), s8 = Q1.map((e) => (9 * e + 5) % 16);
let Op = [Q1], Up = [s8];
for (let e = 0; e < 4; e++)
  for (let t of [Op, Up])
    t.push(t[e].map((n) => o8[n]));
const eS = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), i8 = Op.map((e, t) => e.map((n) => eS[t][n])), a8 = Up.map((e, t) => e.map((n) => eS[t][n])), c8 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), l8 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ol = (e, t) => e << t | e >>> 32 - t;
function Ny(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Ul = new Uint32Array(16);
let u8 = class extends Hp {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let b = 0; b < 16; b++, n += 4)
      Ul[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, S = c8[b], T = l8[b], O = Op[b], F = Up[b], E = i8[b], B = a8[b];
      for (let M = 0; M < 16; M++) {
        const H = Ol(r + Ny(b, o, a, d) + Ul[O[M]] + S, E[M]) + l | 0;
        r = l, l = d, d = Ol(a, 10) | 0, a = o, o = H;
      }
      for (let M = 0; M < 16; M++) {
        const H = Ol(s + Ny(k, i, u, f) + Ul[F[M]] + T, B[M]) + g | 0;
        s = g, g = f, f = Ol(u, 10) | 0, u = i, i = H;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Ul.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
ha(() => new u8());
const d8 = (e, t, n) => e & t ^ ~e & n, f8 = (e, t, n) => e & t ^ e & n ^ t & n, h8 = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), qs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ys = new Uint32Array(64);
let tS = class extends Hp {
  constructor() {
    super(64, 32, 8, !1), this.A = qs[0] | 0, this.B = qs[1] | 0, this.C = qs[2] | 0, this.D = qs[3] | 0, this.E = qs[4] | 0, this.F = qs[5] | 0, this.G = qs[6] | 0, this.H = qs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Ys[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ys[l - 15], b = Ys[l - 2], k = jo(g, 7) ^ jo(g, 18) ^ g >>> 3, S = jo(b, 17) ^ jo(b, 19) ^ b >>> 10;
      Ys[l] = S + Ys[l - 7] + k + Ys[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = jo(a, 6) ^ jo(a, 11) ^ jo(a, 25), b = f + g + d8(a, u, d) + h8[l] + Ys[l] | 0, S = (jo(r, 2) ^ jo(r, 13) ^ jo(r, 22)) + f8(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Ys.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, p8 = class extends tS {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
ha(() => new tS());
ha(() => new p8());
const Dl = BigInt(2 ** 32 - 1), Eh = BigInt(32);
function nS(e, t = !1) {
  return t ? { h: Number(e & Dl), l: Number(e >> Eh & Dl) } : { h: Number(e >> Eh & Dl) | 0, l: Number(e & Dl) | 0 };
}
function g8(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = nS(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const y8 = (e, t) => BigInt(e >>> 0) << Eh | BigInt(t >>> 0), m8 = (e, t, n) => e >>> n, w8 = (e, t, n) => e << 32 - n | t >>> n, b8 = (e, t, n) => e >>> n | t << 32 - n, S8 = (e, t, n) => e << 32 - n | t >>> n, x8 = (e, t, n) => e << 64 - n | t >>> n - 32, k8 = (e, t, n) => e >>> n - 32 | t << 64 - n, v8 = (e, t) => t, A8 = (e, t) => e, E8 = (e, t, n) => e << n | t >>> 32 - n, $8 = (e, t, n) => t << n | e >>> 32 - n, I8 = (e, t, n) => t << n - 32 | e >>> 64 - n, C8 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function L8(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const T8 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), N8 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, B8 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), M8 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, _8 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), P8 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ht = {
  fromBig: nS,
  split: g8,
  toBig: y8,
  shrSH: m8,
  shrSL: w8,
  rotrSH: b8,
  rotrSL: S8,
  rotrBH: x8,
  rotrBL: k8,
  rotr32H: v8,
  rotr32L: A8,
  rotlSH: E8,
  rotlSL: $8,
  rotlBH: I8,
  rotlBL: C8,
  add: L8,
  add3L: T8,
  add3H: N8,
  add4L: B8,
  add4H: M8,
  add5H: P8,
  add5L: _8
}, [H8, O8] = Ht.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), Ks = new Uint32Array(80), Ws = new Uint32Array(80);
let pd = class extends Hp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: S, Hl: T } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = T | 0;
  }
  process(t, n) {
    for (let E = 0; E < 16; E++, n += 4)
      Ks[E] = t.getUint32(n), Ws[E] = t.getUint32(n += 4);
    for (let E = 16; E < 80; E++) {
      const B = Ks[E - 15] | 0, M = Ws[E - 15] | 0, H = Ht.rotrSH(B, M, 1) ^ Ht.rotrSH(B, M, 8) ^ Ht.shrSH(B, M, 7), re = Ht.rotrSL(B, M, 1) ^ Ht.rotrSL(B, M, 8) ^ Ht.shrSL(B, M, 7), X = Ks[E - 2] | 0, z = Ws[E - 2] | 0, w = Ht.rotrSH(X, z, 19) ^ Ht.rotrBH(X, z, 61) ^ Ht.shrSH(X, z, 6), $ = Ht.rotrSL(X, z, 19) ^ Ht.rotrBL(X, z, 61) ^ Ht.shrSL(X, z, 6), W = Ht.add4L(re, $, Ws[E - 7], Ws[E - 16]), R = Ht.add4H(W, H, w, Ks[E - 7], Ks[E - 16]);
      Ks[E] = R | 0, Ws[E] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: S, Gl: T, Hh: O, Hl: F } = this;
    for (let E = 0; E < 80; E++) {
      const B = Ht.rotrSH(l, g, 14) ^ Ht.rotrSH(l, g, 18) ^ Ht.rotrBH(l, g, 41), M = Ht.rotrSL(l, g, 14) ^ Ht.rotrSL(l, g, 18) ^ Ht.rotrBL(l, g, 41), H = l & b ^ ~l & S, re = g & k ^ ~g & T, X = Ht.add5L(F, M, re, O8[E], Ws[E]), z = Ht.add5H(X, O, B, H, H8[E], Ks[E]), w = X | 0, $ = Ht.rotrSH(r, s, 28) ^ Ht.rotrBH(r, s, 34) ^ Ht.rotrBH(r, s, 39), W = Ht.rotrSL(r, s, 28) ^ Ht.rotrBL(r, s, 34) ^ Ht.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      O = S | 0, F = T | 0, S = b | 0, T = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Ht.add(d | 0, f | 0, z | 0, w | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Ht.add3L(w, W, ne);
      r = Ht.add3H(J, z, $, R), s = J | 0;
    }
    ({ h: r, l: s } = Ht.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ht.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ht.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ht.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ht.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Ht.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: S, l: T } = Ht.add(this.Gh | 0, this.Gl | 0, S | 0, T | 0), { h: O, l: F } = Ht.add(this.Hh | 0, this.Hl | 0, O | 0, F | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, S, T, O, F);
  }
  roundClean() {
    Ks.fill(0), Ws.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, U8 = class extends pd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, D8 = class extends pd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, F8 = class extends pd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ha(() => new pd());
ha(() => new U8());
ha(() => new D8());
ha(() => new F8());
function j8(e, t, n) {
  const s = Y$;
  if (r5(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: xh.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var sr;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(sr || (sr = {}));
let R8 = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, rS = class extends R8 {
  constructor(t) {
    super(t);
  }
};
function gd(e) {
  const t = [];
  return t.push(Kc(Bp(e.version, 1))), t.push(Kc(e.hash160)), Ss(t);
}
function z8(e) {
  const t = [];
  return t.push(e.prefix), t.push(gd(e.address)), e.prefix === vh.Contract && t.push(Wc(e.contractName)), Ss(t);
}
function Wc(e) {
  const t = [], n = _p(e.content), r = n.byteLength;
  return t.push(Kc(Bp(r, e.lengthPrefixBytes))), t.push(n), Ss(t);
}
function V8(e) {
  const t = [];
  return t.push(gd(e.address)), t.push(Wc(e.contractName)), t.push(Wc(e.assetName)), Ss(t);
}
function oS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(z8(e.principal)), (e.conditionType === Pi.Fungible || e.conditionType === Pi.NonFungible) && t.push(V8(e.assetInfo)), e.conditionType === Pi.NonFungible && t.push(wi(e.assetName)), t.push(e.conditionCode), e.conditionType === Pi.STX || e.conditionType === Pi.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new rS("The post-condition amount may not be larger than 8 bytes");
    t.push(R$(e.amount, !1, 8));
  }
  return Ss(t);
}
function Qo(e, t) {
  return Ss([e, t]);
}
function X8(e) {
  return new Uint8Array([e.type]);
}
function G8(e) {
  return e.type === sr.OptionalNone ? new Uint8Array([e.type]) : Qo(e.type, wi(e.value));
}
function q8(e) {
  const t = new Uint8Array(4);
  return hd(t, e.buffer.length, 0), Qo(e.type, Pp(t, e.buffer));
}
function Y8(e) {
  const t = Mp(z$(e.value, BigInt(K$)), W1);
  return Qo(e.type, t);
}
function K8(e) {
  const t = Mp(e.value, W1);
  return Qo(e.type, t);
}
function W8(e) {
  return Qo(e.type, gd(e.address));
}
function J8(e) {
  return Qo(e.type, Pp(gd(e.address), Wc(e.contractName)));
}
function Z8(e) {
  return Qo(e.type, wi(e.value));
}
function Q8(e) {
  const t = [], n = new Uint8Array(4);
  hd(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = wi(r);
    t.push(s);
  }
  return Qo(e.type, Ss(t));
}
function e5(e) {
  const t = [], n = new Uint8Array(4);
  hd(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = j8(s);
    t.push(Wc(o));
    const i = wi(e.data[s]);
    t.push(i);
  }
  return Qo(e.type, Ss(t));
}
function sS(e, t) {
  const n = [], r = t == "ascii" ? G$(e.data) : _p(e.data), s = new Uint8Array(4);
  return hd(s, r.length, 0), n.push(s), n.push(r), Qo(e.type, Ss(n));
}
function t5(e) {
  return sS(e, "ascii");
}
function n5(e) {
  return sS(e, "utf8");
}
function wi(e) {
  switch (e.type) {
    case sr.BoolTrue:
    case sr.BoolFalse:
      return X8(e);
    case sr.OptionalNone:
    case sr.OptionalSome:
      return G8(e);
    case sr.Buffer:
      return q8(e);
    case sr.UInt:
      return K8(e);
    case sr.Int:
      return Y8(e);
    case sr.PrincipalStandard:
      return W8(e);
    case sr.PrincipalContract:
      return J8(e);
    case sr.ResponseOk:
    case sr.ResponseErr:
      return Z8(e);
    case sr.List:
      return Q8(e);
    case sr.Tuple:
      return e5(e);
    case sr.StringASCII:
      return t5(e);
    case sr.StringUTF8:
      return n5(e);
    default:
      throw new rS("Unable to serialize. Invalid Clarity Value.");
  }
}
const r5 = (e, t) => e ? _p(e).length > t : !1, o5 = "connect-ui";
let pu, iS, qr = !1, $h = !1;
const ws = (e, t = "") => () => {
}, s5 = (e, t) => () => {
}, i5 = "{visibility:hidden}.hydrated{visibility:inherit}", By = {}, a5 = "http://www.w3.org/2000/svg", c5 = "http://www.w3.org/1999/xhtml", l5 = (e) => e != null, Dp = (e) => (e = typeof e, e === "object" || e === "function");
function aS(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const Nt = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !Dp(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? Ih(null, r) : r), o = s);
  };
  if (a(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const u = Ih(e, null);
  return u.$attrs$ = t, i.length > 0 && (u.$children$ = i), u;
}, Ih = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, u5 = {}, d5 = (e) => e && e.$tag$ === u5, f5 = (e, t) => e != null && !Dp(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, h5 = (e) => gc(e).$hostElement$, p5 = (e, t, n) => {
  const r = Sr.ce(t, n);
  return e.dispatchEvent(r), r;
}, My = /* @__PURE__ */ new WeakMap(), g5 = (e, t, n) => {
  let r = Hu.get(e);
  P5 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, Hu.set(e, r);
}, y5 = (e, t, n, r) => {
  var s;
  let o = cS(t);
  const i = Hu.get(o);
  if (e = e.nodeType === 11 ? e : Yo, i)
    if (typeof i == "string") {
      e = e.head || e;
      let a = My.get(e), u;
      if (a || My.set(e, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          u = Yo.createElement("style"), u.innerHTML = i;
          const d = (s = Sr.$nonce$) !== null && s !== void 0 ? s : aS(Yo);
          d != null && u.setAttribute("nonce", d), e.insertBefore(u, e.querySelector("link"));
        }
        a && a.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, m5 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = ws("attachStyles", t.$tagName$), o = y5(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, cS = (e, t) => "sc-" + e.$tagName$, _y = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = Hy(e, t), a = t.toLowerCase();
    if (t === "class") {
      const u = e.classList, d = Py(n), f = Py(r);
      u.remove(...d.filter((l) => l && !f.includes(l))), u.add(...f.filter((l) => l && !d.includes(l)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : Hy(yd, a) ? t = a.slice(2) : t = a[2] + t.slice(3), n && Sr.rel(e, t, n, !1), r && Sr.ael(e, t, r, !1);
    else {
      const u = Dp(r);
      if ((i || u && r !== null) && !s)
        try {
          if (e.tagName.includes("-"))
            e[t] = r;
          else {
            const d = r ?? "";
            t === "list" ? i = !1 : (n == null || e[t] != d) && (e[t] = d);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || e.getAttribute(t) === "") && e.removeAttribute(t) : (!i || o & 4 || s) && !u && (r = r === !0 ? "" : r, e.setAttribute(t, r));
    }
  }
}, w5 = /\s/, Py = (e) => e ? e.split(w5) : [], lS = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || By, i = t.$attrs$ || By;
  for (r in o)
    r in i || _y(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    _y(s, r, o[r], i[r], n, t.$flags$);
}, Fp = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = Yo.createTextNode(s.$text$);
  else {
    if (qr || (qr = s.$tag$ === "svg"), i = s.$elm$ = Yo.createElementNS(qr ? a5 : c5, s.$tag$), qr && s.$tag$ === "foreignObject" && (qr = !1), lS(null, s, qr), l5(pu) && i["s-si"] !== pu && i.classList.add(i["s-si"] = pu), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = Fp(e, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? qr = !1 : i.tagName === "foreignObject" && (qr = !0);
  }
  return i;
}, uS = (e, t, n, r, s, o) => {
  let i = e, a;
  for (i.shadowRoot && i.tagName === iS && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = Fp(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, t)));
}, dS = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, b5 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, a = t[0], u = t[i], d = r.length - 1, f = r[0], l = r[d], g;
  for (; s <= i && o <= d; )
    a == null ? a = t[++s] : u == null ? u = t[--i] : f == null ? f = r[++o] : l == null ? l = r[--d] : Fl(a, f) ? (Mc(a, f), a = t[++s], f = r[++o]) : Fl(u, l) ? (Mc(u, l), u = t[--i], l = r[--d]) : Fl(a, l) ? (Mc(a, l), e.insertBefore(a.$elm$, u.$elm$.nextSibling), a = t[++s], l = r[--d]) : Fl(u, f) ? (Mc(u, f), e.insertBefore(u.$elm$, a.$elm$), u = t[--i], f = r[++o]) : (g = Fp(t && t[o], n, o), f = r[++o], g && a.$elm$.parentNode.insertBefore(g, a.$elm$));
  s > i ? uS(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && dS(t, s, i);
}, Fl = (e, t) => e.$tag$ === t.$tag$, Mc = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (qr = o === "svg" ? !0 : o === "foreignObject" ? !1 : qr, lS(e, t, qr), r !== null && s !== null ? b5(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), uS(n, null, t, s, 0, s.length - 1)) : r !== null && dS(r, 0, r.length - 1), qr && o === "svg" && (qr = !1)) : e.$text$ !== i && (n.data = i);
}, S5 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || Ih(null, null), s = d5(t) ? t : Nt(null, null, t);
  iS = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, pu = n["s-sc"], Mc(r, s);
}, fS = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, jp = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return fS(e, e.$ancestorComponent$), O5(() => x5(e, t));
}, x5 = (e, t) => {
  const n = ws("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), E5(s, () => k5(e, r, t));
}, k5 = async (e, t, n) => {
  const r = e.$hostElement$, s = ws("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && m5(e);
  const i = ws("render", e.$cmpMeta$.$tagName$);
  v5(e, t), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], u = () => A5(e);
    a.length === 0 ? u() : (Promise.all(a).then(u), e.$flags$ |= 4, a.length = 0);
  }
}, v5 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, S5(e, t);
  } catch (r) {
    Jc(r, e.$hostElement$);
  }
  return null;
}, A5 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = ws("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, pS(n), r(), e.$onReadyResolve$(n), s || hS()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && zp(() => jp(e, !1)), e.$flags$ &= -517;
}, hS = (e) => {
  pS(Yo.documentElement), zp(() => p5(yd, "appload", { detail: { namespace: o5 } }));
}, E5 = (e, t) => e && e.then ? e.then(t) : t(), pS = (e) => e.classList.add("hydrated"), $5 = (e, t) => gc(e).$instanceValues$.get(t), I5 = (e, t, n, r) => {
  const s = gc(e), o = s.$instanceValues$.get(t), i = s.$flags$, a = s.$lazyInstance$;
  n = f5(n, r.$members$[t][0]);
  const u = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !u;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), a && (i & 18) === 2 && jp(s, !1));
}, gS = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return $5(this, o);
        },
        set(a) {
          I5(this, o, a, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, u) {
        Sr.jmp(() => {
          const d = o.get(i);
          if (this.hasOwnProperty(d))
            u = this[d], delete this[d];
          else if (s.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == u)
            return;
          this[d] = u === null && typeof this[d] == "boolean" ? !1 : u;
        });
      }, e.observedAttributes = r.filter(
        ([i, a]) => a[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, a]) => {
        const u = a[1] || i;
        return o.set(u, i), u;
      });
    }
  }
  return e;
}, C5 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = _5(n), s.then) {
        const u = s5();
        s = await s, u();
      }
      s.isProxied || (gS(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = ws("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (u) {
        Jc(u);
      }
      t.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const u = cS(n);
      if (!Hu.has(u)) {
        const d = ws("registerStyles", n.$tagName$);
        g5(u, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => jp(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, L5 = (e) => {
  if (!(Sr.$flags$ & 1)) {
    const t = gc(e), n = t.$cmpMeta$, r = ws("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            fS(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), C5(e, t, n);
    }
    r();
  }
}, T5 = (e) => {
  Sr.$flags$ & 1 || gc(e);
}, N5 = (e, t = {}) => {
  var n;
  const r = ws(), s = [], o = t.exclude || [], i = yd.customElements, a = Yo.head, u = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ Yo.createElement("style"), f = [];
  let l, g = !0;
  Object.assign(Sr, t), Sr.$resourcesUrl$ = new URL(t.resourcesUrl || "./", Yo.baseURI).href, e.map((b) => {
    b[1].map((k) => {
      const S = {
        $flags$: k[0],
        $tagName$: k[1],
        $members$: k[2],
        $listeners$: k[3]
      };
      S.$members$ = k[2];
      const T = S.$tagName$, O = class extends HTMLElement {
        // StencilLazyHost
        constructor(F) {
          super(F), F = this, M5(F, S), S.$flags$ & 1 && F.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          l && (clearTimeout(l), l = null), g ? f.push(this) : Sr.jmp(() => L5(this));
        }
        disconnectedCallback() {
          Sr.jmp(() => T5(this));
        }
        componentOnReady() {
          return gc(this).$onReadyPromise$;
        }
      };
      S.$lazyBundleId$ = b[0], !o.includes(T) && !i.get(T) && (s.push(T), i.define(T, gS(
        O,
        S,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + i5, d.setAttribute("data-styles", "");
    const b = (n = Sr.$nonce$) !== null && n !== void 0 ? n : aS(Yo);
    b != null && d.setAttribute("nonce", b), a.insertBefore(d, u ? u.nextSibling : a.firstChild);
  }
  g = !1, f.length ? f.map((b) => b.connectedCallback()) : Sr.jmp(() => l = setTimeout(hS, 30)), r();
}, Rp = /* @__PURE__ */ new WeakMap(), gc = (e) => Rp.get(e), B5 = (e, t) => Rp.set(t.$lazyInstance$ = e, t), M5 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], Rp.set(e, n);
}, Hy = (e, t) => t in e, Jc = (e, t) => (0, console.error)(e, t), nf = /* @__PURE__ */ new Map(), _5 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = nf.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (nf.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => l_).then(i, Jc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (nf.set(s, i), i[r]), Jc);
}, Hu = /* @__PURE__ */ new Map(), yd = typeof window < "u" ? window : {}, Yo = yd.document || { head: {} }, Sr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, yS = (e) => Promise.resolve(e), P5 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Oy = [], mS = [], H5 = (e, t) => (n) => {
  e.push(n), $h || ($h = !0, Sr.$flags$ & 4 ? zp(Ch) : Sr.raf(Ch));
}, Uy = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      Jc(n);
    }
  e.length = 0;
}, Ch = () => {
  Uy(Oy), Uy(mS), ($h = Oy.length > 0) && Sr.raf(Ch);
}, zp = (e) => yS().then(e), O5 = /* @__PURE__ */ H5(mS), U5 = () => yS(), D5 = (e, t) => typeof window > "u" ? Promise.resolve() : U5().then(() => N5([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var F5 = Object.defineProperty, j5 = Object.defineProperties, R5 = Object.getOwnPropertyDescriptors, Ou = Object.getOwnPropertySymbols, wS = Object.prototype.hasOwnProperty, bS = Object.prototype.propertyIsEnumerable, Dy = (e, t, n) => t in e ? F5(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Nr = (e, t) => {
  for (var n in t || (t = {})) wS.call(t, n) && Dy(e, n, t[n]);
  if (Ou) for (var n of Ou(t)) bS.call(t, n) && Dy(e, n, t[n]);
  return e;
}, eo = (e, t) => j5(e, R5(t)), Vp = (e, t) => {
  var n = {};
  for (var r in e) wS.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Ou) for (var r of Ou(e)) t.indexOf(r) < 0 && bS.call(e, r) && (n[r] = e[r]);
  return n;
};
function Xp() {
  return ld(ms()) || window.StacksProvider || window.BlockstackProvider;
}
function md(e) {
  return e ? typeof e == "string" ? ea.fromName(e) : "version" in e ? e : "url" in e ? new th({ url: e.url }) : e.transactionVersion === na.Mainnet ? new th({ url: e.client.baseUrl }) : new nh({ url: e.client.baseUrl }) : new nh();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var z5 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(z5 || {}), V5 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(V5 || {}), Gp = (e) => {
  let t = e;
  if (!t) {
    let n = new Uw(["store_write"], document.location.href);
    t = new eh({ appConfig: n });
  }
  return t;
};
function qp(e) {
  try {
    return Gp(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Yp = (e) => {
  let t = Gp(e).loadUserData().appPrivateKey, n = dr.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function X5(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [ta.Mainnet]: "mainnet", [ta.Testnet]: "testnet" }, a = md(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function G5(e) {
  let t = md(e.network), n = Gp(e.userSession), r = eo(Nr({}, e), { network: t, userSession: n });
  return Nr({ stxAddress: X5(r) }, r);
}
async function SS(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(Y1) : n = n.map((r) => ft(oS(r)))), new dr.TokenSigner("ES256k", t).signAsync(eo(Nr({}, e), { postConditions: n }));
}
function xS(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(Y1) : t = t.map((n) => ft(oS(n)))), dr.createUnsecuredToken(eo(Nr({}, e), { postConditions: t }));
}
var q5 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: a } = i, u = tn(a.replace(/^0x/, "")), d = D$(u);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, eo(Nr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, eo(Nr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, Y5 = async (e) => {
  let t = e, { functionArgs: n, appDetails: r, userSession: s } = t, o = Vp(t, ["functionArgs", "appDetails", "userSession"]), i = n.map((u) => typeof u == "string" ? u : typeof u.type == "string" ? yh(u) : ft(wi(u)));
  if (qp(s)) {
    let { privateKey: u, publicKey: d } = Yp(s), f = eo(Nr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (f.appDetails = r), SS(f, u);
  }
  let a = eo(Nr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (a.appDetails = r), xS(a);
}, K5 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Vp(t, ["amount", "appDetails", "userSession"]);
  if (qp(s)) {
    let { privateKey: a, publicKey: u } = Yp(s), d = eo(Nr({}, o), { amount: n.toString(10), publicKey: u, txType: "token_transfer" });
    return r && (d.appDetails = r), SS(d, a);
  }
  let i = eo(Nr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), xS(i);
};
async function kS(e, t, n) {
  let r = await t(eo(Nr(Nr({}, G5(e)), e), { network: md(e.network) }));
  return q5({ token: r, options: e }, n);
}
function W5(e, t = Xp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return kS(e, Y5, t);
}
function J5(e, t = Xp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return kS(e, K5, t);
}
function vS(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? eo(Nr({}, e), { message: yh(t), domain: yh(n) }) : eo(Nr({}, e), { message: ft(wi(t)), domain: ft(wi(n)) });
}
async function Z5(e, t) {
  return new dr.TokenSigner("ES256k", t).signAsync(vS(e));
}
async function Q5(e) {
  let t = e, { userSession: n } = t, r = Vp(t, ["userSession"]);
  if (qp(n)) {
    let { privateKey: s, publicKey: o } = Yp(n), i = eo(Nr({}, r), { publicKey: o });
    return Z5(i, s);
  }
  return dr.createUnsecuredToken(vS(e));
}
var e6 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(e6 || {}), AS = "asigna-stx", Fy = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === AS && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(n6(e, t), "*");
}), t6 = { authenticationRequest: async (e) => Fy(e, "authenticationRequest"), transactionRequest: async (e) => Fy(e, "transactionRequest") }, n6 = (e, t) => ({ source: AS, [t]: e }), r6 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = t6);
};
r6();
var o6 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function ES(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = ms(), i = Xp();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    D5();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : o6, u = JE(a), d = document.createElement("connect-modal");
    d.defaultProviders = a, d.installedProviders = u, d.persistSelection = t;
    let f = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let l = () => {
      d.remove(), document.body.style.overflow = f;
    };
    d.callback = (b) => {
      l(), e(n, b);
    }, d.cancelCallback = () => {
      var b;
      l(), (b = n.onCancel) == null || b.call(n);
    }, document.body.appendChild(d);
    let g = (b) => {
      b.key === "Escape" && (document.removeEventListener("keydown", g), d.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var jl = ES(J5), jy = ES(W5);
function bi(e, t, n) {
  return Kp(kr(e, t), n);
}
function kr(e, t) {
  let n = e;
  if (typeof n == "number") {
    if (!Number.isInteger(n))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (n > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(n);
  }
  if (typeof n == "string")
    if (n.toLowerCase().startsWith("0x")) {
      let r = n.slice(2);
      r = r.padStart(r.length + r.length % 2, "0"), n = bn(r);
    } else
      try {
        return BigInt(n);
      } catch (r) {
        if (r instanceof SyntaxError)
          throw new RangeError(`Invalid value. String integer '${n}' is not finite.`);
      }
  if (typeof n == "bigint")
    return n;
  if (n instanceof Uint8Array)
    if (t) {
      const r = a6(BigInt(`0x${Vt(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Vt(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Ry(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function ll(e, t = 8) {
  return (typeof e == "bigint" ? e : kr(e, !1)).toString(16).padStart(t * 2, "0");
}
function wd(e) {
  return parseInt(e, 16);
}
function Kp(e, t = 16) {
  const n = ll(e, t);
  return bn(n);
}
function s6(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function i6(e, t) {
  return e & BigInt(1) << t;
}
function a6(e, t) {
  return i6(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const c6 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Vt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += c6[n];
  return t;
}
function bn(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e;
  const t = e.length % 2 ? `0${e}` : e, n = new Uint8Array(t.length / 2);
  for (let r = 0; r < n.length; r++) {
    const s = r * 2, o = t.slice(s, s + 2), i = Number.parseInt(o, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    n[r] = i;
  }
  return n;
}
function yc(e) {
  return new TextEncoder().encode(e);
}
function Wp(e) {
  return new TextDecoder().decode(e);
}
function $S(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function l6(e) {
  return String.fromCharCode.apply(null, e);
}
function u6(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function zy(e) {
  if (e.some(u6))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function ul(...e) {
  if (!e.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (e.length === 1)
    return e[0];
  const t = e.reduce((r, s) => r + s.length, 0), n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function zn(e) {
  return ul(...e.map((t) => typeof t == "number" ? zy([t]) : t instanceof Array ? zy(t) : t));
}
var Vy;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Vy || (Vy = {}));
var Xy;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Xy || (Xy = {}));
var Gy;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Gy || (Gy = {}));
const IS = 33, rf = 32;
function d6(e) {
  if (e.length < rf * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + rf * 2), r = e.slice(2 + rf * 2);
  return {
    recoveryId: wd(t),
    r: n,
    s: r
  };
}
function f6(e) {
  return e.slice(-2) + e.slice(0, -2);
}
function h6(e) {
  const t = typeof e == "string" ? bn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function p6(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function g6(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function y6(e, t) {
  return e[t];
}
function m6(e, t, n = 0) {
  return e[n] = t, e;
}
function w6(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function oa(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var Lh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Lh || (Lh = {}));
const b6 = Lh.Mainnet, S6 = 128, x6 = 128, CS = 16, Gi = 32, Th = 80, bd = 65, k6 = 32, v6 = 64, Uu = 34;
var at;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(at || (at = {}));
var Rt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Rt || (Rt = {}));
var Nh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Nh || (Nh = {}));
var Or;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Or || (Or = {}));
const gu = ["onChainOnly", "offChainOnly", "any"], qy = {
  [gu[0]]: Or.OnChainOnly,
  [gu[1]]: Or.OffChainOnly,
  [gu[2]]: Or.Any,
  [Or.OnChainOnly]: Or.OnChainOnly,
  [Or.OffChainOnly]: Or.OffChainOnly,
  [Or.Any]: Or.Any
};
function A6(e) {
  if (e in qy)
    return qy[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${gu.join(", ")}`);
}
var Ko;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Ko || (Ko = {}));
Ko.Mainnet;
var Si;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(Si || (Si = {}));
var Ar;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ar || (Ar = {}));
var Un;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Un || (Un = {}));
var Zt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Zt || (Zt = {}));
var ci;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ci || (ci = {}));
var En;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(En || (En = {}));
var sc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(sc || (sc = {}));
var Bh;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Bh || (Bh = {}));
var sa;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(sa || (sa = {}));
var Yy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Yy || (Yy = {}));
var Ky;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Ky || (Ky = {}));
function Mh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function E6(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function LS(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function $6(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Mh(e.outputLen), Mh(e.blockLen);
}
function I6(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function C6(e, t) {
  LS(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ji = {
  number: Mh,
  bool: E6,
  bytes: LS,
  hash: $6,
  exists: I6,
  output: C6
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const of = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Ro = (e, t) => e << 32 - t | e >>> t, L6 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!L6)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function T6(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Jp(e) {
  if (typeof e == "string" && (e = T6(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let TS = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function pa(e) {
  const t = (r) => e().update(Jp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function N6(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
class Zp extends TS {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = of(this.buffer);
  }
  update(t) {
    ji.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Jp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = of(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ji.exists(this), ji.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    N6(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = of(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
}
const B6 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), NS = Uint8Array.from({ length: 16 }, (e, t) => t), M6 = NS.map((e) => (9 * e + 5) % 16);
let Qp = [NS], e0 = [M6];
for (let e = 0; e < 4; e++)
  for (let t of [Qp, e0])
    t.push(t[e].map((n) => B6[n]));
const BS = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), _6 = Qp.map((e, t) => e.map((n) => BS[t][n])), P6 = e0.map((e, t) => e.map((n) => BS[t][n])), H6 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), O6 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Rl = (e, t) => e << t | e >>> 32 - t;
function Wy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const zl = new Uint32Array(16);
class U6 extends Zp {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let b = 0; b < 16; b++, n += 4)
      zl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, S = H6[b], T = O6[b], O = Qp[b], F = e0[b], E = _6[b], B = P6[b];
      for (let M = 0; M < 16; M++) {
        const H = Rl(r + Wy(b, o, a, d) + zl[O[M]] + S, E[M]) + l | 0;
        r = l, l = d, d = Rl(a, 10) | 0, a = o, o = H;
      }
      for (let M = 0; M < 16; M++) {
        const H = Rl(s + Wy(k, i, u, f) + zl[F[M]] + T, B[M]) + g | 0;
        s = g, g = f, f = Rl(u, 10) | 0, u = i, i = H;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    zl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const D6 = pa(() => new U6()), F6 = (e, t, n) => e & t ^ ~e & n, j6 = (e, t, n) => e & t ^ e & n ^ t & n, R6 = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), Js = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Zs = new Uint32Array(64);
let MS = class extends Zp {
  constructor() {
    super(64, 32, 8, !1), this.A = Js[0] | 0, this.B = Js[1] | 0, this.C = Js[2] | 0, this.D = Js[3] | 0, this.E = Js[4] | 0, this.F = Js[5] | 0, this.G = Js[6] | 0, this.H = Js[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Zs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Zs[l - 15], b = Zs[l - 2], k = Ro(g, 7) ^ Ro(g, 18) ^ g >>> 3, S = Ro(b, 17) ^ Ro(b, 19) ^ b >>> 10;
      Zs[l] = S + Zs[l - 7] + k + Zs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Ro(a, 6) ^ Ro(a, 11) ^ Ro(a, 25), b = f + g + F6(a, u, d) + R6[l] + Zs[l] | 0, S = (Ro(r, 2) ^ Ro(r, 13) ^ Ro(r, 22)) + j6(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Zs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class z6 extends MS {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const Sd = pa(() => new MS());
pa(() => new z6());
const Vl = BigInt(2 ** 32 - 1), _h = BigInt(32);
function _S(e, t = !1) {
  return t ? { h: Number(e & Vl), l: Number(e >> _h & Vl) } : { h: Number(e >> _h & Vl) | 0, l: Number(e & Vl) | 0 };
}
function V6(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = _S(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const X6 = (e, t) => BigInt(e >>> 0) << _h | BigInt(t >>> 0), G6 = (e, t, n) => e >>> n, q6 = (e, t, n) => e << 32 - n | t >>> n, Y6 = (e, t, n) => e >>> n | t << 32 - n, K6 = (e, t, n) => e << 32 - n | t >>> n, W6 = (e, t, n) => e << 64 - n | t >>> n - 32, J6 = (e, t, n) => e >>> n - 32 | t << 64 - n, Z6 = (e, t) => t, Q6 = (e, t) => e, eI = (e, t, n) => e << n | t >>> 32 - n, tI = (e, t, n) => t << n | e >>> 32 - n, nI = (e, t, n) => t << n - 32 | e >>> 64 - n, rI = (e, t, n) => e << n - 32 | t >>> 64 - n;
function oI(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const sI = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), iI = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, aI = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), cI = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, lI = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), uI = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ot = {
  fromBig: _S,
  split: V6,
  toBig: X6,
  shrSH: G6,
  shrSL: q6,
  rotrSH: Y6,
  rotrSL: K6,
  rotrBH: W6,
  rotrBL: J6,
  rotr32H: Z6,
  rotr32L: Q6,
  rotlSH: eI,
  rotlSL: tI,
  rotlBH: nI,
  rotlBL: rI,
  add: oI,
  add3L: sI,
  add3H: iI,
  add4L: aI,
  add4H: cI,
  add5H: uI,
  add5L: lI
}, [dI, fI] = Ot.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), Qs = new Uint32Array(80), ei = new Uint32Array(80);
class xd extends Zp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: S, Hl: T } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, S, T) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = T | 0;
  }
  process(t, n) {
    for (let E = 0; E < 16; E++, n += 4)
      Qs[E] = t.getUint32(n), ei[E] = t.getUint32(n += 4);
    for (let E = 16; E < 80; E++) {
      const B = Qs[E - 15] | 0, M = ei[E - 15] | 0, H = Ot.rotrSH(B, M, 1) ^ Ot.rotrSH(B, M, 8) ^ Ot.shrSH(B, M, 7), re = Ot.rotrSL(B, M, 1) ^ Ot.rotrSL(B, M, 8) ^ Ot.shrSL(B, M, 7), X = Qs[E - 2] | 0, z = ei[E - 2] | 0, w = Ot.rotrSH(X, z, 19) ^ Ot.rotrBH(X, z, 61) ^ Ot.shrSH(X, z, 6), $ = Ot.rotrSL(X, z, 19) ^ Ot.rotrBL(X, z, 61) ^ Ot.shrSL(X, z, 6), W = Ot.add4L(re, $, ei[E - 7], ei[E - 16]), R = Ot.add4H(W, H, w, Qs[E - 7], Qs[E - 16]);
      Qs[E] = R | 0, ei[E] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: S, Gl: T, Hh: O, Hl: F } = this;
    for (let E = 0; E < 80; E++) {
      const B = Ot.rotrSH(l, g, 14) ^ Ot.rotrSH(l, g, 18) ^ Ot.rotrBH(l, g, 41), M = Ot.rotrSL(l, g, 14) ^ Ot.rotrSL(l, g, 18) ^ Ot.rotrBL(l, g, 41), H = l & b ^ ~l & S, re = g & k ^ ~g & T, X = Ot.add5L(F, M, re, fI[E], ei[E]), z = Ot.add5H(X, O, B, H, dI[E], Qs[E]), w = X | 0, $ = Ot.rotrSH(r, s, 28) ^ Ot.rotrBH(r, s, 34) ^ Ot.rotrBH(r, s, 39), W = Ot.rotrSL(r, s, 28) ^ Ot.rotrBL(r, s, 34) ^ Ot.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      O = S | 0, F = T | 0, S = b | 0, T = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Ot.add(d | 0, f | 0, z | 0, w | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Ot.add3L(w, W, ne);
      r = Ot.add3H(J, z, $, R), s = J | 0;
    }
    ({ h: r, l: s } = Ot.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ot.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ot.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ot.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ot.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Ot.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: S, l: T } = Ot.add(this.Gh | 0, this.Gl | 0, S | 0, T | 0), { h: O, l: F } = Ot.add(this.Hh | 0, this.Hl | 0, O | 0, F | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, S, T, O, F);
  }
  roundClean() {
    Qs.fill(0), ei.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class hI extends xd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class pI extends xd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class gI extends xd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
pa(() => new xd());
pa(() => new hI());
const yI = pa(() => new pI());
pa(() => new gI());
function t0(e) {
  if (bn(e).byteLength != bd)
    throw Error("Invalid signature");
  return {
    type: at.MessageSignature,
    data: e
  };
}
function mI(e, t) {
  switch (e) {
    case Zt.SerializeP2PKH:
      switch (t) {
        case Ko.Mainnet:
          return ci.MainnetSingleSig;
        case Ko.Testnet:
          return ci.TestnetSingleSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    case Zt.SerializeP2SH:
    case Zt.SerializeP2SHNonSequential:
    case Zt.SerializeP2WPKH:
    case Zt.SerializeP2WSH:
    case Zt.SerializeP2WSHNonSequential:
      switch (t) {
        case Ko.Mainnet:
          return ci.MainnetMultiSig;
        case Ko.Testnet:
          return ci.TestnetMultiSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${JSON.stringify(e)}`);
  }
}
function ja(e, t) {
  return { type: at.Address, version: e, hash160: t };
}
function li(e) {
  return da.c32address(e.version, e.hash160);
}
function xi(e, t, n) {
  const r = t || 1, s = n || S6;
  if (QS(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: at.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function dl(e) {
  const t = da.c32addressDecode(e);
  return {
    type: at.Address,
    version: t[0],
    hash160: t[1]
  };
}
function wI(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return bI(t, n);
  } else
    return PS(e);
}
function bI(e, t) {
  const n = dl(e), r = xi(t);
  return {
    type: at.Principal,
    prefix: sa.Contract,
    address: n,
    contractName: r
  };
}
function PS(e) {
  const t = dl(e);
  return {
    type: at.Principal,
    prefix: sa.Standard,
    address: t
  };
}
var Ce;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Ce || (Ce = {}));
function SI(e) {
  if (e.type === Ce.PrincipalStandard)
    return li(e.address);
  if (e.type === Ce.PrincipalContract)
    return `${li(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function HS(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return kI(t, n);
  } else
    return n0(e);
}
function n0(e) {
  const t = dl(e);
  return { type: Ce.PrincipalStandard, address: t };
}
function xI(e) {
  return { type: Ce.PrincipalStandard, address: e };
}
function kI(e, t) {
  const n = dl(e), r = xi(t);
  return OS(n, r);
}
function OS(e, t) {
  if (yc(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: Ce.PrincipalContract, address: e, contractName: t };
}
function sf(e, t = !1) {
  switch (e.type) {
    case Ce.BoolTrue:
      return !0;
    case Ce.BoolFalse:
      return !1;
    case Ce.Int:
    case Ce.UInt:
      return t ? e.value.toString() : e.value;
    case Ce.Buffer:
      return `0x${Vt(e.buffer)}`;
    case Ce.OptionalNone:
      return null;
    case Ce.OptionalSome:
      return Er(e.value);
    case Ce.ResponseErr:
      return Er(e.value);
    case Ce.ResponseOk:
      return Er(e.value);
    case Ce.PrincipalStandard:
    case Ce.PrincipalContract:
      return SI(e);
    case Ce.List:
      return e.list.map((r) => Er(r));
    case Ce.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = Er(e.data[r]);
      }), n;
    case Ce.StringASCII:
      return e.data;
    case Ce.StringUTF8:
      return e.data;
  }
}
function Er(e) {
  switch (e.type) {
    case Ce.ResponseErr:
      return { type: ii(e), value: sf(e, !0), success: !1 };
    case Ce.ResponseOk:
      return { type: ii(e), value: sf(e, !0), success: !0 };
    default:
      return { type: ii(e), value: sf(e, !0) };
  }
}
function ii(e) {
  switch (e.type) {
    case Ce.BoolTrue:
    case Ce.BoolFalse:
      return "bool";
    case Ce.Int:
      return "int";
    case Ce.UInt:
      return "uint";
    case Ce.Buffer:
      return `(buff ${e.buffer.length})`;
    case Ce.OptionalNone:
      return "(optional none)";
    case Ce.OptionalSome:
      return `(optional ${ii(e.value)})`;
    case Ce.ResponseErr:
      return `(response UnknownType ${ii(e.value)})`;
    case Ce.ResponseOk:
      return `(response ${ii(e.value)} UnknownType)`;
    case Ce.PrincipalStandard:
    case Ce.PrincipalContract:
      return "principal";
    case Ce.List:
      return `(list ${e.list.length} ${e.list.length ? ii(e.list[0]) : "UnknownType"})`;
    case Ce.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${ii(e.data[t])})`).join(" ")})`;
    case Ce.StringASCII:
      return `(string-ascii ${$S(e.data).length})`;
    case Ce.StringUTF8:
      return `(string-utf8 ${yc(e.data).length})`;
  }
}
const US = () => ({ type: Ce.BoolTrue }), DS = () => ({ type: Ce.BoolFalse }), vI = (e) => e ? US() : DS(), Jy = BigInt("0xffffffffffffffffffffffffffffffff"), AI = BigInt(0), Zy = BigInt("0x7fffffffffffffffffffffffffffffff"), Qy = BigInt("-170141183460469231731687303715884105728"), EI = (e) => {
  const t = kr(e, !0);
  if (t > Zy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Zy}`);
  if (t < Qy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Qy}`);
  return { type: Ce.Int, value: t };
}, Fn = (e) => {
  const t = kr(e, !1);
  if (t < AI)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Jy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Jy}`);
  return { type: Ce.UInt, value: t };
}, kd = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Ce.Buffer, buffer: e };
};
function FS() {
  return { type: Ce.OptionalNone };
}
function jS(e) {
  return { type: Ce.OptionalSome, value: e };
}
function $I(e) {
  return { type: Ce.ResponseErr, value: e };
}
function II(e) {
  return { type: Ce.ResponseOk, value: e };
}
function r0(e) {
  return { type: Ce.List, list: e };
}
function fr(e) {
  for (const t in e)
    if (!gC(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Ce.Tuple, data: e };
}
const Gt = (e) => ({ type: Ce.StringASCII, data: e }), CI = (e) => ({ type: Ce.StringUTF8, data: e });
class RS extends TS {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ji.hash(t);
    const r = Jp(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(t) {
    return ji.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    ji.exists(this), ji.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const zS = (e, t, n) => new RS(e, t).update(n).digest();
zS.create = (e, t) => new RS(e, t);
Dn.hmacSha256Sync = (e, ...t) => {
  const n = zS.create(Sd, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function LI(e, t = Ko.Mainnet) {
  e = typeof e == "string" ? e : Vt(e);
  const n = mI(Zt.SerializeP2PKH, t), r = ja(n, e2(bn(e)));
  return li(r);
}
function ic(e) {
  return {
    type: at.PublicKey,
    data: bn(e)
  };
}
function VS(e, t, n = En.Compressed) {
  const r = d6(t.data), s = new Zr(Ry(r.r), Ry(r.s)), o = zt.fromSignature(e, s, r.recoveryId), i = n === En.Compressed;
  return o.toHex(i);
}
function TI(e, t, n = En.Compressed) {
  return VS(e, { ...t, data: f6(t.data) }, n);
}
function NI(e) {
  return { type: at.PublicKey, data: e };
}
function mc(e) {
  return !Vt(e.data).startsWith("04");
}
function Du(e) {
  return e.data.slice();
}
function BI(e) {
  const t = PI(e), n = sl(t.data.slice(0, 32), t.compressed);
  return ic(Vt(n));
}
function MI(e) {
  const t = typeof e == "string" ? e : Vt(e), n = zt.fromHex(t).toHex(!0);
  return ic(n);
}
function _I(e) {
  const t = typeof e == "string" ? e : Vt(e), n = zt.fromHex(t).toHex(!1);
  return ic(n);
}
function Ph(e) {
  const t = e.readUInt8(), n = t === 4 ? v6 : k6;
  return NI(zn([t, e.readBytes(n)]));
}
function PI(e) {
  const t = h6(e), n = t.length == IS;
  return { data: t, compressed: n };
}
function HI(e, t) {
  const [n, r] = ed(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = ll(r, 1) + Zr.fromHex(n).toCompactHex();
  return t0(o);
}
function OI(e) {
  return BI(e.data);
}
function UI(e, t, n) {
  return typeof e == "string" && (e = HS(e)), typeof n == "string" && (n = nm(n)), {
    type: at.Payload,
    payloadType: Rt.TokenTransfer,
    recipient: e,
    amount: kr(t, !1),
    memo: n ?? nm("")
  };
}
function DI(e, t, n, r) {
  return typeof e == "string" && (e = dl(e)), typeof t == "string" && (t = xi(t)), typeof n == "string" && (n = xi(n)), {
    type: at.Payload,
    payloadType: Rt.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function em(e, t, n) {
  return typeof e == "string" && (e = xi(e)), typeof t == "string" && (t = YI(t)), typeof n == "number" ? {
    type: at.Payload,
    payloadType: Rt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: at.Payload,
    payloadType: Rt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function FI() {
  return { type: at.Payload, payloadType: Rt.PoisonMicroblock };
}
function tm(e, t) {
  if (e.byteLength != Gi)
    throw Error(`Coinbase buffer size must be ${Gi} bytes`);
  return t != null ? {
    type: at.Payload,
    payloadType: Rt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: at.Payload,
    payloadType: Rt.Coinbase,
    coinbaseBytes: e
  };
}
function jI(e, t, n) {
  if (e.byteLength != Gi)
    throw Error(`Coinbase buffer size must be ${Gi} bytes`);
  if (n.byteLength != Th)
    throw Error(`VRF proof buffer size must be ${Th} bytes`);
  return {
    type: at.Payload,
    payloadType: Rt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Ce.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var Hh;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(Hh || (Hh = {}));
function RI(e, t, n, r, s, o, i) {
  return {
    type: at.Payload,
    payloadType: Rt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function XS(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case Rt.TokenTransfer:
      t.push(Ln(e.recipient)), t.push(bi(e.amount, !1, 8)), t.push(ds(e.memo));
      break;
    case Rt.ContractCall:
      t.push(ds(e.contractAddress)), t.push(ds(e.contractName)), t.push(ds(e.functionName));
      const n = new Uint8Array(4);
      oa(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Ln(r));
      });
      break;
    case Rt.SmartContract:
      t.push(ds(e.contractName)), t.push(ds(e.codeBody));
      break;
    case Rt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(ds(e.contractName)), t.push(ds(e.codeBody));
      break;
    case Rt.PoisonMicroblock:
      break;
    case Rt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case Rt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Ln(e.recipient));
      break;
    case Rt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Ln(e.recipient ? jS(e.recipient) : FS())), t.push(e.vrfProof);
      break;
    case Rt.TenureChange:
      t.push(bn(e.tenureHash)), t.push(bn(e.previousTenureHash)), t.push(bn(e.burnViewHash)), t.push(bn(e.previousTenureEnd)), t.push(oa(new Uint8Array(4), e.previousTenureBlocks)), t.push(m6(new Uint8Array(1), e.cause)), t.push(bn(e.publicKeyHash));
      break;
  }
  return zn(t);
}
function zI(e) {
  switch (e.readUInt8Enum(Rt, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Rt.TokenTransfer:
      const n = uo(e), r = kr(e.readBytes(8), !1), s = qS(e);
      return UI(n, r, s);
    case Rt.ContractCall:
      const o = ac(e), i = lo(e), a = lo(e), u = [], d = e.readUInt32BE();
      for (let E = 0; E < d; E++) {
        const B = uo(e);
        u.push(B);
      }
      return DI(o, i, a, u);
    case Rt.SmartContract:
      const f = lo(e), l = lo(e, 4, 1e5);
      return em(f, l);
    case Rt.VersionedSmartContract: {
      const E = e.readUInt8Enum(Nh, (H) => {
        throw new Error(`Cannot recognize ClarityVersion: ${H}`);
      }), B = lo(e), M = lo(e, 4, 1e5);
      return em(B, M, E);
    }
    case Rt.PoisonMicroblock:
      return FI();
    case Rt.Coinbase: {
      const E = e.readBytes(Gi);
      return tm(E);
    }
    case Rt.CoinbaseToAltRecipient: {
      const E = e.readBytes(Gi), B = uo(e);
      return tm(E, B);
    }
    case Rt.NakamotoCoinbase: {
      const E = e.readBytes(Gi), B = uo(e), M = e.readBytes(Th);
      return jI(E, B, M);
    }
    case Rt.TenureChange:
      const g = Vt(e.readBytes(20)), b = Vt(e.readBytes(20)), k = Vt(e.readBytes(20)), S = Vt(e.readBytes(32)), T = e.readUInt32BE(), O = e.readUInt8Enum(Hh, (E) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${E}`);
      }), F = Vt(e.readBytes(20));
      return RI(g, b, k, S, T, O, F);
  }
}
class vd extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class Hi extends vd {
  constructor(t) {
    super(t);
  }
}
class Jr extends vd {
  constructor(t) {
    super(t);
  }
}
class Fu extends vd {
  constructor(t) {
    super(t);
  }
}
class Ri extends vd {
  constructor(t) {
    super(t);
  }
}
var Io;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Io || (Io = {}));
function Oh(e) {
  return t0(Vt(e.readBytes(bd)));
}
function Ra(e, t) {
  return {
    pubKeyEncoding: e,
    type: at.TransactionAuthField,
    contents: t
  };
}
function VI(e) {
  const t = e.readUInt8Enum(Io, (n) => {
    throw new Jr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case Io.PublicKeyCompressed:
      return Ra(En.Compressed, Ph(e));
    case Io.PublicKeyUncompressed:
      return Ra(En.Uncompressed, _I(Ph(e).data));
    case Io.SignatureCompressed:
      return Ra(En.Compressed, Oh(e));
    case Io.SignatureUncompressed:
      return Ra(En.Uncompressed, Oh(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function o0(e) {
  return bn(e.data);
}
function XI(e) {
  const t = [];
  switch (e.contents.type) {
    case at.PublicKey:
      t.push(e.pubKeyEncoding === En.Compressed ? Io.PublicKeyCompressed : Io.PublicKeyUncompressed), t.push(Du(MI(e.contents.data)));
      break;
    case at.MessageSignature:
      t.push(e.pubKeyEncoding === En.Compressed ? Io.SignatureCompressed : Io.SignatureUncompressed), t.push(o0(e.contents));
      break;
  }
  return zn(t);
}
function ds(e) {
  switch (e.type) {
    case at.Address:
      return fl(e);
    case at.Principal:
      return GS(e);
    case at.LengthPrefixedString:
      return cc(e);
    case at.MemoString:
      return KI(e);
    case at.AssetInfo:
      return YS(e);
    case at.PostCondition:
      return WS(e);
    case at.PublicKey:
      return Du(e);
    case at.LengthPrefixedList:
      return a0(e);
    case at.Payload:
      return XS(e);
    case at.TransactionAuthField:
      return XI(e);
    case at.MessageSignature:
      return o0(e);
  }
}
function GI() {
  return {
    type: at.Address,
    version: ci.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function s0(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Zt.SerializeP2PKH || t === Zt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Zt.SerializeP2WPKH || t === Zt.SerializeP2WSH || t === Zt.SerializeP2WSHNonSequential) && !r.every(mc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Zt.SerializeP2PKH:
      return ja(e, e2(r[0].data));
    case Zt.SerializeP2WPKH:
      return ja(e, fC(r[0].data));
    case Zt.SerializeP2SH:
    case Zt.SerializeP2SHNonSequential:
      return ja(e, hC(n, r.map(Du)));
    case Zt.SerializeP2WSH:
    case Zt.SerializeP2WSHNonSequential:
      return ja(e, pC(n, r.map(Du)));
  }
}
function fl(e) {
  const t = [];
  return t.push(bn(ll(e.version, 1))), t.push(bn(e.hash160)), zn(t);
}
function ac(e) {
  const t = wd(Vt(e.readBytes(1))), n = Vt(e.readBytes(20));
  return { type: at.Address, version: t, hash160: n };
}
function GS(e) {
  const t = [];
  return t.push(e.prefix), t.push(fl(e.address)), e.prefix === sa.Contract && t.push(cc(e.contractName)), zn(t);
}
function qI(e) {
  const t = e.readUInt8Enum(sa, (s) => {
    throw new Jr(`Unexpected Principal payload type: ${s}`);
  }), n = ac(e);
  if (t === sa.Standard)
    return { type: at.Principal, prefix: t, address: n };
  const r = lo(e);
  return {
    type: at.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function cc(e) {
  const t = [], n = yc(e.content), r = n.byteLength;
  return t.push(bn(ll(r, e.lengthPrefixBytes))), t.push(n), zn(t);
}
function lo(e, t, n) {
  t = t || 1;
  const r = wd(Vt(e.readBytes(t))), s = Wp(e.readBytes(r));
  return xi(s, t, n ?? 128);
}
function YI(e) {
  return xi(e, 4, 1e5);
}
function nm(e) {
  if (e && QS(e, Uu))
    throw new Error(`Memo exceeds maximum length of ${Uu} bytes`);
  return { type: at.MemoString, content: e };
}
function KI(e) {
  const t = [], n = yc(e.content), r = dC(Vt(n), Uu * 2);
  return t.push(bn(r)), zn(t);
}
function qS(e) {
  let t = Wp(e.readBytes(Uu));
  return t = t.replace(/\u0000*$/, ""), { type: at.MemoString, content: t };
}
function YS(e) {
  const t = [];
  return t.push(fl(e.address)), t.push(cc(e.contractName)), t.push(cc(e.assetName)), zn(t);
}
function Uh(e) {
  return {
    type: at.AssetInfo,
    address: ac(e),
    contractName: lo(e),
    assetName: lo(e)
  };
}
function i0(e, t) {
  return {
    type: at.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function a0(e) {
  const t = e.values, n = [];
  n.push(bn(ll(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(ds(r));
  return zn(n);
}
function KS(e, t, n) {
  const r = wd(Vt(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case at.Address:
        s.push(ac(e));
        break;
      case at.LengthPrefixedString:
        s.push(lo(e));
        break;
      case at.MemoString:
        s.push(qS(e));
        break;
      case at.AssetInfo:
        s.push(Uh(e));
        break;
      case at.PostCondition:
        s.push(WI(e));
        break;
      case at.PublicKey:
        s.push(Ph(e));
        break;
      case at.TransactionAuthField:
        s.push(VI(e));
        break;
    }
  return i0(s, n);
}
function WS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(GS(e.principal)), (e.conditionType === Ar.Fungible || e.conditionType === Ar.NonFungible) && t.push(YS(e.assetInfo)), e.conditionType === Ar.NonFungible && t.push(Ln(e.assetName)), t.push(e.conditionCode), e.conditionType === Ar.STX || e.conditionType === Ar.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Hi("The post-condition amount may not be larger than 8 bytes");
    t.push(bi(e.amount, !1, 8));
  }
  return zn(t);
}
function WI(e) {
  const t = e.readUInt8Enum(Ar, (i) => {
    throw new Jr(`Could not read ${i} as PostConditionType`);
  }), n = qI(e);
  let r, s, o;
  switch (t) {
    case Ar.STX:
      return r = e.readUInt8Enum(sc, (a) => {
        throw new Jr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Vt(e.readBytes(8))}`), {
        type: at.PostCondition,
        conditionType: Ar.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case Ar.Fungible:
      return s = Uh(e), r = e.readUInt8Enum(sc, (a) => {
        throw new Jr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Vt(e.readBytes(8))}`), {
        type: at.PostCondition,
        conditionType: Ar.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case Ar.NonFungible:
      s = Uh(e);
      const i = uo(e);
      return r = e.readUInt8Enum(Bh, (a) => {
        throw new Jr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: at.PostCondition,
        conditionType: Ar.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function es(e, t) {
  return zn([e, t]);
}
function JI(e) {
  return new Uint8Array([e.type]);
}
function ZI(e) {
  return e.type === Ce.OptionalNone ? new Uint8Array([e.type]) : es(e.type, Ln(e.value));
}
function QI(e) {
  const t = new Uint8Array(4);
  return oa(t, e.buffer.length, 0), es(e.type, ul(t, e.buffer));
}
function eC(e) {
  const t = Kp(s6(e.value, BigInt(x6)), CS);
  return es(e.type, t);
}
function tC(e) {
  const t = Kp(e.value, CS);
  return es(e.type, t);
}
function nC(e) {
  return es(e.type, fl(e.address));
}
function rC(e) {
  return es(e.type, ul(fl(e.address), cc(e.contractName)));
}
function oC(e) {
  return es(e.type, Ln(e.value));
}
function sC(e) {
  const t = [], n = new Uint8Array(4);
  oa(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = Ln(r);
    t.push(s);
  }
  return es(e.type, zn(t));
}
function iC(e) {
  const t = [], n = new Uint8Array(4);
  oa(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = xi(s);
    t.push(cc(o));
    const i = Ln(e.data[s]);
    t.push(i);
  }
  return es(e.type, zn(t));
}
function JS(e, t) {
  const n = [], r = t == "ascii" ? $S(e.data) : yc(e.data), s = new Uint8Array(4);
  return oa(s, r.length, 0), n.push(s), n.push(r), es(e.type, zn(n));
}
function aC(e) {
  return JS(e, "ascii");
}
function cC(e) {
  return JS(e, "utf8");
}
function Ln(e) {
  switch (e.type) {
    case Ce.BoolTrue:
    case Ce.BoolFalse:
      return JI(e);
    case Ce.OptionalNone:
    case Ce.OptionalSome:
      return ZI(e);
    case Ce.Buffer:
      return QI(e);
    case Ce.UInt:
      return tC(e);
    case Ce.Int:
      return eC(e);
    case Ce.PrincipalStandard:
      return nC(e);
    case Ce.PrincipalContract:
      return rC(e);
    case Ce.ResponseOk:
    case Ce.ResponseErr:
      return oC(e);
    case Ce.List:
      return sC(e);
    case Ce.Tuple:
      return iC(e);
    case Ce.StringASCII:
      return aC(e);
    case Ce.StringUTF8:
      return cC(e);
    default:
      throw new Hi("Unable to serialize. Invalid Clarity Value.");
  }
}
function lC(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const rm = /* @__PURE__ */ new Map();
function ZS(e, t) {
  const n = rm.get(e);
  if (n !== void 0)
    return n(t);
  const r = lC(e);
  return rm.set(e, r), ZS(e, t);
}
class Dc {
  constructor(t) {
    this.consumed = 0, this.source = t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return w6(this.readBytes(4), 0);
  }
  readUInt8() {
    return y6(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return p6(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = Vt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = Vt(n);
    return BigInt(`0x${r}`);
  }
  get readOffset() {
    return this.consumed;
  }
  set readOffset(t) {
    this.consumed = t;
  }
  get internalBytes() {
    return this.source;
  }
  readUInt8Enum(t, n) {
    const r = this.readUInt8();
    if (ZS(t, r))
      return r;
    throw n(r);
  }
}
function uo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Dc(bn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Dc(e) : t = e;
  switch (t.readUInt8Enum(Ce, (r) => {
    throw new Jr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Ce.Int:
      return EI(t.readBytes(16));
    case Ce.UInt:
      return Fn(t.readBytes(16));
    case Ce.Buffer:
      const r = t.readUInt32BE();
      return kd(t.readBytes(r));
    case Ce.BoolTrue:
      return US();
    case Ce.BoolFalse:
      return DS();
    case Ce.PrincipalStandard:
      const s = ac(t);
      return xI(s);
    case Ce.PrincipalContract:
      const o = ac(t), i = lo(t);
      return OS(o, i);
    case Ce.ResponseOk:
      return II(uo(t));
    case Ce.ResponseErr:
      return $I(uo(t));
    case Ce.OptionalNone:
      return FS();
    case Ce.OptionalSome:
      return jS(uo(t));
    case Ce.List:
      const a = t.readUInt32BE(), u = [];
      for (let S = 0; S < a; S++)
        u.push(uo(t));
      return r0(u);
    case Ce.Tuple:
      const d = t.readUInt32BE(), f = {};
      for (let S = 0; S < d; S++) {
        const T = lo(t).content;
        if (T === void 0)
          throw new Jr('"content" is undefined');
        f[T] = uo(t);
      }
      return fr(f);
    case Ce.StringASCII:
      const l = t.readUInt32BE(), g = l6(t.readBytes(l));
      return Gt(g);
    case Ce.StringUTF8:
      const b = t.readUInt32BE(), k = Wp(t.readBytes(b));
      return CI(k);
    default:
      throw new Jr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const uC = (e) => e.length % 2 == 0 ? e : `0${e}`, dC = (e, t) => e.padEnd(t, "0"), QS = (e, t) => e ? yc(e).length > t : !1;
function Dh(e) {
  return m1(e);
}
const Zc = (e) => D6(Sd(e)), c0 = (e) => Vt(yI(e)), e2 = (e) => Vt(Zc(e)), fC = (e) => {
  const t = Zc(e), n = ul(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Zc(n);
  return Vt(r);
}, hC = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = Zc(r);
  return Vt(s);
}, pC = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = Sd(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = zn(o), a = Zc(i);
  return Vt(a);
};
function gC(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function t2(e) {
  const t = Ln(e);
  return `0x${Vt(t)}`;
}
function yC(e) {
  return uo(e);
}
const pi = (e) => {
  try {
    return da.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function l0() {
  return {
    type: at.MessageSignature,
    data: Vt(new Uint8Array(bd))
  };
}
function n2(e, t, n, r) {
  const s = s0(0, e, 1, [ic(t)]).hash160, o = mc(ic(t)) ? En.Compressed : En.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: kr(n, !1),
    fee: kr(r, !1),
    keyEncoding: o,
    signature: l0()
  };
}
function Qc(e) {
  return "signature" in e;
}
function om(e) {
  return e === Zt.SerializeP2SH || e === Zt.SerializeP2WSH;
}
function mC(e) {
  return e === Zt.SerializeP2SHNonSequential || e === Zt.SerializeP2WSHNonSequential;
}
function sm(e) {
  const t = Dh(e);
  return t.nonce = 0, t.fee = 0, Qc(t) ? t.signature = l0() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function wC(e) {
  const t = [
    e.hashMode,
    bn(e.signer),
    bi(e.nonce, !1, 8),
    bi(e.fee, !1, 8),
    e.keyEncoding,
    o0(e.signature)
  ];
  return zn(t);
}
function bC(e) {
  const t = [
    e.hashMode,
    bn(e.signer),
    bi(e.nonce, !1, 8),
    bi(e.fee, !1, 8)
  ], n = i0(e.fields);
  t.push(a0(n));
  const r = new Uint8Array(2);
  return g6(r, e.signaturesRequired, 0), t.push(r), zn(t);
}
function SC(e, t) {
  const n = Vt(t.readBytes(20)), r = BigInt(`0x${Vt(t.readBytes(8))}`), s = BigInt(`0x${Vt(t.readBytes(8))}`), o = t.readUInt8Enum(En, (a) => {
    throw new Jr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Zt.SerializeP2WPKH && o != En.Compressed)
    throw new Jr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Oh(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function xC(e, t) {
  const n = Vt(t.readBytes(20)), r = BigInt("0x" + Vt(t.readBytes(8))), s = BigInt("0x" + Vt(t.readBytes(8))), o = KS(t, at.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case at.PublicKey:
        mc(d.contents) || (i = !0);
        break;
      case at.MessageSignature:
        if (d.pubKeyEncoding === En.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new Ri("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === Zt.SerializeP2WSH || e === Zt.SerializeP2WSHNonSequential))
    throw new Ri("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function af(e) {
  return Qc(e) ? wC(e) : bC(e);
}
function cf(e) {
  const t = e.readUInt8Enum(Zt, (n) => {
    throw new Jr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Zt.SerializeP2PKH || t === Zt.SerializeP2WPKH ? SC(t, e) : xC(t, e);
}
function r2(e, t, n, r) {
  const o = e + Vt(new Uint8Array([t])) + Vt(bi(n, !1, 8)) + Vt(bi(r, !1, 8));
  if (bn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return c0(bn(o));
}
function o2(e, t, n) {
  const r = 33 + bd, s = mc(t) ? En.Compressed : En.Uncompressed, o = e + uC(s.toString(16)) + n.data, i = bn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return c0(i);
}
function kC(e, t, n, r, s) {
  const o = r2(e, t, n, r), i = HI(s, o), a = OI(s), u = o2(o, a, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function s2(e, t, n, r, s, o) {
  const i = r2(e, t, n, r), a = ic(VS(i, o, s)), u = o2(i, a, o);
  return {
    pubKey: a,
    nextSigHash: u
  };
}
function vC() {
  const e = n2(Zt.SerializeP2PKH, "", 0, 0);
  return e.signer = GI().hash160, e.keyEncoding = En.Compressed, e.signature = l0(), e;
}
function im(e, t, n) {
  return Qc(e) ? AC(e, t, n) : EC(e, t, n);
}
function AC(e, t, n) {
  const { pubKey: r, nextSigHash: s } = s2(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = s0(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Ri(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function EC(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case at.PublicKey:
        mc(u.contents) || (o = !0), r.push(u.contents);
        break;
      case at.MessageSignature:
        u.pubKeyEncoding === En.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = s2(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents);
        if (om(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Ri("Too many signatures");
        break;
    }
  if (om(e.hashMode) && i !== e.signaturesRequired || mC(e.hashMode) && i < e.signaturesRequired)
    throw new Ri("Incorrect number of signatures");
  if (o && (e.hashMode === Zt.SerializeP2WSH || e.hashMode === Zt.SerializeP2WSHNonSequential))
    throw new Ri("Uncompressed keys are not allowed in this hash mode");
  const a = s0(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new Ri(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function i2(e) {
  return {
    authType: Un.Standard,
    spendingCondition: e
  };
}
function a2(e, t) {
  return {
    authType: Un.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || n2(Zt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function am(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Un.Standard:
        return i2(sm(e.spendingCondition));
      case Un.Sponsored:
        return a2(sm(e.spendingCondition), vC());
      default:
        throw new Fu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function $C(e, t) {
  switch (e.authType) {
    case Un.Standard:
      return im(e.spendingCondition, t, Un.Standard);
    case Un.Sponsored:
      return im(e.spendingCondition, t, Un.Standard);
    default:
      throw new Fu("Invalid origin auth type");
  }
}
function IC(e, t) {
  switch (e.authType) {
    case Un.Standard:
      const n = {
        ...e.spendingCondition,
        fee: kr(t, !1)
      };
      return { ...e, spendingCondition: n };
    case Un.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: kr(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function CC(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: kr(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function LC(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: kr(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function TC(e, t) {
  const n = {
    ...t,
    nonce: kr(t.nonce, !1),
    fee: kr(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function NC(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Un.Standard:
      t.push(af(e.spendingCondition));
      break;
    case Un.Sponsored:
      t.push(af(e.spendingCondition)), t.push(af(e.sponsorSpendingCondition));
      break;
  }
  return zn(t);
}
function BC(e) {
  const t = e.readUInt8Enum(Un, (r) => {
    throw new Jr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Un.Standard:
      return n = cf(e), i2(n);
    case Un.Sponsored:
      n = cf(e);
      const r = cf(e);
      return a2(n, r);
  }
}
function MC(e, t, n) {
  return typeof e == "string" && (e = wI(e)), {
    type: at.PostCondition,
    conditionType: Ar.STX,
    principal: e,
    conditionCode: t,
    amount: kr(n, !1)
  };
}
class _C {
  constructor(t, n, r, s, o, i, a) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: kr(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? b6, this.postConditionMode = o ?? Si.Deny, this.postConditions = s ?? i0([]), i)
      this.anchorMode = A6(i);
    else
      switch (r.payloadType) {
        case Rt.Coinbase:
        case Rt.CoinbaseToAltRecipient:
        case Rt.NakamotoCoinbase:
        case Rt.PoisonMicroblock:
        case Rt.TenureChange:
          this.anchorMode = Or.OnChainOnly;
          break;
        case Rt.ContractCall:
        case Rt.SmartContract:
        case Rt.VersionedSmartContract:
        case Rt.TokenTransfer:
          this.anchorMode = Or.Any;
          break;
      }
  }
  signBegin() {
    const t = Dh(this);
    return t.auth = am(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Dh(this);
    return t.auth = am(t.auth), t.txid();
  }
  verifyOrigin() {
    return $C(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, Un.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === Un.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, Un.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = this.auth.spendingCondition;
    if (n && !Qc(n)) {
      const r = mc(t);
      n.fields.push(Ra(r ? En.Compressed : En.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = kC(n, r, t.fee, t.nonce, s);
    return Qc(t) ? t.signature = o : t.fields.push(Ra(s.data.byteLength === IS ? En.Compressed : En.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return c0(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Fu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = TC(this.auth, t);
  }
  setFee(t) {
    this.auth = IC(this.auth, t);
  }
  setNonce(t) {
    this.auth = CC(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Fu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = LC(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new Hi('"version" is undefined');
    if (this.chainId === void 0)
      throw new Hi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Hi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new Hi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new Hi('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return oa(n, this.chainId, 0), t.push(n), t.push(NC(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(a0(this.postConditions)), t.push(XS(this.payload)), zn(t);
  }
}
function oi(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new Dc(bn(e.slice(2))) : t = new Dc(bn(e)) : e instanceof Uint8Array ? t = new Dc(e) : t = e;
  const n = t.readUInt8Enum(Ko, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = BC(t), o = t.readUInt8Enum(Or, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(Si, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = KS(t, at.PostCondition), u = zI(t);
  return new _C(n, s, u, a, i, o, r);
}
function PC(e, t, n) {
  return MC(PS(e), t, n);
}
const HC = vI, Fc = Fn, OC = kd, UC = new Uint8Array([83, 73, 80, 48, 49, 56]);
function cm(e) {
  return Sd(Ln(e));
}
function DC(e) {
  return !(e.type !== Ce.Tuple || !["name", "version", "chain-id"].every((t) => t in e.data) || !["name", "version"].every((t) => e.data[t].type === Ce.StringASCII) || e.data["chain-id"].type !== Ce.UInt);
}
function FC({ message: e, domain: t }) {
  const n = cm(e);
  if (!DC(t))
    throw new Error("domain parameter must be a valid domain of type TupleCV with keys 'name', 'version', 'chain-id' with respective types StringASCII, StringASCII, UInt");
  const r = cm(t);
  return ul(UC, r, n);
}
const c2 = (e) => {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}, jC = /* @__PURE__ */ new Set([4001, -31001]), RC = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], zC = ["result", "data", "payload", "response", "params"], lm = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Ad = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), ga = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, gs = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, VC = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), l2 = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => VC(o, r)) === s
  );
}, u2 = (e) => e ? l2(ga()).some(
  (t) => {
    var n;
    return t.id === e && (Ad(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, d2 = () => {
  if (typeof window > "u")
    return;
  const e = ga(), t = l2(e).filter(
    (n) => {
      var r;
      return Ad(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = gs(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of RC) {
    const r = gs(e, n) ?? (e === window ? void 0 : gs(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, XC = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = ga(), n = gs(t, e) ?? (t === window ? void 0 : gs(window, e)) ?? ld(e);
  if (n)
    return n;
  if (Ad(e) || u2(e))
    return d2();
}, ui = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, GC = ["blockstack-session", "blockstack"], qC = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of GC) {
      let t = null;
      try {
        t = window.localStorage.getItem(e);
      } catch {
        continue;
      }
      if (!t)
        continue;
      let n = !1;
      try {
        const r = JSON.parse(t);
        n = typeof (r == null ? void 0 : r.version) == "string" && r.version.length > 0;
      } catch {
        n = !1;
      }
      if (!n)
        try {
          window.localStorage.removeItem(e);
        } catch {
        }
    }
};
qC();
const Ed = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, Yr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, YC = (e) => {
  const t = Yr(e);
  if (!t)
    return null;
  const n = Ed(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, KC = (e) => {
  const t = Yr(e);
  if (!t)
    return null;
  const n = Ed(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, ju = (e, t = "mainnet") => {
  if (typeof e == "string") {
    const n = e.toLowerCase();
    if (n.includes("testnet") || n === "test")
      return "testnet";
    if (n.includes("mainnet") || n === "main")
      return "mainnet";
  }
  if (e && typeof e == "object") {
    const n = e;
    if (typeof n.network == "string")
      return ju(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return ju(r, t);
  }
  return t;
}, Lo = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, WC = (e) => typeof e == "string" ? Ed(e) : c2(Ln(e)), JC = (e) => typeof e == "string" ? Ed(e) : c2(WS(e)), ZC = (e) => e === Si.Allow ? "allow" : "deny", el = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return pi(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = el(s, t + 1);
      if (o)
        return o;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const n = e, r = [
    "address",
    "selectedAddress",
    "identityAddress",
    "stxAddress",
    "addresses",
    "accounts",
    "result",
    "profile",
    "authResponsePayload",
    "userData"
  ];
  for (const s of r) {
    if (!(s in n))
      continue;
    const o = el(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && pi(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && pi(n.testnet) ? n.testnet.trim() : null;
}, Fh = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, u0 = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && jC.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, ia = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = Yr(n == null ? void 0 : n.message) ?? Yr(t.message) ?? Yr(t.error) ?? Yr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, lc = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw ia(t);
    if (t.status === "error")
      throw ia(t.result ?? t);
  }
  return e;
}, jh = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return lc(r);
  } catch (r) {
    throw ia(r);
  }
}, d0 = () => d2(), f0 = () => {
  if (typeof window > "u")
    return;
  const e = ga();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = gs(e, t) ?? (e === window ? void 0 : gs(window, t));
    if (n)
      return n;
  }
}, um = () => {
  if (typeof window > "u")
    return;
  const e = f0();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = ga();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = gs(t, n) ?? (t === window ? void 0 : gs(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Xa = (e) => {
  var r, s;
  const t = ms();
  if (Ad(t) || u2(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = ga() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === d0();
}, lf = (e) => {
  const t = KC(e);
  if (!t)
    return null;
  try {
    const n = oi(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, Ru = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = lf(e), r = YC(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Yr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const a of e) {
      const u = Ru(a, t + 1);
      if (u)
        return u;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const a of lm)
    if (lf(s[a])) {
      o = Yr(s[a]);
      break;
    }
  const i = Yr(s.txId) || Yr(s.txid) || Yr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Yr(s.txRaw) ?? void 0
    };
  for (const a of lm) {
    const u = lf(s[a]);
    if (u)
      return {
        ...s,
        txId: u,
        txid: u,
        txRaw: Yr(s[a]) ?? void 0
      };
  }
  for (const a of zC) {
    const u = s[a], d = Ru(u, t + 1);
    if (d)
      return {
        ...s,
        ...u && typeof u == "object" ? u : {},
        ...d,
        txId: d.txId,
        txid: d.txid ?? d.txId
      };
  }
  return null;
}, jc = (e) => {
  const t = Ru(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, QC = (e) => {
  const t = Ru(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, eL = (e) => ({
  ...e,
  fee: Lo(e.fee),
  nonce: Lo(e.nonce),
  sponsored: e.sponsored === !0
}), tL = (e) => ({
  ...e,
  fee: Lo(e.fee),
  nonce: Lo(e.nonce),
  sponsored: e.sponsored === !0
}), f2 = (e) => {
  const t = e.postConditions && e.postConditions.length > 0 ? e.postConditions.map((n) => JC(n)) : void 0;
  return {
    contract: `${e.contractAddress}.${e.contractName}`,
    functionName: e.functionName,
    functionArgs: e.functionArgs.map((n) => WC(n)),
    network: ju(e.network),
    address: e.stxAddress,
    fee: Lo(e.fee),
    nonce: Lo(e.nonce),
    sponsored: e.sponsored ?? !1,
    postConditionMode: ZC(e.postConditionMode),
    postConditions: t
  };
}, nL = (e) => {
  const t = f2(e);
  return {
    contract: t.contract,
    functionName: t.functionName,
    functionArgs: t.functionArgs,
    // Older Xverse builds validate with a schema that only reads `arguments`
    // and silently drop `functionArgs`; send both spellings.
    arguments: t.functionArgs,
    postConditionMode: t.postConditionMode,
    postConditions: t.postConditions
  };
}, dm = (e) => ({
  recipient: e.recipient,
  amount: Lo(e.amount) ?? "0",
  memo: e.memo,
  network: ju(e.network),
  address: e.stxAddress,
  fee: Lo(e.fee),
  nonce: Lo(e.nonce),
  sponsored: e.sponsored ?? !1
}), h2 = "WALLET_ADDRESS_MISMATCH";
let fm = 9e4;
const rL = 45e3;
let Rc = null;
const Rh = (e) => {
  e && (Rc = { address: e, at: Date.now() });
}, oL = () => {
  Rc = null;
}, sL = () => Rc && Date.now() - Rc.at <= rL ? Rc.address : null, iL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, aL = async (e) => {
  oL();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = lc(await e.request("wallet_connect")), n = el(t);
  return Rh(n), n;
}, p2 = async (e, t, n, r) => {
  try {
    return lc(await e.request(t, n));
  } catch (s) {
    const o = ia(s);
    if (!iL(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await aL(e);
    } catch (a) {
      throw console.info("[wallet:xverse-preflight]", {
        stage: "RECOVERY_RECONNECT_FAILED",
        message: a instanceof Error ? a.message : String(a)
      }), o;
    }
    if (!i || r && i !== r)
      throw Object.assign(
        new Error(
          i ? `Xverse reconnected as ${i}, not the expected ${r}. Switch back to that account and retry.` : o.message
        ),
        { code: i ? h2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return lc(await e.request(t, n));
    } catch (a) {
      throw ia(a);
    }
  }
};
let hm = 3e4;
const cL = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${hm / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, hm);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, g2 = async (e, t, n) => {
  const r = (u, d) => {
    if (t && u !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${u} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: h2 }
      );
    return u;
  }, s = sL();
  if (s)
    return ui(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  ui(n, "account-read");
  try {
    const u = lc(
      await cL(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = el(u), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (u) {
    if (u0(u))
      throw ia(u);
    ui(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: u instanceof Error ? u.message : String(u)
    });
  }
  if (o)
    return Rh(o), r(o, "wallet_getAccount");
  let i;
  ui(n, "account-reconnect");
  try {
    i = lc(await e.request("wallet_connect"));
  } catch (u) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: u instanceof Error ? u.message : String(u)
    }), ia(u);
  }
  const a = el(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: a }), !a)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Rh(a), r(a, "wallet_connect");
}, lL = async (e, t) => {
  if (!Xa(e)) {
    ui(t.onProgress, "signing-request");
    const u = await jh(
      e,
      "stx_callContract",
      f2(t)
    );
    return jc(u);
  }
  const n = d0();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var f;
    s = await g2(n, t.stxAddress, t.onProgress), r = "stx_callContract", ui(t.onProgress, "signing-request");
    const u = nL(t);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: ms(),
      contract: u.contract,
      functionName: u.functionName,
      functionArgCount: u.functionArgs.length,
      postConditionMode: u.postConditionMode,
      postConditionCount: ((f = u.postConditions) == null ? void 0 : f.length) ?? 0,
      expectedAddress: t.stxAddress,
      activeAddress: s
    });
    const d = await p2(
      n,
      "stx_callContract",
      u,
      t.stxAddress ?? s
    );
    return jc(d);
  };
  let i;
  const a = new Promise((u, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              fm / 1e3
            )}s (provider=${ms() ?? "unknown"}, expected=${t.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${t.contractAddress}.${t.contractName}::${t.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, fm);
  });
  try {
    return await Promise.race([o(), a]);
  } finally {
    i && clearTimeout(i);
  }
}, uL = async (e, t) => {
  if (!Xa(e)) {
    const o = await jh(
      e,
      "stx_transferStx",
      dm(t)
    );
    return jc(o);
  }
  const n = f0();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await jh(
      n,
      "stx_transferStx",
      dm(t)
    );
    return jc(o);
  }
  const r = d0();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await g2(r, t.stxAddress);
  const s = await p2(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: Lo(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: Lo(t.fee) } : {}
    },
    t.stxAddress
  );
  return jc(s);
}, dL = () => ms(), h0 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = ms(), t = e ? XC(e) : void 0;
  if (t)
    return t;
  const n = ga() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, fL = (e, t) => {
  const n = h0(), r = eL(e);
  return ui(e.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (ui(e.onProgress, "legacy-request"), jy(r, t)) : void lL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Fh(s) && !Xa(n)) {
      jy(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), u0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, pm = (e, t) => {
  const n = h0(), r = tL({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, QC(s));
    }
  });
  if (!n || typeof n.request != "function")
    return jl(r, t);
  if (Xa(n) && !f0()) {
    const s = um();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: ms(),
        route: "legacy-transaction-request"
      }), jl(r, s);
  }
  return void uL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Fh(s) && Xa(n)) {
      const a = um();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: ms(),
          route: "legacy-transaction-request"
        }), jl(r, a);
        return;
      }
    }
    if (Fh(s) && !Xa(n)) {
      jl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), u0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, hL = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), gm = (e) => t2(e).replace(/^0x/, ""), ym = "This wallet cannot sign messages. Try Xverse or Leather.", mm = (e) => typeof (e == null ? void 0 : e.request) == "function", wm = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", pL = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, gL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function yL(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: gm(t.message),
    domain: gm(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function mL(e, t) {
  const n = await Q5({
    domain: t.domain,
    message: t.message,
    network: md(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? hL()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Xl(e) {
  var s, o;
  const t = dL() || "", n = /xverse/i.test(t);
  let r = h0();
  if (n && !wm(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (wm(r))
    try {
      return await mL(r, e);
    } catch (i) {
      if (n || !mm(r) || !gL(i)) throw i;
    }
  if (!n && mm(r))
    try {
      return await yL(r, e);
    } catch (i) {
      throw pL(i) ? new Error(ym) : i;
    }
  throw new Error(ym);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function wL(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function $d(e, ...t) {
  if (!wL(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function bm(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function bL(e, t) {
  $d(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function zh(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function uf(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function zo(e, t) {
  return e << 32 - t | e >>> t;
}
const SL = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", xL = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function p0(e) {
  if ($d(e), SL)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += xL[e[n]];
  return t;
}
function kL(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function y2(e) {
  return typeof e == "string" && (e = kL(e)), $d(e), e;
}
class vL {
}
function AL(e) {
  const t = (r) => e().update(y2(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function EL(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
function $L(e, t, n) {
  return e & t ^ ~e & n;
}
function IL(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class CL extends vL {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = uf(this.buffer);
  }
  update(t) {
    bm(this), t = y2(t), $d(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = uf(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    bm(this), bL(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, zh(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    EL(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = uf(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = a, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
}
const ti = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), LL = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), ni = /* @__PURE__ */ new Uint32Array(64);
class TL extends CL {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = ti[0] | 0, this.B = ti[1] | 0, this.C = ti[2] | 0, this.D = ti[3] | 0, this.E = ti[4] | 0, this.F = ti[5] | 0, this.G = ti[6] | 0, this.H = ti[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      ni[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = ni[l - 15], b = ni[l - 2], k = zo(g, 7) ^ zo(g, 18) ^ g >>> 3, S = zo(b, 17) ^ zo(b, 19) ^ b >>> 10;
      ni[l] = S + ni[l - 7] + k + ni[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = zo(a, 6) ^ zo(a, 11) ^ zo(a, 25), b = f + g + $L(a, u, d) + LL[l] + ni[l] | 0, S = (zo(r, 2) ^ zo(r, 13) ^ zo(r, 22)) + IL(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    zh(ni);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), zh(this.buffer);
  }
}
const NL = /* @__PURE__ */ AL(() => new TL()), g0 = NL, BL = "xtrata.xyz/radio/listening-wallet", ML = "Link a temporary listening wallet for pay-per-play; no spending permission", jn = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && pi(e), _L = (e) => ({
  domain: fr({ name: Gt(BL), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: Gt(ML),
    main: Gt(e.main),
    listening: Gt(e.listening),
    issued: Fn(e.issued)
  })
}), Sm = 1000000n, hs = 1000000n, zu = 50n, Tn = 3000n, fo = 300n, Ic = 3000n, PL = 50000n, HL = 300n, OL = 200n, Id = 15000n, Gn = (e) => e + zu;
function ao(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / Sm}.${(n % Sm).toString().padStart(6, "0")}`;
}
function df(e, t = fo) {
  return e <= Tn ? 0 : Number((e - Tn) / Gn(t));
}
function ff(e, t = 0n) {
  const n = hs - e - t;
  return n > 0n ? n : 0n;
}
function UL(e, t = fo) {
  return e > hs ? "over" : e < Tn + Gn(t) ? "empty" : e < PL ? "low" : "ok";
}
const m2 = 10000n, y0 = 1000000n, Vu = 3000n, DL = (e, t) => `${e}#gift=${t}`, FL = 100, Cc = (e, t = fo) => e <= Tn ? 0 : Number((e - Tn) / Gn(t)), xm = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), m0 = "xtrata.xyz/radio/gifts", zc = 40, jL = "Create an Xtrata radio gift player", yu = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), RL = /^[^\u0000-\u001f\u007f<>]+$/u;
function km(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && RL.test(e) : !n;
}
function w0(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!km(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!km(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > zc) throw new Error(`A player holds 1 to ${zc} songs.`);
  const t = /* @__PURE__ */ new Set();
  for (const s of e.tracks) {
    if (!Number.isSafeInteger(s) || s < 1) throw new Error("Songs are catalogue token numbers.");
    if (t.has(s)) throw new Error("A song appears twice in the list.");
    t.add(s);
  }
  if (e.cover !== null && e.cover !== void 0 && (!Number.isSafeInteger(e.cover) || e.cover < 1)) throw new Error("Cover is a catalogue token number.");
  const n = e.explicit ?? [];
  if (!Array.isArray(n)) throw new Error("Explicit songs: a list of song numbers from the album.");
  for (const s of n) if (!t.has(s)) throw new Error("An explicit song must be one of the album’s songs.");
  const r = [...new Set(n)].sort((s, o) => s - o);
  return { title: e.title, subtitle: e.subtitle ?? "", tracks: [...e.tracks], cover: e.cover ?? null, ...r.length ? { explicit: r } : {} };
}
const w2 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return p0(g0(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, zL = (e) => ({
  domain: fr({ name: Gt(m0), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: Gt(jL),
    admin: Gt(e.admin),
    player: Gt(e.hash),
    issued: Fn(e.issued)
  })
}), Ur = (e) => e.tracks.filter((t) => !t.hidden), VL = (e) => e.tracks.find((t) => t.hidden) ?? null, hf = [300, 500, 1e3], b2 = "xtrata.xyz/music/release", XL = "Release music on Xtrata Music; no spending permission", GL = (e) => ({
  domain: fr({ name: Gt(b2), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: Gt(XL), artist: Gt(e.artist), release: Gt(e.hash), issued: Fn(e.issued) })
}), qL = "Set the price of my release on Xtrata Music; no spending permission", S2 = 100000n, x2 = 1000000000n, YL = (e) => e === 0n || e >= S2 && e <= x2, KL = (e) => ({
  domain: fr({ name: Gt(b2), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: Gt(qL), artist: Gt(e.artist), release: Gt(e.release), price: Fn(BigInt(e.price)), issued: Fn(e.issued) })
}), mu = (e, t) => [
  ...e.legs.map((n) => ({ to: n.to, ustx: BigInt(n.amount), memo: t })),
  ...e.playsTo && e.plays && e.plays !== "0" && e.playsMemo ? [{ to: e.playsTo, ustx: BigInt(e.plays), memo: e.playsMemo }] : []
];
function WL(e, t) {
  return [r0(mu(e, t).map((n) => fr({ to: n0(n.to), ustx: Fn(n.ustx), memo: kd(new TextEncoder().encode(n.memo)) })))];
}
function JL(e) {
  const t = (n, r, s) => fr({ to: n0(n), ustx: Fn(BigInt(r)), memo: kd(new TextEncoder().encode(s)) });
  return [r0([t(e.artist, e.artistAmount, e.memo), t(e.playsTo, e.plays, e.playsMemo)])];
}
const Xr = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, ZL = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, QL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", eT = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", tT = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function nT(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || tT.some((i, a) => {
    var u;
    return ((u = t["core-" + (a + 1)]) == null ? void 0 : u.value) !== QL + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const k2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", pf = 3, rT = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", oT = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", vm = 1, Am = (e) => 3000n + 1000n * BigInt(e), [Vh, v2] = k2.split("."), so = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function Xh(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function sT(e) {
  return so(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function gi(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function A2(e, t = []) {
  const n = await gi(`/v2/contracts/call-read/${Vh}/${v2}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Vh, arguments: t.map((r) => "0x" + so(Ln(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Er(uo(n.result));
}
async function iT() {
  const e = await gi(`/v2/contracts/source/${Vh}/${v2}?proof=0`);
  if (typeof e.source != "string" || await sT(e.source) !== eT) throw Error("Deployed source does not match the tested helper.");
  if (nT(await A2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function E2(e) {
  return e.startsWith("SP") && pi(e) && !e.includes(".");
}
async function aT(e) {
  var r;
  if (!E2(e)) throw Error("Invalid mainnet wallet address.");
  const t = await gi(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await gi(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function cT(e) {
  const t = await gi(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function lT(e, t) {
  var s, o;
  const n = await A2("get-owner", [Fc(e), Fc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !E2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function uT(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: Xh(e), signal: AbortSignal.timeout(15e3) });
  } catch {
    throw Error("Submission outcome unknown. Reconcile the saved transaction before doing anything else.");
  }
  const r = await n.json();
  if (n.status === 400 && (r == null ? void 0 : r.reason) === "FeeTooLow") {
    const s = new Error("Node rejected the fee as too low. No automatic increase. Preview a new test with another fee.");
    throw Object.assign(s, { feeRejected: !0 }), s;
  }
  if (!n.ok || typeof r != "string" || r.replace(/^0x/, "") !== t.replace(/^0x/, "")) throw Error(`Submission unconfirmed (${n.status}). Reconcile or resend the same saved transaction; do not create a replacement.`);
  return r;
}
async function dT(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function fT(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = oi(Xh(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || li(ja(ci.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || li(r.contractAddress) + "." + r.contractName.content !== k2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || so(Ln(r.functionArgs[0])) !== so(Ln(Fc(e.core))) || so(Ln(r.functionArgs[1])) !== so(Ln(Fc(e.song))) || so(Ln(r.functionArgs[2])) !== so(Ln(OC(Xh(e.id)))) || e.amount !== "50" || t.postConditionMode !== Si.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== sc.Equal || o.principal.prefix !== 2 || li(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || li(r.contractAddress) + "." + r.contractName.content !== rT || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || so(Ln(r.functionArgs[0])) !== so(Ln(Fc(e.song))) || typeof e.liked != "boolean" || so(Ln(r.functionArgs[1])) !== so(Ln(HC(e.liked))) || e.amount !== "0" || t.postConditionMode !== Si.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Er(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
const $2 = 100000n, hT = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function pT(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !jn(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= $2).sort(hT);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const Gl = 50;
function Xu(e) {
  const t = e;
  if (!t || typeof t.total != "number" || !Number.isSafeInteger(t.total) || t.total < 0 || !Array.isArray(t.results)) return null;
  const n = [];
  for (const r of t.results) {
    if (typeof (r == null ? void 0 : r.sender) != "string" || typeof r.amount != "string" || typeof r.tx_id != "string") return null;
    const s = Number(r.block_height), o = Number(r.tx_index ?? 0);
    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(o)) return null;
    n.push({ sender: r.sender, amount: r.amount, txId: r.tx_id, blockHeight: s, txIndex: o, ...typeof r.transfer_type == "string" ? { transferType: r.transfer_type } : {} });
  }
  return { total: t.total, transfers: n };
}
async function gT(e, t, n = 4) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${Gl}&offset=${i}`, s = Xu(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - Gl);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= Gl ? s : Xu(await t(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const u = pT(a.transfers, e);
      if (u.ok && u.funder) return o > 0 ? { ...u, distinct: Math.max(u.distinct, 2) } : u;
      if (o === 0) return u;
      o = Math.max(0, o - Gl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const cs = 50, yT = 6, mT = 20, Em = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function $m(e, t) {
  const n = e;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== t || i.tx_status !== "success") continue;
    const a = i.token_transfer;
    if (!a || typeof a.recipient_address != "string" || typeof a.amount != "string" || !/^\d+$/.test(a.amount)) return null;
    const u = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(u) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: a.recipient_address, amount: BigInt(a.amount), txId: i.tx_id, blockHeight: u, txIndex: d });
  }
  return { total: n.total, sent: r, rows: s };
}
async function wT(e, t, n) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (u) => {
      s.add(`${u.txId}:${u.txIndex}:${u.transferType ?? ""}`), r.set(`${u.txId}:${u.txIndex}:${u.sender}:${u.amount}`, u);
    }, i = Xu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${cs}&offset=0`));
    if (!i || i.total > yT * cs) return { ok: !1 };
    i.transfers.forEach(o);
    for (let u = cs; u < i.total; u += cs) {
      const d = Xu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${cs}&offset=${u}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const a = /* @__PURE__ */ new Map();
    if (n) {
      const u = (l) => `/extended/v1/address/${e}/transactions?limit=${cs}&offset=${l}`, d = $m(await t(u(0)), e);
      if (!d || d.total > mT * cs) return { ok: !1 };
      const f = new Set(d.rows);
      for (const l of d.sent) a.set(l.txId, l);
      for (let l = cs; l < d.total; l += cs) {
        const g = $m(await t(u(l)), e);
        if (!g || !g.rows.length) return { ok: !1 };
        for (const b of g.rows) f.add(b);
        for (const b of g.sent) a.set(b.txId, b);
      }
      if (f.size !== d.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...a.values()] };
  } catch {
    return { ok: !1 };
  }
}
function bT(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((l) => l && typeof l.sender == "string" && l.sender !== t && /^\d+$/.test(l.amount) && BigInt(l.amount) > 0n).sort(Em).map((l, g) => {
    const b = BigInt(l.amount);
    return r && l.sender === r.sender ? { sender: l.sender, left: b, kind: "gift", to: r.payer, at: g } : jn(l.sender) && b >= $2 ? { sender: l.sender, left: b, kind: "deposit", to: l.sender, at: g } : { sender: l.sender, left: b, kind: "dust", to: null, at: g };
  }), o = s.reduce((l, g) => l + g.left, 0n), i = [...e.outgoing].filter((l) => l && l.recipient !== t && jn(l.recipient) && l.amount > 0n).sort(Em), a = i.reduce((l, g) => l + g.amount, 0n), u = o - n - a;
  if (u < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (l, g) => {
    let b = g;
    for (const k of l) {
      if (b <= 0n) break;
      const S = k.left < b ? k.left : b;
      k.left -= S, b -= S;
    }
    return b;
  };
  for (const l of i) {
    const g = d(s.filter((b) => b.to === l.recipient || !!e.chosen && l.recipient === e.chosen && b.kind === "deposit"), l.amount);
    g > 0n && d(s, g);
  }
  if (d(s, u) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((l, g) => l + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const f = /* @__PURE__ */ new Map();
  for (const l of s) {
    if (l.left <= 0n) continue;
    const g = `${l.kind}:${l.to ?? ""}`, b = f.get(g);
    b ? (b.amount += l.left, b.newest = Math.max(b.newest, l.at)) : f.set(g, { to: l.to, kind: l.kind, amount: l.left, newest: l.at });
  }
  return {
    ok: !0,
    parts: [...f.values()].sort((l, g) => l.newest - g.newest),
    hasTopUp: s.some((l) => l.kind === "deposit")
  };
}
function ST(e, t) {
  const n = e.filter((d) => d.kind === "deposit").sort((d, f) => d.newest - f.newest), r = e.find((d) => d.kind === "gift"), s = e.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, f) => d + f.amount, 0n), i = [], a = [], u = o > t;
  return n.forEach((d, f) => {
    if (d.amount <= t) {
      a.push(d);
      return;
    }
    const l = f === n.length - 1 && !u;
    i.push({ to: d.to, kind: "deposit", mode: l ? "all" : "amount", send: d.amount - t });
  }), u ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - t }) : (r && a.push(r), a.push(...s)), { steps: i, tooSmall: a };
}
function Im(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const La = 1500n, gf = 3000n, yf = 6000n, wu = [100, 250, 500], xT = (e, t) => BigInt(e) * Gn(t), Ta = ["prepared", "signed", "unknown", "pending"], kT = 30 * 6e4, Gu = 6e4, Na = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, vT = 3e3, qu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", mf = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function AT(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, u = null, d = null, f = !1, l = !1, g = !1, b = null, k = !1, S = "", T = "", O = 0, F, E = null, B, M = [], H, re = -1 / 0;
  const X = /* @__PURE__ */ new Set();
  let z = null, w = !1, $ = 0, W = null, R = null, ne = !1, J = null, le = !1, He = null, ze = !1, C = !1, P = !1, de = !1, Ie = !1, Ne = 0, Ze = null, qt = Promise.resolve();
  const nt = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? fo.toString()), Ae = (x) => !!o && !(o.features ?? []).includes(x), ee = (x, N) => `xtrata.ppp.v1.${x}:${N}`, ye = "xtrata.ppp.v1.as-main", ie = () => {
    if (e.main()) return;
    const x = e.store.get(ye);
    return x && jn(x) ? x : void 0;
  }, A = () => e.main() ?? ie(), U = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const N = JSON.parse(e.store.get(ee("entries", x)) || "[]");
      return Array.isArray(N) ? N : [];
    } catch {
      return [];
    }
  }, oe = (x) => {
    const N = [x, ...U(x.address).filter((y) => !(y.txid === x.txid && y.kind === x.kind))].slice(0, 200);
    e.store.set(ee("entries", x.address), JSON.stringify(N));
  }, Ee = (x = o == null ? void 0 : o.address) => !!x && e.store.get(ee("on", x)) !== "0", Se = (x) => {
    o != null && o.address && e.store.set(ee("on", o.address), x ? "1" : "0");
  }, Ye = () => U().filter((x) => Ta.includes(x.status)), ot = () => fe() ? [...Ye(), ...U(ae()).filter((x) => Ta.includes(x.status))] : Ye(), Qe = () => ke(o == null ? void 0 : o.address), ke = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(e.store.get(ee("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, Ue = (x, N = o == null ? void 0 : o.address) => {
    N && e.store.set(ee("deposit", N), JSON.stringify(x));
  };
  let it = null;
  const xt = (x = Gu) => {
    const N = e.now();
    it = { since: it && N < it.until ? it.since : N, until: Math.max((it == null ? void 0 : it.until) ?? 0, N + x) };
  }, Dt = () => !!it && e.now() < it.until && (i === void 0 || i < Tn + Gn(nt())), D = () => !!Qe() || Dt(), ae = () => Ae("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), fe = () => !!(o != null && o.address) && ae() !== o.address, Q = () => fe() ? u && u.for === ae() ? u.value : void 0 : i, ge = () => Ae("likeFee") ? OL : HL, Le = (x) => x !== void 0 && x < Tn + ge(), ht = () => Ye().filter((x) => e.now() - x.created > kT && X.has(x.txid)), be = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!A() || r === A() && !t.allowed), I = () => be() && !(o != null && o.linked), _ = () => {
    const x = A();
    return !I() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, se = (x) => ee("return-to", x), V = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const N = e.store.get(se(x));
    return N && jn(N) && N !== x ? N : void 0;
  }, ue = (x = o == null ? void 0 : o.address) => z && z.for === x ? z.res : null;
  function me() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = V();
    if (x) return { to: x, kind: "chosen" };
    const N = ue();
    if (N != null && N.ok && N.funder) return { to: N.funder, kind: "funder" };
  }
  const pe = (x) => ee("gift", x);
  function We() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((J == null ? void 0 : J.for) === x) return J.info;
    try {
      const N = JSON.parse(e.store.get(pe(x)) || "null");
      return N && typeof N.returnTo == "string" && typeof N.treasury == "string" ? N : null;
    } catch {
      return null;
    }
  }
  const et = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let Pe = null, It = null, sn = !1;
  const Sn = (x) => ee("award-claim", x), v = (x) => ee("award-send", x), G = (x) => {
    try {
      const N = JSON.parse(e.store.get(v(x)) || "null");
      return N && typeof N.txid == "string" && e.now() - N.at < 2 * 36e5 ? N : null;
    } catch {
      return null;
    }
  }, ce = (x) => ee("sent", x), Z = (x) => {
    try {
      const N = JSON.parse(e.store.get(ce(x)) || "{}");
      return Object.fromEntries(Object.entries(N && typeof N == "object" ? N : {}).filter(([y, L]) => /^\d+$/.test(y) && L && typeof L.txid == "string" && typeof L.to == "string" && e.now() - Number(L.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, te = (x) => {
    try {
      const N = JSON.parse(e.store.get(Sn(x)) || "null");
      return N && typeof N.txid == "string" && e.now() - N.at < 2 * 36e5 ? N : null;
    } catch {
      return null;
    }
  };
  async function $e(x = !1) {
    var _e;
    const N = et();
    if (!N || !e.awardStatus || sn) return;
    const y = (Pe == null ? void 0 : Pe.for) === N ? Pe : null, L = y == null ? void 0 : y.view.state, q = L === "not-a-player" && ((_e = We()) == null ? void 0 : _e.drop) === "players", Y = y ? q ? 2e4 : L === "off" || L === "not-a-player" ? 30 * 6e4 : te(N) || G(N) ? 2e4 : L === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(y && !x && e.now() - y.at < Y)) {
      sn = !0;
      try {
        const xe = await e.awardStatus(N);
        if (Pe = { for: N, view: xe, at: e.now() }, xe.state === "claimed" && e.store.set(Sn(N), ""), xe.state === "claimed" && xe.holds === !1 && e.store.set(v(N), ""), xe.state === "ready" && e.awardName && (It == null ? void 0 : It.for) !== N)
          try {
            It = { for: N, name: await e.awardName(N), at: e.now() };
          } catch {
            It = { for: N, name: void 0, at: e.now() };
          }
      } catch {
        Pe = { for: N, view: y && y.view.state !== "off" && y.view.state !== "not-a-player" ? { ...y.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        sn = !1;
      }
    }
  }
  function Ve() {
    const x = et();
    if (!x || (Pe == null ? void 0 : Pe.for) !== x) return null;
    const N = Pe.view;
    if (N.state === "off" || N.state === "not-a-player") return null;
    const y = N.state === "claimed" ? null : te(x), L = N.state === "claimed" && N.holds !== !1 ? G(x) : null;
    return { ...N, ...(It == null ? void 0 : It.for) === x ? { name: It.name } : {}, ...y ? { claimTx: y.txid } : {}, ...L ? { sendTx: L.txid } : {} };
  }
  async function Fe() {
    var q;
    const x = o == null ? void 0 : o.address;
    if (!x || !e.giftInfo || !((q = t == null ? void 0 : t.gifts) != null && q.enabled) || le) return;
    const N = (J == null ? void 0 : J.for) === x ? J : null, y = N ? N.ok ? N.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (N && e.now() - N.at < y) return;
    le = !0;
    const L = We();
    try {
      const Y = await e.giftInfo(x);
      J = { for: x, info: Y, ok: !0, at: e.now() }, e.store.set(pe(x), JSON.stringify(Y));
    } catch {
      J = { for: x, info: L, ok: !1, at: e.now() };
    } finally {
      le = !1;
    }
  }
  const Te = (x) => x.reduce((N, y) => Ta.includes(y.status) ? N + BigInt(y.amount || "0") + BigInt(y.fee || "0") : N, 0n), lt = () => Te(U());
  function st() {
    if (i === void 0) return 0;
    if (kt()) {
      const N = Q() - Te(U(ae())) - BigInt(wn.length) * Gn(nt());
      return N > 0n ? df(N, nt()) : 0;
    }
    const x = i - lt() - BigInt(wn.length) * Gn(nt());
    return x > 0n ? df(x, nt()) : 0;
  }
  function kt() {
    if (!fe() || Ae("rootPlay") || i === void 0 || i >= Tn + Gn(nt())) return !1;
    const x = Q();
    return x !== void 0 && x - Te(U(ae())) >= Tn + Gn(nt());
  }
  const Xt = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Ft = "EMPTY — ADD STX TO PLAY";
  function Ct() {
    if (!(t != null && t.here)) return null;
    const x = (N, y) => ({ reason: N, text: y });
    switch (Br()) {
      case "connect":
      case "wrong-wallet":
        return x("connect", "CONNECT YOUR WALLET TO LISTEN");
      case "intro":
        return x("setup", "SET UP YOUR PLAYER TO LISTEN");
      case "loading":
        return x("checking", "CHECKING YOUR LISTENING WALLET");
      case "unsupported":
        return x("unavailable", "OPEN IN A BROWSER THAT SUPPORTS PASSKEYS");
      case "not-invited":
      case "off":
        return x("unavailable", "PAID RADIO IS UNAVAILABLE");
      case "locked":
        return x("locked", "UNLOCK TO LISTEN");
      case "link":
        return x("link", "FINISH SETUP TO LISTEN");
      case "over":
        return x("over", "OVER 1 STX — RETURN THE EXCESS");
      case "fund":
        return D() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", fe() ? Xt : Ft);
      case "ready":
        return !Ee() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : P ? st() < 1 ? x("out", fe() ? Xt : Ft) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const mn = () => {
    var x;
    return !!(o != null && o.address) && fe() && !!((x = We()) != null && x.player);
  };
  function qn() {
    return mn() ? { locked: !0, known: !0 } : null;
  }
  const hn = 3 * 6e4, No = () => !!We() && !!e.history && !(o != null && o.linked);
  async function Fr() {
    const x = o.address, N = We(), { balance: y, nonce: L } = await e.chain.account(x), q = await e.history(x, !0);
    if (!q.ok) return null;
    const Y = V(), _e = bT({ self: x, balance: y, inbound: q.inbound, outgoing: q.outgoing, gift: { sender: N.treasury, payer: N.returnTo }, ...Y ? { chosen: Y } : {} });
    if (!_e.ok) return null;
    const xe = _e.parts.filter((yt) => yt.kind === "deposit"), Je = Y && xe.length ? [..._e.parts.filter((yt) => yt.kind !== "deposit"), { to: Y, kind: "deposit", amount: xe.reduce((yt, mt) => yt + mt.amount, 0n), newest: Math.max(...xe.map((yt) => yt.newest)) }].sort((yt, mt) => yt.newest - mt.newest) : _e.parts, tt = ST(Je, Ic);
    return { balance: y, nonce: L, parts: Je, steps: tt.steps, tooSmall: tt.tooSmall.length };
  }
  const ya = () => ze ? { state: "unavailable" } : !He || e.now() - He.at > hn || i !== void 0 && i !== He.balance ? { state: "none" } : He.plan;
  function Br() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const x = A();
    if (!I()) {
      if (!x) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : _() ? "wrong-wallet" : o.state === "known" ? "locked" : !I() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > hs && !o.backedUp ? "over" : i < Tn + Gn(nt()) ? kt() ? "ready" : "fund" : "ready" : "loading";
  }
  const ma = () => {
    var x, N, y, L, q;
    return {
      step: Br(),
      busy: d,
      message: S,
      error: T,
      notice: Bo(),
      gate: t,
      main: A(),
      mainConnected: !!e.main(),
      standIn: ie(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: Ve(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((Y) => Y === "over" && (o != null && o.backedUp) ? "ok" : Y)(UL(i, nt())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > hs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : df(i, nt()),
      allowance: i === void 0 ? hs : ff(i, BigInt(((x = Qe()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: Ee(),
      entries: U(),
      depositTxid: ((N = Qe()) == null ? void 0 : N.txid) ?? F,
      depositPending: D(),
      arrival: D() ? { since: ((y = Qe()) == null ? void 0 : y.at) ?? (it == null ? void 0 : it.since) ?? e.now(), graceMs: Gu } : null,
      walletOutdated: Ae("like"),
      canAnother: !!o && !Ae("another"),
      canForget: !!o && !Ae("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (J == null ? void 0 : J.for) === o.address && J.ok ? !!J.info : null,
      linkedListening: H && H === A() ? M.map((Y) => Y.listening) : [],
      serverLinked: !!E && B === `${A()}:${o == null ? void 0 : o.address}`,
      stuck: ht().length,
      armed: de,
      queued: wn.length,
      solo: I(),
      returnTo: (L = me()) == null ? void 0 : L.to,
      returnToKind: (q = me()) == null ? void 0 : q.kind,
      funderState: (() => {
        const Y = ue();
        return Y ? Y.ok ? Y.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const Y = ue();
        return !!Y && Y.ok && Y.distinct > 1;
      })(),
      walletCannotSolo: I() && Ae("standalone"),
      walletCannotMulti: Ae("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((Y) => Y !== A() && Y !== (o == null ? void 0 : o.linked)),
      creditedTo: I() && (o != null && o.address) && (W == null ? void 0 : W.for) === o.address && W.main ? W.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(ee("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (R == null ? void 0 : R.for) === o.address && R.unused,
      gift: (() => {
        const Y = We();
        return Y ? { player: Y.player, from: Y.from, source: Y.source, amount: Y.amount, ...Y.drop !== void 0 ? { drop: Y.drop } : {} } : null;
      })(),
      giftPlays: We() ? st() : 0,
      albumFromMain: kt(),
      playCost: Gn(nt()),
      giftStop: Ct(),
      albumLock: qn(),
      returnPlan: ya(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: Ae("slots"),
      likeFunds: (() => {
        var xe;
        const Y = ae();
        if (!Y || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const _e = Q();
        return { address: Y, balance: _e, low: Le(_e), album: fe(), pending: !!ke(Y), txid: (xe = ke(Y)) == null ? void 0 : xe.txid, main: A() };
      })()
    };
  }, Bo = () => O ? O < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", jt = (x, N = "") => {
    S = x, T = N, e.changed();
  };
  async function xn(x, N) {
    if (!d) {
      d = x, T = "", e.changed();
      try {
        await N();
      } catch (y) {
        const L = y instanceof Error ? y.message : String(y);
        T = /Cancelled in the listening wallet/.test(L) ? "" : L, T || (S = "Not now. Nothing was signed.", Ie = !0);
      } finally {
        d = null, await _r(!0);
      }
    }
  }
  const wa = () => !!(t != null && t.enabled) && t.here && (I() || !!A() && t.allowed), ba = () => wa() && !_(), Mo = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", to = () => {
    if (_()) throw new Error(Mo());
  };
  async function kn() {
    if (!wa()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const Yn = (x) => {
    const N = A();
    return x.request("listening.status", N ? { main: N } : void 0);
  };
  async function Mr(x = !1) {
    o != null && o.address && (!x && e.now() - a < 3e4 || (i = await e.chain.balance(o.address), a = e.now(), await j(x)));
  }
  async function j(x = !1) {
    const N = ae();
    if (!(!fe() || !N || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (u == null ? void 0 : u.for) === N && e.now() - u.at < 3e4))
      try {
        u = { for: N, value: await e.chain.balance(N), at: e.now() };
      } catch {
      }
  }
  async function bt(x) {
    if ((H !== x || e.now() - re >= 6e4) && (M = await e.links(x), H = x, re = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const N = `${x}:${o.address}`;
    B === N && E || (E = M.find((y) => y.listening === o.address) ?? null, B = N);
  }
  async function Vn() {
    const x = o == null ? void 0 : o.address;
    if (!I() || !x || o != null && o.linked || !e.funder || w || !i || i <= 0n) return;
    const N = ue(x);
    if (N != null && N.ok && N.funder) return;
    const y = N != null && N.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, $ - 1), 30 * 6e4);
    if (!(z && z.for === x && e.now() - z.at < y)) {
      w = !0;
      try {
        z = { for: x, res: await e.funder(x), at: e.now() };
      } catch {
        z = { for: x, res: { ok: !1 }, at: e.now() };
      } finally {
        w = !1;
      }
      $ = z.res.ok ? 0 : $ + 1;
    }
  }
  async function vi() {
    const x = o == null ? void 0 : o.address;
    if (!(!I() || !x || o != null && o.linked || !e.mainOf || ne) && !(W && W.for === x && (W.ok || e.now() - W.at < 6e4))) {
      ne = !0;
      try {
        W = { for: x, main: await e.mainOf(x), ok: !0, at: e.now() };
      } catch {
        W = { for: x, main: null, ok: !1, at: e.now() };
      } finally {
        ne = !1;
      }
    }
  }
  async function Sa() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (R == null ? void 0 : R.for) === x) && e.store.get(ee("created", x)) !== "1")
      try {
        R = { for: x, unused: await e.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function xs() {
    var q;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let N, y = !1;
    const L = /* @__PURE__ */ new Map();
    for (const Y of ot())
      try {
        const _e = await e.chain.transaction(Y.txid);
        if (!_e) {
          if (X.add(Y.txid), e.now() - Y.created > 15 * 6e4 && !L.has(Y.address) && L.set(Y.address, await e.chain.confirmedNonce(Y.address)), N = L.get(Y.address), N !== void 0 && N > BigInt(Y.nonce)) {
            oe({ ...Y, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((Y.status === "unknown" || Y.status === "signed") && Y.raw)
            try {
              await e.chain.broadcast(Y.raw, Y.txid), oe({ ...Y, status: "pending" });
            } catch (Je) {
              Na(Je) && oe({ ...Y, status: "failed", note: Je.message, raw: void 0 });
            }
          continue;
        }
        X.delete(Y.txid);
        const xe = String(_e.tx_status);
        if (xe === "success" && _e.canonical !== !1 && _e.is_unanchored === !1) {
          if (oe({ ...Y, status: "confirmed", confirmedAt: e.now(), actualFee: String(_e.fee_rate ?? Y.fee), raw: void 0 }), y = !0, Y.kind === "like" && (k = !0, Y.status !== "confirmed" && typeof Y.liked == "boolean"))
            try {
              (q = e.likeConfirmed) == null || q.call(e, Y.song, Y.liked);
            } catch {
            }
        } else xe.startsWith("abort_") || xe.startsWith("dropped_") ? oe({ ...Y, status: "failed", note: xe, raw: void 0 }) : Y.status !== "pending" && oe({ ...Y, status: "pending" });
      } catch {
      }
    for (const Y of fe() ? [x, ae()] : [x]) {
      const _e = ke(Y);
      if (_e)
        try {
          const xe = await e.chain.transaction(_e.txid), Je = String((xe == null ? void 0 : xe.tx_status) ?? "");
          (Je === "success" && xe.is_unanchored === !1 || Je.startsWith("abort_") || Je.startsWith("dropped_") || !xe && e.now() - _e.at > 2 * 36e5) && (Ue(null, Y), Je === "success" && xt(2e4), a = -1 / 0, u = null, /on its way/i.test(S) && (S = ""));
        } catch {
        }
    }
    return y;
  }
  async function _r(x = !1) {
    var N;
    try {
      const y = A();
      if ((x || !t || r !== y || e.now() - n > 3e5) && (t = await e.config(y), n = e.now(), r = y), !t.enabled || !t.here || !I() && (!y || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), de && Ei(), e.changed();
        return;
      }
      await kn(), o = await Yn(s), _() && o.state === "unlocked" && (Bn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Yn(s)), y && t.allowed && await bt(y), (o == null ? void 0 : o.state) !== "unlocked" && ts.clear(), await ks().catch(() => {
      }), await Mr(x), await Vn(), await vi(), await Sa(), await Fe(), await $e(), await xs() && await Mr(!0), await j(), await bc(), O = 0;
    } catch {
      O++;
    }
    if (Br() === "locked" ? ns() : de && Ei(), k) {
      k = !1;
      try {
        (N = e.likesChanged) == null || N.call(e);
      } catch {
      }
    }
    e.changed(), wn.length && !go && mo();
  }
  const _o = (x) => ee("backup-sent", x), ts = /* @__PURE__ */ new Map(), Ai = 10 * 6e4;
  async function ks() {
    if (!e.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || Ae("backupProof") || !s) return;
    const x = o.root ?? o.address;
    if (x) {
      if (o.backedUp) {
        if (e.store.get(_o(x)) === "1") return;
        await e.backups.save(await s.request("listening.backupProof")), e.store.set(_o(x), "1");
        return;
      }
      if (!(e.now() - (ts.get(x) ?? -1 / 0) < Ai)) {
        ts.set(x, e.now());
        try {
          const N = await e.backups.get(x);
          if (!N) return;
          await s.request("listening.restoreBackup", N), o = await Yn(s), o.backedUp && (e.store.set(_o(x), "1"), S = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (N) {
          throw ts.delete(x), N;
        }
      }
    }
  }
  async function wc(x) {
    const N = o == null ? void 0 : o.root;
    if (!N || o != null && o.slot || !(o != null && o.address) || Ae("slots")) return;
    const y = Number(e.store.get(ee("slot", N)));
    if (!(!Number.isSafeInteger(y) || y < 1))
      try {
        const { balance: L } = await e.chain.account(o.address);
        if (L >= Tn + Gn(nt())) return;
        await x.request("listening.openSlot", { slot: y }), o = await Yn(x), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function Po(x, N) {
    var Y;
    to();
    const y = !(o != null && o.address) || Ee(o.address), L = o != null && o.linked ? (Y = e.nameOf) == null ? void 0 : Y.call(e, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: y ? St() : void 0, anyPasskey: N, ...A() ? { main: A() } : {}, ...L ? { label: L } : {} }), o = await Yn(x), y && (Ee(o.address) ? await no() : await x.request("listening.stop")), await wc(x), jt(y ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const q = b;
    b = null, q && e.now() - q.at < 12e4 && setTimeout(() => void _r(!0).then(() => er(q)), 0);
  }
  function ns() {
    de || d || Ie || Ne >= 3 || !s || !(o != null && o.address) || (de = !0, qt = (async () => {
      try {
        await Po(s, !1), Ne = 0;
      } catch (x) {
        const N = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test(N) ? Ze || (Ie = !0, jt("Not now. Nothing was signed.")) : /did not answer/.test(N) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Ne++, T = N);
      } finally {
        de = !1;
        const x = Ze;
        Ze = null, x ? await x() : await _r(!0);
      }
    })());
  }
  async function Ei(x) {
    de && (Ze = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await qt), x && await x(), e.changed();
  }
  const St = () => ({
    fee: nt().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: hs.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function no() {
    if (!(o != null && o.address)) return !1;
    if (P || (P = await e.tabLock(o.address)), !P)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function vs(x, N) {
    const y = o.address, { balance: L, nonce: q } = N ?? await e.chain.account(y);
    i = L;
    const Y = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: L.toString(),
      nonce: q.toString(),
      fee: Ic.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (Y.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const _e = x.mode === "amount" ? x.amount : x.mode === "all" ? L - Ic : L - hs - Ic, xe = oi(Y.raw);
    if (Er(xe.payload.recipient).value !== x.to || String(xe.payload.amount) !== Y.amount || _e !== void 0 && Y.amount !== _e.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const Je = {
      id: mf(),
      address: y,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Y.recipient,
      amount: Y.amount,
      fee: Y.fee,
      nonce: q.toString(),
      created: e.now(),
      status: "signed",
      raw: Y.raw,
      txid: Y.txid
    };
    e.validate(Je), oe(Je);
    try {
      await e.chain.broadcast(Y.raw, Y.txid), oe({ ...Je, status: "pending" });
    } catch (tt) {
      throw oe({ ...Je, status: "unknown", note: tt.message }), tt;
    }
    return Y;
  }
  const ho = Id, jr = Ic;
  async function po(x, N, y) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (Ae("slots") || Ae("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const L = o.slot ?? 0;
    if (x === N || ![x, N].includes(L) || ![x, N].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const q = o.root ?? o.address, Y = x === 0 ? q : o.address, _e = N === 0 ? q : o.address, { balance: xe, nonce: Je } = await e.chain.account(Y);
    if (xe < y + jr + Tn) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const tt = await s.request("listening.signMove", { from: x, to: N, amount: y.toString(), fee: jr.toString(), nonce: Je.toString(), balance: xe.toString() }), yt = oi(tt.raw);
    if (tt.from !== Y || tt.to !== _e || tt.amount !== y.toString() || Er(yt.payload.recipient).value !== _e || String(yt.payload.amount) !== y.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const mt = {
      id: mf(),
      address: Y,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: _e,
      amount: tt.amount,
      fee: tt.fee,
      nonce: Je.toString(),
      created: e.now(),
      status: "signed",
      raw: tt.raw,
      txid: tt.txid
    };
    e.validate(mt), oe(mt);
    try {
      await e.chain.broadcast(tt.raw, tt.txid), oe({ ...mt, status: "pending" });
    } catch ($n) {
      throw oe({ ...mt, status: "unknown", note: $n.message }), $n;
    }
    return Ue({ txid: tt.txid, amount: tt.amount, at: e.now() }, _e), _e === q && q !== o.address ? u = null : a = -1 / 0, tt;
  }
  let hr = !1;
  const rs = /* @__PURE__ */ new Map(), As = (x) => ee("float", x);
  async function bc() {
    if (hr || (o == null ? void 0 : o.state) !== "unlocked" || !fe() || Ae("move") || Ae("rootLike") || !o.address) return;
    const x = o.address;
    if (e.store.get(As(x)) === "1") return;
    const N = We();
    if (!(N != null && N.player) || N.state !== "arrived") return;
    const y = Q();
    if (y === void 0 || i === void 0) return;
    if (!Le(y)) {
      e.store.set(As(x), "1");
      return;
    }
    if (ke(ae()) || os() || ot().length || i < ho * 4n + Tn + jr) return;
    const L = rs.get(x);
    if (!(L && (L.n >= 3 || e.now() - L.at < 5 * 6e4))) {
      hr = !0, rs.set(x, { n: ((L == null ? void 0 : L.n) ?? 0) + 1, at: e.now() });
      try {
        await po(o.slot ?? 0, 0, ho), e.store.set(As(x), "1");
      } catch (q) {
        console.warn("[radio] likes float not sent yet", q);
      } finally {
        hr = !1;
      }
    }
  }
  async function Sc(x) {
    if (Ye().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (Ae("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const N = await Fr().catch(() => null);
    if (!N)
      throw He = null, ze = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    ze = !1, i = N.balance;
    const y = { balance: N.balance, nonce: N.nonce };
    if (x === "excess") {
      const xe = Im(N.parts) ?? V();
      if (!xe) throw new Error("Choose where to send the excess first.");
      await vs({ mode: "excess", to: xe, linked: !1 }, y), He = null, jt("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const L = N.steps;
    if (!L.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!He && He.balance === N.balance && e.now() - He.at <= hn && He.steps.length === L.length && He.steps.every((xe, Je) => xe.to === L[Je].to && xe.mode === L[Je].mode && xe.send === L[Je].send))) {
      He = {
        at: e.now(),
        balance: N.balance,
        steps: L,
        parts: N.parts,
        plan: { state: "ready", steps: L.map((xe) => ({ to: xe.to, kind: xe.kind, send: xe.send.toString() })), kept: N.tooSmall, excess: Im(N.parts) }
      }, jt(L.length > 1 ? `This goes back in ${L.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const Y = L[0], _e = Y.to ?? V();
    if (!_e) throw new Error("Choose where to send the rest first.");
    if (Y.mode === "amount" && Ae("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await vs({ mode: Y.mode, to: _e, linked: !1, ...Y.mode === "amount" ? { amount: Y.send } : {} }, y), He = null, L.length === 1 ? (Se(!1), jt("Returned ✓ Paying is off.")) : jt(`Returned ✓ ${L.length - 1} more ${L.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function ar() {
    if (!(o != null && o.unproven)) return;
    const x = await kn();
    await x.request("listening.prove"), o = await Yn(x);
  }
  const vr = {
    forceRefresh: () => _r(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!e.main() && !(x !== null && !jn(x))) {
        if (x === ie()) return _r(!0);
        e.store.set(ye, x ?? ""), T = "", S = "", i = void 0, a = -1 / 0, u = null, await _r(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => xn("Check the listening wallet…", async () => {
      const x = await kn();
      if (Ae("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (Ye().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Bn(), await x.request("listening.forget"), i = void 0, o = await Yn(x), Se(!1), jt("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => xn("Waiting for your passkey…", async () => {
      const N = await kn(), y = !!(x != null && x.another) && !e.main() && !Ae("another");
      y && (o == null ? void 0 : o.state) === "unlocked" && await N.request("listening.lock"), await N.request("listening.unlock", { mode: "create", terms: St(), ...e.main() ? { main: e.main() } : {}, ...x != null && x.quick && !e.main() ? { quick: !0 } : {}, ...y ? { another: !0 } : {} }), o = await Yn(N), o.address && e.store.set(ee("created", o.address), "1"), Se(!0), jt(I() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await no();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Ii = e.now() + $i;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? xt() : it = null, e.changed();
    },
    giftSent: (x, N) => {
      !(o != null && o.address) || Qe() || (Ue({ txid: x, amount: N.toString(), at: e.now() }), a = -1 / 0, J = null, Pe && (Pe = { ...Pe, at: -1 / 0 }), jt("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (to(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (Ae("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await kn()).request("listening.bindSlot", { slot: x, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, N, y, L) => {
      Ue({ txid: y, amount: L.toString(), at: e.now() }, N), J = null, await vr.openAlbum(x), jt("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => xn("Opening…", async () => {
      if (to(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (Ae("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || l || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      Bn(), await s.request("listening.openSlot", { slot: x }), o = await Yn(s), i = void 0, a = -1 / 0, He = null, ze = !1;
      const N = o.root;
      N && x > 0 && e.store.set(ee("slot", N), String(x)), jt(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const N = () => xn("Waiting for your passkey…", async () => Po(await kn(), x));
      return de ? x ? Ae("cancel") ? (jt("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : Ei(async () => {
        (Br() === "locked" || Br() === "intro") && await N();
      }) : qt : N();
    },
    link: () => xn("Sign in your wallet…", async () => {
      to();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const N = (await e.links(x)).find((y) => y.listening === o.address);
      if (N)
        await s.request("listening.link", { main: x, issued: N.issued, mainSignature: N.mainSignature });
      else {
        const y = { main: x, listening: o.address, issued: e.now() }, L = await e.signWithMain(x, _L(y)), q = await s.request("listening.link", { main: x, issued: y.issued, mainSignature: L });
        await e.saveLink({ ...y, mainSignature: L, listeningSignature: q.listeningSignature }), re = -1 / 0;
      }
      jt("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await xn("One more passkey check…", ar), !(o != null && o.unproven)) : !0,
    deposit: () => xn("Approve the deposit in your wallet…", async () => {
      to(), await ar();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (Qe()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (Dt()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Mr(!0);
      const N = ff(i ?? 0n);
      if (N <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      F = await e.deposit(x, o.address, N), F && Ue({ txid: F, amount: N.toString(), at: e.now() }), jt("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => xn("Approve the top-up in your wallet…", async () => {
      to(), await ar();
      const x = e.main(), N = ae();
      if (!x || !N) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (ke(N)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const y = await e.chain.balance(N);
      fe() ? u = { for: N, value: y, at: e.now() } : (i = y, a = e.now());
      const L = ff(y);
      if (L <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const q = await e.deposit(x, N, L);
      q && Ue({ txid: q, amount: L.toString(), at: e.now() }, N), jt("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => xn("Adding plays…", async () => {
      if (to(), !fe()) throw new Error("Open the album you want to add plays to first.");
      if (!wu.includes(x)) throw new Error("Choose one of the amounts offered.");
      const N = xT(x, nt());
      if (f || l || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (ot().length || Qe()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await po(0, o.slot ?? 0, N), jt("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => xn("Confirm in the listening wallet…", async () => {
      if (!ba()) throw new Error("Connect your wallet first.");
      await no(), await s.request("listening.approveSession", St()), Se(!0), jt("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => xn("Clearing…", async () => {
      for (const x of ht())
        await e.chain.transaction(x.txid) || oe({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      jt("Cleared ✓");
    }),
    switchOff: () => xn("Switching off…", async () => {
      Bn(), await (s == null ? void 0 : s.request("listening.stop")), Se(!1), jt("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => xn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await kn(), N = await x.request("listening.backup");
      o = await Yn(x);
      const y = o.root ?? o.address;
      N != null && N.proof && y && e.backups && await e.backups.save(N.proof).then(() => e.store.set(_o(y), "1"), () => {
      }), jt("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, N) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (Ae("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await kn()).request("listening.signShelf", { action: x, ...N ? { release: N } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, N, y) => {
      var q, Y;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (Ae("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (y.plays && y.plays !== "0" && Ae("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const L = N ?? {};
      if (((q = L.notes) != null && q.liner || (Y = L.songNotes) != null && Y.length || L.humanMade) && Ae("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", T = "", e.changed();
      try {
        return await (await kn()).request("listening.signEdition", { mode: x, content: N, terms: y });
      } finally {
        d = null, e.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (x, N, y) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (Ae("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", T = "", e.changed();
      try {
        return await (await kn()).request("listening.signEditionStatement", { kind: x, content: N, ...y !== void 0 ? { note: y } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign for the wallets under the player (claude/listener-umbrella-plan.md). */
    canListener: () => (o == null ? void 0 : o.state) === "unlocked" && !Ae("listener"),
    /** The player's side of a statement about a Stacks wallet under it. Shown in the box first; moves nothing. */
    signListener: async (x, N, y, L) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (Ae("listener")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", T = "", e.changed();
      try {
        return await (await kn()).request("listening.signListener", { action: x, wallet: N, ...y ? { name: y } : {}, ...L !== void 0 ? { issued: L } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign an album made from the wallets under the player (stage 3). */
    canCompile: () => (o == null ? void 0 : o.state) === "unlocked" && !Ae("compilation"),
    /** An album made from songs the wallets under this player hold, signed by the player. Shown in the box first. */
    signCompilation: async (x, N) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (Ae("compilation")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", T = "", e.changed();
      try {
        return await (await kn()).request("listening.signCompilation", { definition: x, ...N ? { wallets: N } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own signed read of the wallets under it (no panel). */
    listenerRead: async () => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (Ae("listener")) throw new Error("The listening wallet box needs an update first.");
      return (await kn()).request("listening.listenerRead");
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      It = null, await $e(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => xn("Confirm in the listening wallet…", async () => {
      var Je, tt, yt, mt;
      const N = et();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !N) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (Ae("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (te(N)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || l || g || ot().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await no();
      const y = await e.awardNote(N, x), { balance: L, nonce: q } = await e.chain.account(N);
      if (L < La) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const _e = await (await kn()).request("listening.signAward", {
        cls: y.cls,
        number: y.number,
        plays: y.plays,
        record: y.record,
        signature: y.signature,
        fee: La.toString(),
        nonce: q.toString(),
        balance: L.toString()
      }), xe = oi(_e.raw);
      if (_e.hero !== N || _e.number !== y.number || ((tt = (Je = xe.payload) == null ? void 0 : Je.functionName) == null ? void 0 : tt.content) !== "claim" || ((mt = (yt = xe.payload) == null ? void 0 : yt.contractName) == null ? void 0 : mt.content) !== oT.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(_e.raw, _e.txid), e.store.set(Sn(N), JSON.stringify({ txid: _e.txid, at: e.now() })), a = -1 / 0, Pe && (Pe = { ...Pe, at: -1 / 0 }), jt("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => xn("Confirm in the listening wallet…", async () => {
      var tt, yt, mt;
      const N = et(), y = Ve();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !N) throw new Error("Unlock your player first.");
      if ((y == null ? void 0 : y.state) !== "claimed" || y.inscription === void 0) throw new Error("There is no record to send yet.");
      if (y.holds === !1) throw new Error("This record has already been sent.");
      if (y.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (G(N)) throw new Error("Your record is already on its way.");
      const L = x.trim();
      if (!jn(L)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (L === N) throw new Error("That is your player itself. Enter the address to send it to.");
      if (Ae("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || l || g || ot().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await no();
      const { balance: q, nonce: Y } = await e.chain.account(N);
      if (q < La) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const xe = await (await kn()).request("listening.signSendRecord", { inscription: y.inscription, recipient: L, fee: La.toString(), nonce: Y.toString(), balance: q.toString() }), Je = oi(xe.raw);
      if (xe.from !== N || xe.recipient !== L || xe.inscription !== y.inscription || ((yt = (tt = Je.payload) == null ? void 0 : tt.functionName) == null ? void 0 : yt.content) !== "transfer" || Er((mt = Je.payload.functionArgs) == null ? void 0 : mt[2]).value !== L)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(xe.raw, xe.txid), e.store.set(v(N), JSON.stringify({ txid: xe.txid, at: e.now() })), a = -1 / 0, Pe && (Pe = { ...Pe, at: -1 / 0 }), jt("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (x, N) => xn("Confirm in the listening wallet…", async () => {
      var yt, mt, $n, Kn;
      const y = et();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(x) || x < 0) throw new Error("That cannot be sent.");
      if (Z(y)[String(x)]) throw new Error("That is already on its way.");
      const L = String(N ?? "").trim();
      if (!jn(L)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (L === y) throw new Error("That is your player itself. Enter the address to send it to.");
      if (Ae("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (f || l || g || ot().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await no();
      const { balance: q, nonce: Y } = await e.chain.account(y);
      if (q < La) throw new Error("Your player needs a little STX for the network fee.");
      const xe = await (await kn()).request("listening.signSendRecord", { inscription: x, recipient: L, fee: La.toString(), nonce: Y.toString(), balance: q.toString() }), Je = oi(xe.raw);
      if (xe.from !== y || xe.recipient !== L || xe.inscription !== x || ((mt = (yt = Je.payload) == null ? void 0 : yt.functionName) == null ? void 0 : mt.content) !== "transfer" || Er(($n = Je.payload.functionArgs) == null ? void 0 : $n[0]).value !== String(x) || Er((Kn = Je.payload.functionArgs) == null ? void 0 : Kn[2]).value !== L)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(xe.raw, xe.txid), e.store.set(ce(y), JSON.stringify({ ...Z(y), [String(x)]: { txid: xe.txid, at: e.now(), to: L } }));
      const tt = Ve();
      (tt == null ? void 0 : tt.state) === "claimed" && tt.inscription === x && (e.store.set(v(y), JSON.stringify({ txid: xe.txid, at: e.now() })), Pe && (Pe = { ...Pe, at: -1 / 0 })), a = -1 / 0, jt(`#${x} sent ✓ It arrives in a minute or two.`);
    }),
    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("My player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (x, N) => {
      var Y, _e;
      const y = et();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first (under You).");
      if (Ae("payFromPlayer")) throw new Error("The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      if (f || l || g || ot().length) throw new Error("A payment is still confirming. Buy as soon as it has.");
      if (x.shares && Ae("perSong")) throw new Error("The listening wallet box needs an update before your player can buy this album. Try again shortly, or pay from a Stacks wallet.");
      const L = BigInt(x.amount), q = x.shares ? Am(mu(x.shares, x.memo).length) : x.split ? yf : gf;
      d = "Confirm in the listening wallet…", T = "", e.changed();
      try {
        await no();
        const { balance: xe, nonce: Je } = await e.chain.account(y);
        if (xe < L + q) {
          const cr = (Ho) => ao(Ho).replace(/\.?0+$/, "");
          throw new Error(`Your player has ${cr(xe)} STX: this costs ${cr(L)} STX plus a ${cr(q)} STX network fee. Add plays under You, or pay from a Stacks wallet.`);
        }
        const yt = await (await kn()).request("listening.signPurchase", {
          order: x.order,
          ...N ? { title: N } : {},
          to: x.to,
          amount: x.amount,
          memo: x.memo,
          ...x.shares ? { shares: x.shares } : x.split ? { split: x.split } : {},
          fee: q.toString(),
          nonce: Je.toString(),
          balance: xe.toString()
        }), mt = oi(yt.raw), $n = yt.from === y && yt.to === x.to && yt.amount === x.amount, Kn = (cr) => {
          var Ho, ka, bo;
          return ((ka = (Ho = mt.payload) == null ? void 0 : Ho.functionName) == null ? void 0 : ka.content) === "send-many" && `${li(mt.payload.contractAddress)}.${(bo = mt.payload.contractName) == null ? void 0 : bo.content}` === cr;
        }, wo = () => {
          try {
            const cr = Er(mt.payload.functionArgs[0]).value, Ho = mu(x.shares, x.memo), ka = (bo) => new TextDecoder().decode(Uint8Array.from((bo.replace(/^0x/, "").match(/../g) ?? []).map(($s) => parseInt($s, 16))));
            return cr.length === Ho.length && Ho.every((bo, $s) => cr[$s].value.to.value === bo.to && String(cr[$s].value.ustx.value) === bo.ustx.toString() && ka(String(cr[$s].value.memo.value)) === bo.memo);
          } catch {
            return !1;
          }
        }, Li = x.shares ? Kn(x.shares.contract) && wo() : x.split ? Kn(x.split.contract) : Er((Y = mt.payload) == null ? void 0 : Y.recipient).value === x.to && String((_e = mt.payload) == null ? void 0 : _e.amount) === x.amount;
        if (!$n || !Li) throw new Error("The signed payment does not match the order. Nothing was paid.");
        return await e.chain.broadcast(yt.raw, yt.txid), a = -1 / 0, yt.txid;
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: () => Q(),
    canPayFromPlayer: () => (o == null ? void 0 : o.state) === "unlocked" && !!et() && !Ae("payFromPlayer"),
    /** The network fee for paying an order from the player: plain, split (plays included), or per song (more parts). */
    purchaseFee: (x) => typeof x == "boolean" ? x ? yf : gf : x.shares ? Am(mu(x.shares, x.memo ?? "").length) : x.split ? yf : gf,
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const x = et();
      return x ? Z(x) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (x, N, y = {}) => {
      var Y;
      const L = et();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !L) throw new Error("Unlock your player first.");
      if (Ae("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const q = String(N ?? "").trim();
      if (!jn(q)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (q === L) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", T = "", e.changed();
      try {
        const xe = await (await kn()).request("listening.signGive", { release: x, to: q, ...y });
        if (((Y = xe == null ? void 0 : xe.request) == null ? void 0 : Y.release) !== x || xe.request.to !== q || xe.request.from !== L) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return xe;
      } finally {
        d = null, e.changed();
      }
    },
    lock: () => xn("Locking…", async () => {
      Bn(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, jt("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const N = String(x ?? "").trim();
      if (!(o != null && o.address)) return jt("", "Unlock the listening wallet first.");
      if (!jn(N)) return jt("", "Enter a standard mainnet address (it starts with SP).");
      if (N === o.address) return jt("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(se(o.address), N), jt("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(se(o.address), ""), e.changed();
    },
    returnFunds: (x) => xn("Check the return in the listening wallet…", async () => {
      if (!ba()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (No()) return Sc(x);
      const N = me();
      if (!N) throw new Error(I() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (N.kind !== "linked" && Ae("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (Ye().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await vs({ mode: x, to: N.to, linked: N.kind === "linked" }), x === "all" && Se(!1), jt(x === "all" ? N.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, wn = [], pr = 10, $i = 30 * 6e4;
  let go = !1, Ii = 0;
  const yo = (x) => e.now() < Ii && (x === "intro" || x === "locked" || x === "link" || x === "fund" && D()), os = () => f || !!d || l || g, Bn = () => {
    wn.length && (wn.length = 0, e.changed());
  };
  async function Ci(x) {
    if (!wn.some((N) => N.id === x.id) && !U().some((N) => N.id === x.id) && (wn.push({ ...x, at: e.now() }), wn.length > pr && wn.shift()), os() || Ye().length) {
      const N = wn.length;
      S = `Queued ${N === 1 ? "this song" : N + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await mo();
  }
  async function mo() {
    if (!go) {
      go = !0;
      try {
        for (; wn.length; ) {
          for (; wn.length && e.now() - wn[0].at > $i; ) wn.shift();
          if (!wn.length || os() || await xa(wn[0]) === "wait") return;
          wn.shift();
        }
      } finally {
        go = !1, e.changed();
      }
    }
  }
  async function xa(x) {
    var N;
    f = !0;
    try {
      await _r();
      const y = Br();
      if (y === "loading" || yo(y)) return "wait";
      if (y !== "ready" || !Ee() || !(o != null && o.session) || o.session.playsLeft < 1 || !P) return "done";
      const L = kt();
      if (L ? U(ae()).some((mt) => Ta.includes(mt.status)) : Ye().length) return "wait";
      C || (await e.chain.verify(), C = !0);
      const q = L ? ae() : o.address, { balance: Y, nonce: _e } = await e.chain.account(q);
      L ? u = { for: q, value: Y, at: e.now() } : (i = Y, a = e.now());
      const xe = await e.chain.owner(pf, x.song);
      if (xe === q || xe === o.address || xe === A()) return "done";
      const Je = await s.request("listening.signPlay", {
        core: pf,
        song: x.song,
        receipt: x.id,
        fee: nt().toString(),
        nonce: _e.toString(),
        balance: Y.toString(),
        ...L ? { from: "root" } : {}
      }), tt = {
        id: x.id,
        address: q,
        kind: "play",
        core: pf,
        song: x.song,
        recipient: xe,
        amount: "50",
        fee: nt().toString(),
        nonce: _e.toString(),
        created: e.now(),
        status: "signed",
        raw: Je.raw,
        txid: Je.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(tt), oe(tt);
      const yt = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await e.chain.broadcast(Je.raw, Je.txid), oe({ ...tt, status: "pending" }), S = `♪ Paid ${yt}${L ? " from your main credits" : ""}`, T = "";
      } catch (mt) {
        oe({ ...tt, status: Na(mt) ? "failed" : "unknown", note: mt.message, ...Na(mt) ? { raw: void 0 } : {} }), T = mt.message;
      }
      return o = await Yn(s), "done";
    } catch (y) {
      const L = y instanceof Error ? y.message : "payment unavailable";
      return (N = We()) != null && N.player ? (S = "Payment is taking a moment: " + L, "wait") : (S = "This song played free: " + L, "done");
    } finally {
      f = !1, e.changed();
    }
  }
  function Es(x) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Br()) || Ae("like") ? !1 : (er(x), !0);
  }
  async function er(x) {
    const N = x.title ? `“${x.title}”` : `song #${x.song}`, y = (Kn) => {
      var wo;
      T = Kn, S = "";
      try {
        (wo = e.likeFailed) == null || wo.call(e, x.song);
      } catch {
      }
      e.changed();
    }, L = fe(), q = Br(), Y = A(), _e = L && (q === "fund" || q === "over") ? "ready" : q, xe = I() ? ae() : Y;
    if (_e === "locked") {
      b = { ...x, at: e.now() }, jt(`Unlock to like ${N}. It sends straight after.`);
      return;
    }
    if (_e === "wrong-wallet") return y(Mo());
    if (_e === "link") return y("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (I() && Ae("standalone")) return y("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (_e === "fund") return y("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (_e === "over") return y("Return the excess first: the listening wallet holds more than 1 STX.");
    if (L) {
      await j(!0);
      const Kn = Q();
      if (Le(Kn))
        return e.changed(), y(qu);
    }
    if (_e !== "ready" || !xe) return y("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return y("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!P) return y("Pay-per-play is running in another tab. Like from that tab.");
    const Je = U(ae()).find((Kn) => Kn.kind === "like" && Kn.song === x.song);
    if (Je && Ta.includes(Je.status))
      return y(`Your last like for ${N} is still on its way. It can change again once it confirms.`);
    if (l) return y("One like at a time: your last one is still being sent.");
    if ((Je == null ? void 0 : Je.status) === "confirmed" && e.now() - (Je.confirmedAt ?? 0) < vT)
      return y(`Your like for ${N} has only just confirmed. Try again in a moment.`);
    let tt;
    g = !0;
    try {
      tt = e.likeState ? (await e.likeState(xe, x.song)).by : x.likedBy ?? [];
    } catch {
      tt = x.likedBy;
    } finally {
      g = !1;
    }
    if (!tt) return y(`Could not check ${N} right now. Try the heart again.`);
    const yt = ae(), $n = ((Je == null ? void 0 : Je.status) === "confirmed" && typeof Je.liked == "boolean" && e.now() - (Je.confirmedAt ?? Je.created) < 5 * 6e4 ? Je.liked : void 0) ?? tt.includes(yt);
    if (!$n && tt.some((Kn) => Kn !== yt)) return y(I() ? `${N} was liked from another wallet of yours. Unlike it there.` : `${N} was liked from your main wallet${tt.includes(Y) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await ss({ song: x.song, liked: !$n, title: x.title, artist: x.artist });
  }
  async function ss(x) {
    var L, q, Y;
    if (l) {
      jt("Still sending your last like. Try again in a moment.");
      return;
    }
    l = !0;
    const N = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, y = e.wait ?? ((_e) => new Promise((xe) => setTimeout(xe, _e)));
    try {
      jt(`${x.liked ? "Liking" : "Unliking"} ${N}…`);
      const _e = e.now() + 12e4;
      for (; f || (fe() ? U(ae()).some(($n) => Ta.includes($n.status)) : Ye().length); ) {
        if (e.now() > _e) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await y(5e3), await _r(!0);
      }
      if (!fe() && Br() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const xe = ae(), { balance: Je, nonce: tt } = await e.chain.account(xe);
      if (fe() ? u = { for: xe, value: Je, at: e.now() } : (i = Je, a = e.now()), Le(Je)) throw new Error(qu);
      const yt = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: ge().toString(),
        nonce: tt.toString(),
        balance: Je.toString()
      }), mt = {
        id: mf(),
        address: xe,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: ge().toString(),
        nonce: tt.toString(),
        created: e.now(),
        status: "signed",
        raw: yt.raw,
        txid: yt.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(mt), oe(mt);
      try {
        await e.chain.broadcast(yt.raw, yt.txid), oe({ ...mt, status: "pending" }), S = `${x.liked ? "♥ Liked" : "Unliked"} ${N}`, T = "";
        try {
          (L = e.likeSent) == null || L.call(e, x.song, x.liked);
        } catch {
        }
      } catch ($n) {
        if (oe({ ...mt, status: Na($n) ? "failed" : "unknown", note: $n.message, ...Na($n) ? { raw: void 0 } : {} }), T = $n.message, Na($n)) try {
          (q = e.likeFailed) == null || q.call(e, x.song);
        } catch {
        }
      }
      o = await Yn(s);
    } catch (_e) {
      T = "Like not sent: " + (_e instanceof Error ? _e.message : "the listening wallet is unavailable");
      try {
        (Y = e.likeFailed) == null || Y.call(e, x.song);
      } catch {
      }
    } finally {
      l = !1, e.changed(), mo();
    }
  }
  return { snapshot: ma, refresh: _r, onListened: Ci, heart: Es, toggleLike: er, ...vr };
}
const I2 = ["Connect", "Passkey", "Link & fund", "Listen"], C2 = ["Passkey", "Add 1 STX", "Listen"], Gh = (e) => e ? C2 : I2;
function ET(e) {
  if (e.solo) return $T(e);
  const t = I2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
  switch (e.step) {
    case "off":
    case "loading":
      return null;
    case "elsewhere":
      return n(0, "open the pay-per-play radio");
    case "connect":
      return n(0, "connect your wallet above");
    case "not-invited":
      return n(0, "this wallet is not in the test yet", !0);
    case "wrong-wallet":
      return n(0, "connect the wallet this listening wallet belongs to", !0);
    case "unsupported":
      return n(1, "this browser cannot make a passkey wallet", !0);
    case "intro":
      return n(1, "create your passkey listening wallet");
    case "locked":
      return n(1, "unlock your passkey listening wallet");
    case "link":
      return n(2, "link to your main wallet");
    case "fund":
      return n(2, e.depositPending ? "funds on their way: nothing to do" : "add up to 1 STX");
    case "over":
      return n(2, "over 1 STX: return the excess", !0);
    case "ready": {
      if (!e.payingOn || !e.session || e.session.playsLeft < 1) return n(3, "switch paying on");
      const r = e.entries.filter((s) => s.kind === "play");
      return r.some((s) => s.status === "confirmed") ? n(t, "Paid plays are taking place") : r.some((s) => ["signed", "pending", "unknown"].includes(s.status)) ? n(3, "first paid play sent, confirming") : n(3, "listen to a song for 30 seconds");
    }
    default:
      return null;
  }
}
function $T(e) {
  const t = C2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
  switch (e.step) {
    case "off":
    case "loading":
      return null;
    case "elsewhere":
      return n(0, "open the pay-per-play radio");
    case "unsupported":
      return n(0, "this browser cannot make a passkey wallet", !0);
    case "intro":
      return n(0, "create your passkey listening wallet");
    case "locked":
      return n(0, "unlock your passkey listening wallet");
    case "fund":
      return n(1, e.depositPending ? "your funds are on their way: nothing to do" : "add 1 STX: anyone can send it to your address");
    case "over":
      return n(1, "over 1 STX: return the excess", !0);
    case "ready": {
      if (!e.payingOn || !e.session || e.session.playsLeft < 1) return n(2, "switch paying on");
      const r = e.entries.filter((s) => s.kind === "play");
      return r.some((s) => s.status === "confirmed") ? n(t, "Paid plays are taking place") : r.some((s) => ["signed", "pending", "unknown"].includes(s.status)) ? n(2, "first paid play sent, confirming") : n(2, "listen to a song for 30 seconds");
    }
    default:
      return null;
  }
}
function IT(e, t) {
  return !t || t.at >= Gh(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const CT = (e) => e && typeof e.player == "string" && Number.isSafeInteger(e.at) && typeof e.signature == "string" ? { player: e.player, at: e.at, signature: e.signature } : null, LT = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function Cm(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !LT(r.id)));
}
const TT = {}, NT = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, BT = (e) => {
  const t = TT;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, MT = (e) => `/hiro/${e}`, _T = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, L2 = (e) => {
  const t = BT(e);
  if (t)
    return [_T(t)];
  const n = NT[e];
  return typeof window < "u" ? [`${window.location.origin}${MT(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, PT = {}, Lm = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, HT = "xtrata.log.enabled", OT = "xtrata.log.level", UT = "xtrata.log.tags", DT = "xtrata.log.dedupe", ql = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, FT = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, jT = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, RT = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, zT = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, VT = () => {
  const e = PT ?? {}, t = ql(HT) ?? e.VITE_LOG_ENABLED, n = ql(OT) ?? e.VITE_LOG_LEVEL, r = ql(UT) ?? e.VITE_LOG_TAGS, s = ql(DT) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: FT(t),
    level: jT(n) ?? "warn",
    tags: zT(r),
    dedupe: RT(s)
  };
}, XT = (e, t, n) => !e.enabled || Lm[n] < Lm[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), T2 = (e, t, n, r) => {
  const s = VT();
  if (!XT(s, t, e) || KT(s.dedupe, e, t, n))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, Lc = /* @__PURE__ */ new Set();
let Tm = null;
const GT = 800, qT = (e) => e.replace(/\s+/g, " ").trim(), YT = (e, t, n, r) => [
  `level:${e}`,
  `tag:${t}`,
  `msg:${qT(n)}`
].join("|"), KT = (e, t, n, r, s) => {
  if (Tm !== e && (Lc.clear(), Tm = e), !e || t === "debug")
    return !1;
  const o = YT(t, n, r);
  return Lc.has(o) ? !0 : (Lc.add(o), Lc.size > GT && Lc.clear(), !1);
}, qh = (e, t, n) => T2("debug", e, t, n), Nm = (e, t, n) => T2("warn", e, t, n), b0 = {}, WT = "https://explorer.hiro.so", JT = {
  mainnet: ["https://api.bnsv2.com"],
  testnet: ["https://api.bnsv2.com/testnet"]
}, ZT = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, QT = (e) => {
  const t = b0;
  return e === "testnet" ? t.VITE_STACKS_EXPLORER_BASE_TESTNET || t.VITE_STACKS_EXPLORER_BASE : t.VITE_STACKS_EXPLORER_BASE_MAINNET || t.VITE_STACKS_EXPLORER_BASE;
}, eN = (e) => {
  const t = b0;
  return e === "testnet" ? t.VITE_BNSV2_API_BASE_TESTNET || t.VITE_BNSV2_API_BASE : t.VITE_BNSV2_API_BASE_MAINNET || t.VITE_BNSV2_API_BASE;
}, tN = () => "/explorer", nN = (e) => `/bnsv2/${e}`, N2 = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, rN = (e) => {
  const t = QT(e);
  return t ? [N2(t)] : typeof window < "u" ? [`${window.location.origin}${tN()}`] : [WT];
}, oN = (e) => {
  const t = b0, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : ZT[e];
}, sN = (e) => {
  const t = eN(e);
  if (t)
    return [N2(t)];
  const n = JT[e];
  if (typeof window < "u") {
    const r = `${window.location.origin}${nN(e)}`;
    return [r, ...n.filter((s) => s !== r)];
  }
  return n;
}, iN = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, aN = "v5", cN = (e) => e.trim().toLowerCase(), B2 = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return iN.test(n) ? n : null;
}, lN = (e) => `xtrata.bns.${aN}.${e.network}.${e.kind}.${cN(
  e.value
)}`, uN = (e) => e.replace(/\/+$/, ""), dN = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), Bm = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.startsWith("0x") ? e.slice(2) : e;
  if (!t || t.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(t))
    return null;
  let n = "";
  for (let r = 0; r < t.length; r += 2) {
    const s = Number.parseInt(t.slice(r, r + 2), 16);
    if (s < 32 || s > 126)
      return null;
    n += String.fromCharCode(s);
  }
  return n;
}, Ba = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, fN = (e) => {
  var u, d;
  let t;
  try {
    t = Er(yC(e));
  } catch {
    return null;
  }
  const n = Ba(t);
  if (!n || n.success === !1)
    return null;
  const r = Ba(n.value), s = Ba(r == null ? void 0 : r.value), o = Ba(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Bm((u = Ba(o.name)) == null ? void 0 : u.value), a = Bm((d = Ba(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : B2(`${i}.${a}`);
}, hN = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${uN(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [t2(HS(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : fN(o.result);
}, pN = async (e) => {
  const t = e.address.trim();
  if (!pi(t))
    return null;
  const n = oN(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of L2(e.network))
    try {
      return await hN({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return qh("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: dN(r)
  }), null;
}, gN = 2, wf = 2, yN = 400, mN = 1200, wN = 120, bN = 1e4, SN = 3, M2 = 1e4, xN = 6e4, Mm = 6 * 60 * 60 * 1e3, kN = (e) => new Promise((t) => {
  setTimeout(t, e);
}), yi = (e) => {
  if (!e)
    return "Unknown error";
  if (typeof e == "string")
    return e;
  if (e instanceof Error)
    return e.message || e.name || "Error";
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
};
class uc extends Error {
  constructor(n, r) {
    super(`BNS calls paused for ${n}ms`);
    Ni(this, "retryAfterMs");
    Ni(this, "scope");
    this.name = "BnsBackoffError", this.retryAfterMs = n, this.scope = r;
  }
}
const _2 = (e) => {
  const t = yi(e).toLowerCase();
  return t.includes("429") || t.includes("too many requests") || t.includes("rate limit");
}, vN = (e) => {
  const n = yi(e).match(/\((\d{3})\)/);
  if (!n)
    return null;
  const r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}, AN = (e) => {
  const t = yi(e).toLowerCase();
  return t.includes("failed to fetch") || t.includes("networkerror") || t.includes("timeout") || t.includes("cors") || t.includes("access-control-allow-origin");
}, P2 = (e) => {
  if (e instanceof uc || _2(e) || AN(e))
    return !0;
  const t = vN(e);
  return t !== null && t >= 500 && t < 600;
}, _m = /* @__PURE__ */ new Map(), EN = (e) => {
  var n;
  return ((n = e.split(":")[0]) == null ? void 0 : n.trim().toLowerCase()) || "default";
}, S0 = (e) => {
  const t = _m.get(e);
  if (t)
    return t;
  const n = {
    failureCount: 0,
    failureWindowStart: 0,
    backoffUntil: 0,
    backoffMs: M2
  };
  return _m.set(e, n), n;
}, Yh = (e) => Math.max(0, S0(e).backoffUntil - Date.now()), Pm = (e) => Yh(e) > 0, $N = (e) => {
  const t = S0(e);
  t.failureCount = 0, t.failureWindowStart = 0, t.backoffUntil = 0, t.backoffMs = M2;
}, IN = (e, t) => {
  if (!P2(t))
    return;
  const n = S0(e), r = Date.now();
  r - n.failureWindowStart > bN && (n.failureWindowStart = r, n.failureCount = 0), n.failureCount += 1, !(n.failureCount < SN) && (n.failureCount = 0, n.failureWindowStart = r, !(r < n.backoffUntil) && (n.backoffUntil = r + n.backoffMs, n.backoffMs = Math.min(
    xN,
    Math.floor(n.backoffMs * 1.6)
  )));
}, CN = (e, t, n) => {
  const r = t ? Math.max(n, mN) : n, s = Math.floor(Math.random() * wN);
  return r * Math.pow(2, e) + s;
};
let Yl = 0;
const Hm = [], LN = async (e) => new Promise((t, n) => {
  const r = () => {
    Yl += 1, e().then(t).catch(n).finally(() => {
      Yl = Math.max(0, Yl - 1);
      const s = Hm.shift();
      s && s();
    });
  };
  if (Yl < gN) {
    r();
    return;
  }
  Hm.push(r);
}), x0 = async (e) => {
  var r;
  const t = EN(e.context);
  if (Pm(t))
    throw new uc(Yh(t), t);
  let n = null;
  for (let s = 0; s <= wf; s += 1) {
    if ((r = e.signal) != null && r.aborted)
      throw new Error("BNS request aborted");
    try {
      const o = await LN(e.task);
      return $N(t), o;
    } catch (o) {
      n = o;
      const i = _2(o);
      if (IN(t, o), (i || s >= wf) && qh("bns", "BNS request failed", {
        context: e.context,
        scope: t,
        attempt: s,
        rateLimited: i,
        error: yi(o)
      }), s >= wf)
        break;
      const a = CN(s, i, yN);
      await kN(a);
    }
  }
  throw qh("bns", "BNS request exhausted retries", {
    context: e.context,
    scope: t,
    error: yi(n)
  }), n && P2(n) && Pm(t) ? new uc(Yh(t), t) : n instanceof Error ? n : new Error(yi(n));
}, Kl = "bnsv2-api", Om = "hiro-names-api", bf = "explorer-html", Um = /\/address\/([A-Z0-9]{40,64})(?:[?"'/<#]|$)/gi, Dm = /"(?:address|owner|owner_address|principal)"\s*:\s*"([A-Z0-9.]+)"/gi, Fm = /\b(S[PTMN][A-Z0-9]{38})\b/g, H2 = (e) => e.replace(/\/+$/, ""), zi = (e) => {
  const t = e.trim();
  if (!t)
    return null;
  const n = t.split(".")[0] ?? t;
  return pi(n) ? n : null;
}, TN = (e) => {
  const t = /* @__PURE__ */ new Set();
  Um.lastIndex = 0;
  let n = null;
  for (; (n = Um.exec(e)) !== null; ) {
    const o = zi(n[1] ?? "");
    o && t.add(o);
  }
  Dm.lastIndex = 0;
  let r = null;
  for (; (r = Dm.exec(e)) !== null; ) {
    const o = zi(r[1] ?? "");
    o && t.add(o);
  }
  Fm.lastIndex = 0;
  let s = null;
  for (; (s = Fm.exec(e)) !== null; ) {
    const o = zi(s[1] ?? "");
    o && t.add(o);
  }
  return Array.from(t.values())[0] ?? null;
}, Vc = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, O2 = (e) => {
  const t = Vc(e);
  if (!t)
    return null;
  const n = [
    t.address,
    t.owner,
    t.owner_address,
    t.principal
  ];
  for (const o of n) {
    if (typeof o != "string")
      continue;
    const i = zi(o);
    if (i)
      return i;
  }
  const r = (o) => {
    if (!o)
      return null;
    if (typeof o == "string") {
      const d = zi(o);
      if (d)
        return d;
      const f = o.trim();
      if (f.startsWith("{") && f.endsWith("}") || f.startsWith("[") && f.endsWith("]"))
        try {
          return r(JSON.parse(f));
        } catch {
          return null;
        }
      return null;
    }
    if (Array.isArray(o)) {
      for (const d of o) {
        const f = r(d);
        if (f)
          return f;
      }
      return null;
    }
    const i = Vc(o);
    if (!i)
      return null;
    const a = [
      i.owner,
      i.address,
      i.owner_address,
      i.principal,
      i.stx,
      i.stacks,
      i.stacks_address,
      i.stacksAddress
    ];
    for (const d of a) {
      if (typeof d != "string")
        continue;
      const f = zi(d);
      if (f)
        return f;
    }
    const u = i.addresses;
    if (Array.isArray(u))
      for (const d of u) {
        const f = Vc(d);
        if (!f || typeof f.address != "string")
          continue;
        const l = typeof f.network == "string" ? f.network.trim().toLowerCase() : "";
        if (l && l !== "stx" && l !== "stacks" && l !== "stacks-mainnet" && l !== "stacks-testnet")
          continue;
        const g = zi(
          f.address
        );
        if (g)
          return g;
      }
    return null;
  }, s = [
    t.zonefile,
    t.zonefile_json,
    t.zonefileJson,
    t.resolved_zonefile,
    t.resolvedZonefile,
    t.profile,
    t.data
  ];
  for (const o of s) {
    const i = r(o);
    if (i)
      return i;
  }
  return null;
}, U2 = async (e, t, n) => {
  const r = t.startsWith("/") ? t : `/${t}`, s = `${H2(e)}${r}`, o = await fetch(s, {
    method: "GET",
    headers: { accept: "application/json" },
    signal: n
  });
  if (o.status === 404)
    return { status: "not-found", json: null };
  if (!o.ok)
    throw new Error(`BNS API lookup failed (${o.status})`);
  return { status: "ok", json: await o.json() };
}, NN = async (e, t, n, r) => {
  const s = t.startsWith("/") ? t : `/${t}`, o = s.includes("?") ? "&" : "?", i = `${H2(e)}${s}${o}chain=${encodeURIComponent(
    n
  )}`, a = await fetch(i, {
    method: "GET",
    headers: { accept: "text/html,application/xhtml+xml" },
    signal: r
  });
  if (a.status === 404)
    return { status: "not-found", html: "" };
  if (!a.ok)
    throw new Error(`Explorer page lookup failed (${a.status})`);
  return { status: "ok", html: await a.text() };
}, bu = /* @__PURE__ */ new Map(), Sf = /* @__PURE__ */ new Map(), BN = (e) => {
  const t = Date.now(), n = bu.get(e);
  if (n) {
    if (t - n.updatedAt < Mm)
      return n;
    bu.delete(e);
  }
  if (typeof window > "u" || !window.localStorage)
    return null;
  try {
    const r = window.localStorage.getItem(e);
    if (!r)
      return null;
    const s = JSON.parse(r);
    return !s || typeof s.updatedAt != "number" ? null : t - s.updatedAt >= Mm ? (window.localStorage.removeItem(e), null) : (bu.set(e, s), s);
  } catch {
    return null;
  }
}, MN = (e, t) => {
  const n = { value: t, updatedAt: Date.now() };
  if (bu.set(e, n), !(typeof window > "u" || !window.localStorage))
    try {
      window.localStorage.setItem(e, JSON.stringify(n));
    } catch {
    }
}, _N = async (e, t) => {
  const n = Sf.get(e);
  if (n)
    return n;
  const r = t().finally(() => Sf.delete(e));
  return Sf.set(e, r), r;
}, PN = async (e) => {
  let t = null;
  const n = L2(e.network);
  for (const r of n)
    try {
      const s = await x0({
        task: () => U2(
          r,
          `/v1/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${Om}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = O2(s.json);
      if (!o)
        continue;
      return {
        name: e.name,
        address: o,
        source: Om
      };
    } catch (s) {
      if (t = s, s instanceof uc)
        break;
    }
  if (t)
    throw t;
  return null;
}, HN = async (e) => {
  let t = null;
  const n = sN(e.network);
  for (const r of n)
    try {
      const s = await x0({
        task: () => U2(
          r,
          `/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${Kl}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = Vc(s.json), i = Vc(o == null ? void 0 : o.data), a = i && typeof i.is_valid == "boolean" ? i.is_valid : !0, u = i && typeof i.revoked == "boolean" ? i.revoked : !1, d = o && typeof o.status == "string" ? o.status.trim().toLowerCase() : "";
      if (!a || u || d && d !== "active")
        return {
          name: e.name,
          address: null,
          source: Kl
        };
      const f = O2(s.json);
      return f ? {
        name: e.name,
        address: f,
        source: Kl
      } : {
        name: e.name,
        address: null,
        source: Kl
      };
    } catch (s) {
      if (t = s, s instanceof uc)
        break;
    }
  if (t)
    throw t;
  return null;
}, ON = async (e) => {
  let t = null, n = !1;
  const r = rN(e.network);
  for (const s of r)
    try {
      const o = await x0({
        task: () => NN(
          s,
          `/name/${encodeURIComponent(e.name)}`,
          e.network,
          e.signal
        ),
        context: `${bf}:name:${e.name}`,
        signal: e.signal
      });
      if (o.status === "not-found") {
        n = !0;
        continue;
      }
      const i = TN(o.html);
      if (!i) {
        n = !0;
        continue;
      }
      if (!pi(i)) {
        Nm("bns", "Explorer name resolved to non-Stacks address", {
          name: e.name,
          address: i,
          source: bf
        }), n = !0;
        continue;
      }
      return {
        name: e.name,
        address: i,
        source: bf
      };
    } catch (o) {
      if (t = o, o instanceof uc)
        break;
      continue;
    }
  if (t)
    throw Nm("bns", "Explorer name lookup failed", {
      name: e.name,
      error: yi(t)
    }), t;
  return n ? { name: e.name, address: null, source: null } : { name: e.name, address: null, source: null };
}, UN = async (e) => {
  const t = B2(e.name);
  if (!t)
    return { name: e.name.trim(), address: null, source: null };
  const n = lN({
    network: e.network,
    kind: "name",
    value: t
  }), r = BN(n);
  return r ? r.value : _N(n, async () => {
    let s = null, o = null, i = null;
    try {
      s = await HN({
        name: t,
        network: e.network,
        signal: e.signal
      });
    } catch (a) {
      o = a;
    }
    if (!s)
      try {
        s = await PN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (a) {
        i = a;
      }
    if (!s)
      try {
        s = await ON({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (a) {
        throw o || i || a;
      }
    if (!s) {
      const a = o ?? i;
      throw a instanceof Error ? a : new Error(yi(a));
    }
    return MN(n, s), s;
  });
};
function DN(e, t, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (a, u) => {
    u.pending = !0, u.failedAt = void 0, Promise.resolve().then(() => e(a)).then((d) => {
      u.pending = !1, d && (u.name = d, t());
    }).catch(() => {
      u.pending = !1, u.failedAt = s();
    });
  };
  return {
    get(a) {
      if (!a) return null;
      let u = o.get(a);
      return u ? !u.pending && u.name === null && u.failedAt !== void 0 && s() - u.failedAt >= r && i(a, u) : (u = { name: null, pending: !1 }, o.set(a, u), i(a, u)), u.name;
    }
  };
}
const jm = Object.freeze({
  8: "melophonic",
  312: "Hundred Little Reasons",
  315: "melophonic",
  577: "Cicada",
  688: "Cicada",
  689: "Cicada",
  785: "Cicada",
  1050: "Cicada",
  1097: "Audionals",
  1099: "Audionals",
  1101: "Audionals",
  1105: "Audionals",
  1107: "Audionals",
  1117: "Cicada",
  1120: "Audionals",
  1122: "Hundred Little Reasons",
  2186: "Hundred Little Reasons",
  2187: "Hundred Little Reasons",
  2188: "Hundred Little Reasons",
  2189: "Hundred Little Reasons",
  2190: "Hundred Little Reasons",
  2753: "BotCupid",
  2755: "botcupid",
  2756: "botcupid",
  2830: "Xtrata Demo",
  2883: "Audionals - The Opera",
  2885: "Audionals - The Opera",
  2889: "Audionals - The Opera",
  2892: "Audionals - The Opera",
  2895: "Audionals - The Opera",
  2896: "Audionals - The Opera",
  2910: "Audionals - The Opera",
  2964: "3ai3",
  2971: "Audionals",
  2972: "Audionals",
  2978: "Audionals",
  2981: "Audionals",
  2985: "3ai3",
  3018: "3ai3",
  3020: "3ai3",
  3031: "3ai3",
  3032: "3ai3",
  3036: "3ai3"
}), Rm = Object.freeze({ 139: "melophonic" });
function zm(e, t = "") {
  const n = String(e);
  return Object.hasOwn(jm, n) ? jm[n] : Object.hasOwn(Rm, n) ? Rm[n] : t;
}
const Vm = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Xm(e, t = "") {
  return Object.hasOwn(Vm, String(e)) ? Vm[String(e)] : t;
}
const _c = FL, FN = "Create a prefunded Xtrata radio gift batch", jN = (e) => ({
  domain: fr({ name: Gt(m0), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: Gt(FN),
    creator: Gt(e.creator),
    count: Fn(e.count),
    amount: Fn(BigInt(e.amount)),
    label: Gt(e.label),
    issued: Fn(e.issued),
    ...e.player ? { player: Gt(e.player) } : {}
  })
}), D2 = (e, t, n = fo) => Tn + BigInt(e) * Gn(n) + (t ? Id : 0n), RN = (e, t = fo) => Number((y0 - Tn - (e ? Id : 0n)) / Gn(t)), F2 = (e, t) => BigInt(e) * (t + Vu);
function zN(e, t, n, r = fo) {
  const s = n ? Id : 0n, o = t > Tn + s ? t - Tn - s : 0n, i = Number(o / Gn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * zu,
    fees: BigInt(i) * r,
    reserve: Tn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: Vu,
    perCopy: t + Vu,
    total: F2(e, t)
  };
}
const VN = (e) => e >= m2 && e <= y0, XN = 90, Gm = [30, 90], GN = "Extend my prefunded Xtrata radio gift batches; no spending permission", qN = (e) => ({
  domain: fr({ name: Gt(m0), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: Gt(GN), creator: Gt(e.creator), batch: Gt(e.batch), days: Fn(e.days), issued: Fn(e.issued) })
}), Xc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Wl = (e) => typeof e == "string" && Xc.some((t) => t.id === e), Vi = (e) => Xc.find((t) => t.id === e), YN = (e) => Xc.find((t) => e >= t.min) ?? Xc[Xc.length - 1];
function KN(e, t = fo) {
  return YN(e <= Tn ? 0 : Number((e - Tn) / Gn(t)));
}
const j2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], WN = "1000 Players";
function k0(e = _c) {
  const t = [];
  for (const n of j2) {
    const r = D2(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${WN} ${String(i).padStart(2, "0")}`, amount: r, deposit: F2(o, r) });
    }
  }
  return t;
}
const v0 = (e = k0()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: j2.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), JN = 23 * 36e5, qm = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function ZN(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < JN ? "unpaid" : "todo";
}
function QN(e, t, n) {
  var a;
  const r = t.filter((u) => u.label === e.label && u.player === null && u.count === e.count && u.amount === e.amount.toString() && u.codes.length === e.count).map((u) => ({ b: u, state: ZN(u, n) })).filter((u) => u.state !== "todo").sort((u, d) => qm(d.state) - qm(u.state) || d.b.at - u.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Ym(e, t, n = k0()) {
  var d;
  const r = n.map((f) => QN(f, e, t)), s = [];
  for (const f of r)
    f.extras && s.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && s.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((f) => f.state === "live"), i = o ? r.flatMap((f) => f.batch.codes) : [], a = v0(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const u = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: u, codes: u ? i : [], problems: s };
}
function eB(e, t = k0()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = v0(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var l;
    const f = (l = n.tiers) == null ? void 0 : l.find((g) => g.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${Vi(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), u = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return u ? { ok: u, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: u, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Km = 1800, xf = /* @__PURE__ */ new Map();
async function Kh(e) {
  try {
    return await navigator.clipboard.writeText(e), !0;
  } catch {
  }
  try {
    const t = document.createElement("textarea");
    t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
    const n = document.execCommand("copy");
    return t.remove(), n;
  } catch {
    return !1;
  }
}
function tB(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const a = xf.get(e), u = !!a && a.until > Date.now();
    o.textContent = u ? a.label : t, o.classList.toggle("is-done", u && a.ok), o.classList.toggle("is-failed", u && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      xf.set(e, { ...a, until: Date.now() + Km });
      for (const u of document.querySelectorAll("button[data-feedback]"))
        u.dataset.feedback === e && (u.textContent = a.label, u.classList.remove("is-done", "is-failed", "is-pop"), u.offsetWidth, u.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        xf.delete(e), s();
      }, Km + 50);
    }
  }, o;
}
const Kr = (e, t, n, r, s) => tB(e, t, async () => await Kh(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Yu() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const Bi = "xtrata.radio.gift.incoming.v1", Wm = (e) => "xtrata.radio.gift.mine.v1:" + e, Jm = (e) => "xtrata.radio.gift.batches.v1:" + e, Xe = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Pn = (e, t, n = "") => {
  const r = Xe("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Tc = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, Hr = (e) => ao(e).replace(/\.?0+$/, "");
function nB(e) {
  let t = null;
  const n = (v) => [5e3, 1e4, 2e4, 3e4][v] ?? 6e4, r = (() => {
    try {
      const v = new URL(location.href), G = new URLSearchParams(v.hash.slice(1)).get("gift") ?? v.searchParams.get("gift");
      return G !== null && (v.searchParams.delete("gift"), history.replaceState(null, "", v.pathname + (v.search || ""))), xm(G) ? G : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const v = JSON.parse(e.store.get(Bi) || "null");
      return xm(v == null ? void 0 : v.code) ? v.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(Bi, JSON.stringify({ code: o, at: e.now() }));
    let v = 0;
    const G = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (ce) => {
      const Z = await ce.json().catch(() => ({}));
      if (ce.status === 404) {
        e.store.set(Bi, null), t = { ...t, error: (Z == null ? void 0 : Z.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!ce.ok) throw new Error("busy");
      const te = Z;
      t = { ...t, view: te, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(te.status) && e.store.set(Bi, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void G(), n(v++)));
    });
    G();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, a = () => {
    const v = t == null ? void 0 : t.view;
    return !(v != null && v.player) || !i() ? null : { player: v.player, from: l(v), plays: Cc(BigInt(v.amount)) };
  }, u = () => {
    const v = t == null ? void 0 : t.view;
    return !v || v.player || !i() ? null : { plays: Cc(BigInt(v.amount)), from: v.from ? e.who(v.from) : null };
  }, d = () => {
    const v = t == null ? void 0 : t.code;
    if (!v) return [];
    const G = `${location.origin}${location.pathname}#gift=${v}`;
    return [Kr("gift-pass-on", "Copy the link to pass on", () => G, "primary", e.changed)];
  }, f = () => {
    t = null, e.store.set(Bi, null), e.changed();
  }, l = (v) => v.from ? e.who(v.from) : v.label ? `Xtrata Radio · ${v.label}` : "Xtrata Radio";
  let g = {};
  const b = (v) => {
    if (g.box) return g.box;
    const G = Xe("div", "", "ppp-gift-check");
    g.box = G;
    const ce = () => {
      const Z = window.turnstile;
      !Z || g.rendered || (g.rendered = !0, Z.render(G, { sitekey: v, callback: (te) => {
        g.token = te, e.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) ce();
    else {
      const Z = document.createElement("script");
      Z.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", Z.async = !0, Z.onload = ce, document.head.append(Z);
    }
    return G;
  }, k = (v) => {
    queueMicrotask(() => void v());
  };
  let S;
  async function T(v) {
    var Z, te, $e, Ve, Fe, Te, lt, st, kt;
    if (!t || t.claiming || !v.listening) return;
    const G = !!((Z = t.view) != null && Z.player);
    if (G && !v.root) return;
    t.claiming = !0, t.error = void 0, (te = e.claiming) == null || te.call(e, !0), e.changed();
    const ce = async (Xt) => {
      const Ft = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: g.token, ...Xt })
      });
      return { res: Ft, r: await Ft.json().catch(() => ({})) };
    };
    try {
      let Xt = 0, Ft = v.listening, Ct;
      if (G) {
        const hn = Number(($e = await e.json("/radio/gift/slots?root=" + encodeURIComponent(v.root))) == null ? void 0 : $e.next);
        if (!Number.isSafeInteger(hn) || hn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Xt = hn;
        for (let No = 0; ; No++) {
          const Fr = await e.album.bind(Xt);
          if (Ft = Fr.address, Ct = await ce({ wallet: Ft, binding: Fr }), Ct.res.status === 409 && /just taken/.test(((Ve = Ct.r) == null ? void 0 : Ve.error) || "") && No < 5) {
            Xt += 1;
            continue;
          }
          break;
        }
      } else Ct = await ce({ wallet: Ft });
      const { res: mn, r: qn } = Ct;
      if (mn.status === 503 && /sending another gift/.test((qn == null ? void 0 : qn.error) || "")) {
        t.waiting = !0, (Fe = e.claiming) == null || Fe.call(e, !0), clearTimeout(S), S = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!mn.ok) {
        const hn = String((qn == null ? void 0 : qn.error) || "");
        if (mn.status === 404 || mn.status === 410 || mn.status === 409 && /already had a gift|brand-new|already have this album/.test(hn))
          throw e.store.set(Bi, null), new Error(hn || "This gift cannot be opened.");
        if (mn.status === 429 || mn.status === 403 || mn.status === 400 && !/wallet number/i.test(hn)) throw new Error(hn || `Could not open the gift (${mn.status}).`);
        const Fr = /topping up/.test(hn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(hn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(hn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Fr), { retry: !0, slow: /topping up|not paid for yet/.test(hn) });
      }
      t.done = !0, e.store.set(Bi, null), G ? await e.album.arrived(Xt, Ft, qn.txid, BigInt(qn.amount)) : e.giftSent(qn.txid, BigInt(qn.amount));
    } catch (Xt) {
      const Ft = Xt, Ct = Ft.name === "TypeError" || Ft.name === "AbortError" || Ft.name === "TimeoutError" || /wallet number/i.test(Ft.message);
      if (Ft.retry || Ct) {
        const mn = t.tries ?? 0;
        t.tries = mn + 1, t.retry = { text: Ft.retry ? Ft.message : "Still sending your gift… the network is slow, trying again." }, (Te = e.claiming) == null || Te.call(e, !0), clearTimeout(S), S = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, Ft.slow ? 6e4 : n(mn));
      } else
        t.error = Ft.message, (lt = e.claiming) == null || lt.call(e, !1);
      g.token = void 0;
      try {
        (kt = (st = window.turnstile) == null ? void 0 : st.reset) == null || kt.call(st, g.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let O = null;
  function F(v) {
    if (!v.listening || !v.depositPending || v.step !== "fund")
      return O = null, [];
    if (!O || O.wallet !== v.listening || e.now() - O.at > 3e4) {
      const ce = v.listening;
      O = { ...(O == null ? void 0 : O.wallet) === ce ? O : {}, wallet: ce, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(ce)).then((Z) => {
        var te, $e;
        (O == null ? void 0 : O.wallet) === ce && (O.state = (te = Z == null ? void 0 : Z.gift) == null ? void 0 : te.state, O.problem = (($e = Z == null ? void 0 : Z.gift) == null ? void 0 : $e.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(O.state === "sending" && O.problem)) return [];
    const G = Xe("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return G.title = `Network reply: ${O.problem}`, [G];
  }
  function E(v, G, ce = !1) {
    var Te, lt;
    const Z = G.player, te = BigInt(G.amount), $e = ce ? [] : [Xe("p", `🎁 ${l(G)} sent you “${Z.title}”${Z.subtitle ? ` by ${Z.subtitle}` : ""}: ${Ur(Z).length} ${Ur(Z).length === 1 ? "song" : "songs"} and ${Cc(te).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!v.root && ["fund", "ready", "over", "link"].includes(v.step))) {
      if (ce) return $e;
      if ($e.push(Xe("p", v.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : v.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), v.step === "intro") {
        const st = document.createElement("details");
        st.className = "ppp-how";
        const kt = document.createElement("summary");
        kt.textContent = "How does this work?", st.append(kt, Xe("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), $e.push(st);
      }
      return $e;
    }
    if (v.walletCannotAlbums)
      return $e.push(Xe("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), $e;
    const Fe = (lt = (Te = v.gate) == null ? void 0 : Te.gifts) == null ? void 0 : lt.turnstileSiteKey;
    return Fe && !g.token ? $e.push(Xe("p", "One quick check and it is yours:", "ppp-mute"), b(Fe)) : !t.claiming && !t.error && !t.waiting && !t.retry && k(() => T(v)), $e.push(...B(v, "Sending your album…")), $e;
  }
  function B(v, G) {
    const ce = [];
    return t.claiming || t.waiting ? ce.push(Xe("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : G, "ppp-cyan")) : t.retry && ce.push(Xe("p", t.retry.text, "ppp-warn"), Pn("Try now", () => {
      clearTimeout(S), t.retry = void 0, T(v);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? ce.push(Xe("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")) : t.error && ce.push(Xe("p", t.error, "ppp-bad"), Pn("Try again", () => {
      t.error = void 0, T(v);
    })), ce;
  }
  const M = (v) => {
    var G;
    return !!t && !t.done && !t.error && i() && !!v.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !v.linked && !v.creditedTo && (v.createdHere || v.brandNew || !!((G = t.view) != null && G.player)) && (v.balance ?? 0n) === 0n && !v.entries.length);
  };
  function H(v, G = {}) {
    var Ft, Ct, mn, qn;
    const ce = F(v);
    if (!t || ["off", "elsewhere"].includes(v.step)) return ce;
    const Z = t.view;
    if (t.error && !Z) return [Xe("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!Z) return [Xe("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return ce;
    if (Z.status === "claimed" || Z.status === "claiming") return [Xe("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(Z.status)) return [Xe("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (Z.status === "pending-deposit") return [Xe("p", `🎁 ${l(Z)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (Z.player) return [...E(v, Z, !!G.bare), ...ce];
    const te = !!v.listening && (!(v.createdHere || v.brandNew) || !!v.linked || !!v.creditedTo || (v.balance ?? 0n) > 0n || v.entries.length > 0), $e = te ? ((Ft = e.claimNew) == null ? void 0 : Ft.call(e, v)) ?? null : null, Ve = $e ? ((Ct = e.replaceOld) == null ? void 0 : Ct.call(e, v)) ?? null : null;
    if ($e && Ve)
      return [
        Xe("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Pn("Replace my old player", Ve, "primary"),
        Pn("Keep both players", $e, "quiet"),
        Pn("Not now", f, "quiet")
      ];
    if ($e)
      return [
        Xe("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Pn("Claim it as a new player", $e, "primary"),
        Pn("Not now", f, "quiet")
      ];
    if (te)
      return [Xe("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")];
    const Fe = BigInt(Z.amount), Te = Cc(Fe).toLocaleString(), lt = Xe(
      "p",
      `🎁 ${l(Z)} sent you ${Hr(Fe)} STX of on-chain music: about ${Te} paid plays.`,
      "ppp-gift"
    ), st = G.bare ? [] : [lt], kt = !!v.listening && (v.createdHere || v.brandNew) && !v.linked && !v.creditedTo && v.step === "fund" && (v.balance ?? 1n) === 0n && !v.depositPending && !v.entries.length, Xt = (qn = (mn = v.gate) == null ? void 0 : mn.gifts) == null ? void 0 : qn.turnstileSiteKey;
    return kt ? (Xt && !g.token ? st.push(Xe("p", "One quick check and it is yours:", "ppp-mute"), b(Xt)) : !t.claiming && !t.error && !t.waiting && !t.retry && k(() => T(v)), st.push(...B(v, "Sending your gift…"))) : v.step === "intro" ? G.bare || st.push(Xe("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : v.listening && v.linked ? st.push(Xe("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")) : v.listening && (v.balance ?? 0n) > 0n && st.push(Xe("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")), st;
  }
  async function re(v, G, ce) {
    var Z;
    try {
      const te = await e.json("/radio/gift/for?wallet=" + encodeURIComponent(v));
      if ((Z = te == null ? void 0 : te.gift) != null && Z.returnTo) return { ok: !0, funder: te.gift.returnTo, txId: te.gift.txid ?? void 0, amount: te.gift.amount, distinct: 1 };
    } catch {
      if (ce) return { ok: !1 };
    }
    return G();
  }
  const X = Xe("div", "", "ppp-gift-fold");
  let z = 250000n, w = "", $ = "";
  const W = (v) => {
    try {
      const G = JSON.parse(e.store.get(Wm(v)) || "[]");
      return Array.isArray(G) ? G : [];
    } catch {
      return [];
    }
  }, R = (v, G) => e.store.set(Wm(v), JSON.stringify(G.slice(0, 50)));
  async function ne(v) {
    const G = W(v);
    for (const ce of G)
      if (!(ce.view && ["claimed", "refunded", "expired"].includes(ce.view.status)))
        try {
          ce.view = !ce.view || ce.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: ce.id, ...ce.txid ? { txid: ce.txid } : {} }) }) : await e.json("/radio/gift?id=" + ce.id), ce.error = void 0;
        } catch (Z) {
          ce.error = Z.message;
        }
    R(v, G), e.changed();
  }
  async function J(v) {
    if (w) return;
    w = "Starting your gift…", $ = "", e.changed();
    let G = null;
    try {
      G = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: v, amount: z.toString() }) });
      const ce = W(v);
      ce.unshift({ id: G.id, code: G.code, amount: z.toString(), at: e.now() }), R(v, ce), w = "Approve the gift in your wallet…", e.changed();
      const Z = await e.pay(v, G.depositTo, BigInt(G.deposit), G.memo), te = W(v), $e = te.find((Ve) => Ve.id === G.id);
      $e && ($e.txid = Z, $e.view = { status: "pending-deposit", amount: z.toString(), source: "friend", from: v, label: "", expires: 0 }), R(v, te), $ = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", ne(v);
    } catch (ce) {
      $ = ce.message || "Not sent.";
    } finally {
      w = "", e.changed();
    }
  }
  const le = (v) => "xtrata.radio.gift.players.v1:" + v, He = (v) => {
    try {
      const G = JSON.parse(e.store.get(le(v)) || "[]");
      return Array.isArray(G) ? G.filter((ce) => ce && /^[0-9a-f]{16}$/.test(ce.id)) : [];
    } catch {
      return [];
    }
  };
  async function ze(v, G) {
    var ce;
    if (!w) {
      w = "Checking the player…", $ = "", e.changed();
      try {
        const Z = G.tracks.split(/[\s,]+/).filter(Boolean).map((st) => Number(st.replace(/^#/, ""))), te = (G.explicit ?? "").split(/[\s,]+/).map((st) => st.replace(/^#/, "")).filter(Boolean).map(Number), $e = w0({ title: G.title.trim(), subtitle: G.subtitle.trim(), tracks: Z, cover: (ce = G.cover) != null && ce.trim() ? Number(G.cover.trim().replace(/^#/, "")) : null, ...te.length ? { explicit: te } : {} });
        w = "Sign in your wallet…", e.changed();
        const Ve = { admin: v, hash: w2($e), issued: e.now() }, Fe = await e.sign(v, zL(Ve));
        w = "Making the player…", e.changed();
        const Te = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: $e, request: Ve, signature: Fe }) }), lt = He(v).filter((st) => st.id !== Te.id);
        lt.unshift({ id: Te.id, title: Te.title, tracks: Te.tracks }), e.store.set(le(v), JSON.stringify(lt.slice(0, 30))), $ = `${Te.existing ? "That player already exists" : "Player made"} ✓ “${Te.title}” · ${Te.tracks} songs. Pick it below for a batch.`;
      } catch (Z) {
        $ = Z.message || "Not made.";
      } finally {
        w = "", e.changed();
      }
    }
  }
  const C = (v, G) => DL(v || location.origin + "/radio.html", G), P = (v) => {
    try {
      const G = JSON.parse(e.store.get(Jm(v)) || "[]");
      return Array.isArray(G) ? G.filter((ce) => ce && /^[0-9a-f]{16}$/.test(ce.id) && Array.isArray(ce.codes)) : [];
    } catch {
      return [];
    }
  }, de = (v, G) => e.store.set(Jm(v), JSON.stringify([...G.filter((ce) => ce.codes.length), ...G.filter((ce) => !ce.codes.length)].slice(0, 80))), Ie = (v) => !!v.view && v.view.status === "live" && v.view.copies.waiting + v.view.copies.claiming + v.view.copies.refunding === 0, Ne = (v, G) => e.json(v, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(G) });
  let Ze = 0;
  async function qt(v) {
    const G = P(v);
    for (const Z of G)
      if (!Ie(Z))
        try {
          Z.view = !Z.view || Z.view.status === "pending-deposit" ? await Ne("/radio/gift/batch/confirm", { id: Z.id, ...Z.txid ? { txid: Z.txid } : {} }) : await e.json("/radio/gift/batch?id=" + Z.id), Z.error = void 0;
        } catch (te) {
          Z.error = te.message;
        }
    try {
      const Z = await e.json("/radio/gift/batches?creator=" + encodeURIComponent(v));
      for (const te of (Z == null ? void 0 : Z.batches) ?? []) {
        const $e = G.find((Ve) => Ve.id === te.id);
        if ($e) {
          $e.error || ($e.view = te);
          continue;
        }
        G.push({ id: te.id, codes: [], count: te.count, amount: te.amount, label: te.label, player: te.player, depositTo: "", deposit: te.deposit, memo: te.memo, at: 0, view: te });
      }
    } catch {
    }
    const ce = /* @__PURE__ */ new Map();
    for (const Z of P(v)) (!ce.has(Z.id) || Z.codes.length > ce.get(Z.id).codes.length) && ce.set(Z.id, Z);
    for (const Z of G) {
      const te = ce.get(Z.id);
      te ? ce.set(Z.id, { ...te, view: Z.view ?? te.view, error: Z.error, txid: te.txid ?? Z.txid, codes: te.codes.length >= Z.codes.length ? te.codes : Z.codes, depositTo: te.depositTo || Z.depositTo }) : ce.set(Z.id, Z);
    }
    de(v, [...ce.values()]), e.changed();
  }
  async function nt(v, G) {
    const ce = P(v).find((Z) => Z.id === G);
    if (!(!ce || !ce.depositTo || w)) {
      w = "Approve the payment in your wallet…", $ = "", e.changed();
      try {
        const Z = await e.pay(v, ce.depositTo, BigInt(ce.deposit), ce.memo), te = P(v), $e = te.find((Ve) => Ve.id === G);
        $e && ($e.txid = Z), de(v, te), $ = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", w = "", qt(v);
      } catch (Z) {
        $ = `${/cancel/i.test(Z.message) ? "Payment cancelled." : Z.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        w = "", e.changed();
      }
    }
  }
  async function Ae(v, G, ce, Z) {
    if (w) return;
    if (!G.ok) {
      $ = G.reason, e.changed();
      return;
    }
    w = "Sign in your wallet…", $ = "", e.changed();
    let te = null;
    try {
      const $e = { creator: v, count: G.count, amount: G.amount.toString(), label: ce, issued: e.now(), ...Z ? { player: Z } : {} }, Ve = await e.sign(v, jN($e));
      w = "Making your links…", e.changed(), te = await Ne("/radio/gift/batch", { request: $e, signature: Ve });
      const Fe = P(v);
      Fe.unshift({ id: te.id, codes: te.codes, count: G.count, amount: te.amount, label: ce, player: Z ?? null, depositTo: te.depositTo, deposit: te.deposit, memo: te.memo, at: e.now() }), de(v, Fe);
    } catch ($e) {
      $ = $e.message || "Not made.", w = "", e.changed();
      return;
    }
    w = "", e.changed(), await nt(v, te.id);
  }
  async function ee(v, G, ce) {
    if (!w) {
      w = "Sign in your wallet (nothing is spent)…", $ = "", e.changed();
      try {
        const Z = { creator: v, batch: G, days: ce, issued: e.now() }, te = await e.sign(v, qN(Z));
        w = "Extending…", e.changed();
        const $e = await Ne("/radio/gift/batch/extend", { request: Z, signature: te }), Ve = P(v);
        for (const Fe of ($e == null ? void 0 : $e.batches) ?? []) {
          const Te = Ve.find((lt) => lt.id === Fe.id);
          Te && (Te.view = Fe, Te.error = void 0);
        }
        de(v, Ve), $ = $e != null && $e.extended ? `Extended ✓ ${$e.extended === 1 ? "That batch has" : `${$e.extended} batches have`} ${ce} more days.` : "There was nothing live to extend.";
      } catch (Z) {
        $ = /cancel/i.test(Z.message || "") ? "Cancelled. Nothing changed." : Z.message || "Not extended.";
      } finally {
        w = "", e.changed();
      }
    }
  }
  const ye = (v) => Math.max(0, Math.ceil((v - e.now()) / 864e5));
  function ie(v, G) {
    const ce = G.filter(($e) => {
      var Ve;
      return ((Ve = $e.view) == null ? void 0 : Ve.status) === "live" && $e.view.copies.waiting > 0;
    });
    if (!ce.length) return null;
    const Z = Math.min(...ce.map(($e) => $e.view.expires)), te = Xe("p", "", "ppp-batch-extend");
    te.append(Xe("span", `${ce.length} live ${ce.length === 1 ? "batch" : "batches"} · the first runs out in ${ye(Z)} days. Extend ${ce.length === 1 ? "it" : "them all"}: `));
    for (const $e of Gm) {
      const Ve = Pn(`+${$e} days`, () => void ee(v, "all", $e), "tiny");
      Ve.disabled = !!w, te.append(Ve);
    }
    return te;
  }
  const A = () => U(!!fe.value, Q.value, ge.value);
  function U(v, G, ce) {
    const Z = G === "max" ? RN(v) : Number(G), te = D2(Z, v), $e = Number(ce);
    return !Number.isInteger($e) || $e < 1 || $e > _c ? { ok: !1, reason: `Make 1 to ${_c} copies at a time.`, album: v, plays: Z, amount: te, count: $e } : VN(te) ? { ok: !0, reason: "", album: v, plays: Z, amount: te, count: $e, bill: zN($e, te, v) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: v, plays: Z, amount: te, count: $e };
  }
  const oe = () => {
    var v;
    return ((v = e.batchDays) == null ? void 0 : v.call(e)) ?? XN;
  }, Ee = (v = A()) => {
    if (!v.ok) return v.reason;
    const G = v.bill;
    return `Each copy: ${v.plays.toLocaleString()} paid plays (${Hr(G.holders)} to song holders, ${Hr(G.fees)} network fees)${v.album ? `, ${Hr(G.float)} for the album’s likes` : ""}, ${Hr(G.reserve)} kept so a listener can return what is left, + ${Hr(G.sendFee)} to send it = ${Hr(G.perCopy)} STX. ${v.count} copies = ${Hr(G.total)} STX, paid now in one payment. Copies nobody claims within ${oe()} days come back to you, and you can extend that at any time.`;
  }, Se = (v, G) => G.codes.map((ce) => C(v, ce)), Ye = Xe("input");
  Ye.type = "range", Ye.min = String(m2), Ye.max = String(y0), Ye.step = "10000", Ye.value = String(z), Ye.setAttribute("aria-label", "Gift amount");
  const ot = Xe("p", "", "ppp-gift-amount"), Qe = Pn("", () => {
    const v = e.main();
    v && J(v);
  }, "primary"), ke = () => {
    ot.textContent = Ue(), Qe.textContent = `Gift ${Hr(z)} STX`;
  };
  Ye.oninput = () => {
    z = BigInt(Ye.value), ke();
  };
  const Ue = () => `${Hr(z)} STX · about ${Cc(z).toLocaleString()} paid plays · you pay ${Hr(z + Vu)} STX with the network fee`;
  ke();
  const it = Xe("input");
  it.maxLength = 60, it.placeholder = "Title, e.g. Proof of Sound", it.setAttribute("aria-label", "Player title");
  const xt = Xe("input");
  xt.maxLength = 80, xt.placeholder = "Artist (optional)", xt.setAttribute("aria-label", "Player subtitle");
  const Dt = Xe("textarea");
  Dt.rows = 3, Dt.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", Dt.setAttribute("aria-label", "Songs");
  const D = Xe("input");
  D.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", D.setAttribute("aria-label", "Explicit songs");
  const ae = Xe("input");
  ae.inputMode = "numeric", ae.placeholder = "Cover inscription number (optional), shown when the album loads", ae.setAttribute("aria-label", "Cover inscription");
  const fe = Xe("select");
  fe.setAttribute("aria-label", "Batch album");
  const Q = Xe("select");
  Q.setAttribute("aria-label", "Plays per copy");
  for (const v of [.../* @__PURE__ */ new Set([50, 100, 250, ...hf])].sort((G, ce) => G - ce)) Q.append(Tc(`${v.toLocaleString()} plays`, String(v)));
  Q.append(Tc("Max (1 STX)", "max")), Q.value = String(hf[0]);
  const ge = Xe("input");
  ge.type = "number", ge.min = "1", ge.max = String(_c), ge.value = "10", ge.setAttribute("aria-label", "Copies");
  const Le = Xe("input");
  Le.maxLength = 40, Le.placeholder = "Label, e.g. Opera launch", Le.setAttribute("aria-label", "Batch label");
  const ht = Xe("p", "", "ppp-mute"), be = () => {
    ht.textContent = Ee();
  };
  for (const v of [fe, Q, ge])
    v.oninput = be, v.onchange = be;
  be();
  let I = null, _ = 0;
  async function se() {
    _ = e.now();
    try {
      I = eB(await e.json("/radio/giveaway/players"));
    } catch {
      I = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const V = (v, G) => {
    var Z;
    if (((Z = Ym(P(v), e.now()).next) == null ? void 0 : Z.n) !== G.n) {
      $ = "That batch is already made. Check again.", e.changed();
      return;
    }
    Ae(v, U(!1, String(G.plays), String(G.count)), G.label);
  };
  function ue(v) {
    var Ve;
    const G = Ym(P(v), e.now()), ce = v0(), Z = Xe("div", "", "ppp-drop");
    Z.append(
      Xe("p", `The ${ce.players.toLocaleString("en-GB")} players (admin) · ${G.done} of ${ce.batches} batches live`, "ppp-cyan"),
      Xe("p", `${ce.tiers.map((Fe) => `${Fe.count} ${Vi(Fe.id).name}`).join(", ")}. ${ce.batches} batches, ${Hr(ce.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const te = Xe("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Fe of G.steps) {
      const Te = Xe("li"), lt = Fe.state === "live" ? "✓" : Fe.state === "touched" ? "!" : Fe.state === "todo" ? "○" : "…";
      if (Te.append(Xe("span", `${lt} ${Fe.step.n}. ${Vi(Fe.step.tier).name} · ${Fe.step.count} × ${Fe.step.plays.toLocaleString("en-GB")} plays · ${Hr(Fe.step.deposit)} STX`, "t"), Xe("span", Fe.detail, Fe.state === "live" ? "ppp-ok" : Fe.state === "touched" ? "ppp-warn" : "ppp-mute")), Fe.state === "todo" && ((Ve = G.next) == null ? void 0 : Ve.n) === Fe.step.n) {
        const st = Pn("Sign and pay", () => V(v, Fe.step), "tiny");
        st.disabled = !!w, Te.append(st);
      }
      if (Fe.state === "unpaid" && Fe.batch) {
        const st = Pn("Pay now", () => void nt(v, Fe.batch.id), "tiny");
        st.disabled = !!w, Te.append(st);
      }
      te.append(Te);
    }
    Z.append(te);
    for (const Fe of G.problems) Z.append(Xe("p", Fe, "ppp-warn"));
    G.ready ? Z.append(
      Xe("p", `All ${ce.batches} batches are live: ${G.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Kr("drop-copy", `Copy the ${G.codes.length.toLocaleString("en-GB")} links`, () => G.codes.join(`
`), "tiny", e.changed)
    ) : Z.append(Xe("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - _ > 6e4 && se(), I && Z.append(Xe("p", I.text, I.ok ? "ppp-ok" : "ppp-mute"));
    const $e = Pn("Check again", () => {
      Ze = e.now(), qt(v), se();
    }, "tiny");
    return $e.disabled = !!w, Z.append($e), Z;
  }
  function me(v, G, ce) {
    const Z = G.view, te = Z == null ? void 0 : Z.copies, $e = G.error ? G.error : !Z || Z.status === "pending-deposit" ? G.txid ? "payment confirming…" : "waiting for your payment" : `${te.claimed} of ${Z.count} claimed${te.refunding + te.refunded ? ` · ${te.refunded} refunded${te.refunding ? `, ${te.refunding} on their way` : ""}` : ""}`, Ve = Xe("li");
    if (Ve.append(Xe("span", `${G.label || "Batch"} · ${G.count} × ${Hr(BigInt(G.amount))} STX`, "t"), Xe("span", $e, "ppp-mute")), !G.txid && G.depositTo && (!Z || Z.status === "pending-deposit") && Ve.append(Pn("Pay now", () => void nt(v, G.id), "tiny")), (Z == null ? void 0 : Z.status) === "live" && te.waiting > 0) {
      Ve.append(Xe("span", `${ye(Z.expires)} days left`, "ppp-mute"));
      for (const Fe of Gm) {
        const Te = Pn(`+${Fe}`, () => void ee(v, G.id, Fe), "tiny");
        Te.title = `Extend this batch by ${Fe} days (a signature, no payment)`, Te.setAttribute("aria-label", `Extend ${G.label || "this batch"} by ${Fe} days`), Te.disabled = !!w, Ve.append(Te);
      }
    }
    if (G.codes.length && (Z == null ? void 0 : Z.status) === "live") {
      const Fe = Se(ce, G);
      Ve.append(
        Kr("batch-copy:" + G.id, "Copy all links", () => Fe.join(`
`), "tiny", e.changed),
        Kr("batch-csv:" + G.id, "Copy as CSV", () => ["copy,link", ...Fe.map((Te, lt) => `${lt + 1},${Te}`)].join(`
`), "tiny", e.changed)
      );
    } else G.codes.length || Ve.append(Xe("span", "links were made on another device", "ppp-mute"));
    return Ve;
  }
  const pe = Xe("select");
  pe.setAttribute("aria-label", "Plays in each copy");
  for (const v of [.../* @__PURE__ */ new Set([50, 100, 250, ...hf])].sort((G, ce) => G - ce)) pe.append(Tc(`${v.toLocaleString()} plays`, String(v)));
  pe.value = "50";
  const We = Xe("input");
  We.type = "number", We.min = "1", We.max = String(_c), We.value = "10", We.setAttribute("aria-label", "How many copies");
  const et = Xe("input");
  et.maxLength = 40, et.placeholder = "A note recipients see, e.g. Launch week (optional)", et.setAttribute("aria-label", "Note for recipients");
  const Pe = Xe("p", "", "ppp-mute");
  function It(v, G, ce) {
    const Z = () => U(!0, pe.value, We.value), te = () => {
      Pe.textContent = Ee(Z());
    };
    for (const kt of [pe, We])
      kt.oninput = te, kt.onchange = te;
    te();
    const $e = () => (et.value.trim() || G.title).replace(/[^ -~]/g, "").slice(0, 40), Ve = Pn("Sign, pay and make links", () => {
      Ae(v, Z(), $e(), G.id);
    }, "primary");
    Ve.disabled = !!w;
    const Fe = (kt, Xt) => {
      const Ft = Xe("label", kt);
      return Ft.append(Xt), Ft;
    }, Te = [
      Xe("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Fe("Plays in each ", pe),
      Fe("Copies ", We),
      et,
      Pe,
      Ve
    ];
    e.now() - Ze > 3e4 && (Ze = e.now(), qt(v));
    const lt = P(v).filter((kt) => kt.player === G.id);
    if (lt.length) {
      const kt = Xe("ul", "", "ppp-gift-list");
      for (const Xt of lt.slice(0, 10)) kt.append(me(v, Xt, ce));
      Te.push(kt);
    }
    const st = ie(v, P(v));
    return st && Te.push(st), w && Te.push(Xe("p", w, "ppp-cyan")), $ && Te.push(Xe("p", $, /✓/.test($) ? "ppp-ok" : "ppp-warn")), Te;
  }
  function sn(v) {
    var te, $e;
    const G = (te = v.gate) == null ? void 0 : te.gifts;
    if (!(G != null && G.enabled) || !G.admin || ["off", "elsewhere", "unsupported"].includes(v.step)) return null;
    const ce = e.main(), Z = [Xe("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!ce)
      Z.push(Xe("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Pn("Connect Stacks wallet", Yu, "primary"));
    else if (G.admin) {
      const Ve = Xe("div", "", "ppp-gift-admin"), Fe = (Xt, Ft) => {
        const Ct = Xe("label", Xt);
        return Ct.append(Ft), Ct;
      }, Te = He(ce);
      Ve.append(
        Xe("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        it,
        xt,
        Dt,
        ae,
        D,
        Pn("Sign and make player", () => void ze(ce, { title: it.value, subtitle: xt.value, tracks: Dt.value, cover: ae.value, explicit: D.value }))
      );
      const lt = Pn("Sign, pay and make links", () => {
        Ae(ce, A(), Le.value.trim(), fe.value || void 0);
      });
      lt.disabled = !!w;
      const st = fe.value;
      fe.replaceChildren(Tc("No album (starter copies)", ""), ...Te.map((Xt) => Tc(`${Xt.title} · ${Xt.tracks} songs`, Xt.id))), Te.some((Xt) => Xt.id === st) && (fe.value = st), be(), Ve.append(
        Xe("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${oe()} days unless you extend`, "ppp-cyan"),
        Fe("Album ", fe),
        Fe("Plays each ", Q),
        Fe("Copies ", ge),
        Le,
        ht,
        lt
      ), e.now() - Ze > 3e4 && (Ze = e.now(), qt(ce));
      const kt = P(ce);
      if (kt.length) {
        const Xt = Xe("ul", "", "ppp-gift-list");
        for (const Ct of kt.slice(0, 20)) Xt.append(me(ce, Ct, (($e = v.gate) == null ? void 0 : $e.radioUrl) ?? null));
        Ve.append(Xt);
        const Ft = ie(ce, kt);
        Ft && Ve.append(Ft);
      }
      Ve.append(ue(ce)), Z.push(Ve);
    }
    return w && Z.push(Xe("p", w, "ppp-cyan")), $ && Z.push(Xe("p", $, /✓/.test($) ? "ppp-ok" : "ppp-warn")), X.replaceChildren(...Z), X;
  }
  return { banner: H, funder: re, renderFold: sn, copies: It, liveGift: i, incomingAlbum: a, incomingStarter: u, setAside: f, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: M };
}
const rB = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function oB(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!n || !Number.isSafeInteger(n.slot) || n.slot < 1 || typeof n.address != "string") continue;
    const r = n.player, s = r && typeof r.id == "string" && typeof r.title == "string" && Array.isArray(r.tracks) ? r : null;
    s && t.push({
      slot: n.slot,
      address: n.address,
      state: n.state === "arrived" ? "arrived" : "sending",
      amount: String(n.amount ?? "0"),
      label: typeof n.label == "string" ? n.label : "",
      from: typeof n.from == "string" ? n.from : null,
      source: String(n.source ?? ""),
      player: s
    });
  }
  return t;
}
const sB = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function iB(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = sB(o);
    return n.every((a) => i.includes(a));
  })()), s = {
    recent: (o, i) => (t.recents[i.slot] ?? 0) - (t.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var a, u;
      return (((a = o.player) == null ? void 0 : a.title) ?? "").localeCompare(((u = i.player) == null ? void 0 : u.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(t.pins.has(i.slot)) - Number(t.pins.has(o.slot)) || s[t.sort](o, i));
}
function aB(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Wh = /* @__PURE__ */ new Set(), tl = (e) => (Wh.add(e), () => {
  Wh.delete(e);
}), Ku = () => {
  for (const e of [...Wh])
    try {
      e();
    } catch {
    }
}, Zm = "xtrata:al-thumb:v1:", A0 = "-", Nc = 96, cB = 24 * 1024 * 1024, ir = /* @__PURE__ */ new Map(), Qm = /* @__PURE__ */ new Set(), Jh = [];
let kf = !1, vf;
const nl = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(Zm + e);
    window.localStorage.setItem(Zm + e, t);
  } catch {
  }
  return null;
};
function E0(e) {
  return new Promise((t) => {
    var n;
    try {
      const r = document.createElement("canvas"), s = (n = r.getContext) == null ? void 0 : n.call(r, "2d");
      if (!s) return t(e);
      const o = new Image(), i = setTimeout(() => t(e), 8e3);
      o.onload = () => {
        clearTimeout(i);
        try {
          const a = Math.min(o.naturalWidth, o.naturalHeight);
          if (!a) return t(e);
          r.width = r.height = Nc, s.fillStyle = "#143a40", s.fillRect(0, 0, Nc, Nc), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, Nc, Nc), t(r.toDataURL("image/jpeg", 0.82));
        } catch {
          t(e);
        }
      }, o.onerror = () => {
        clearTimeout(i), t(e);
      }, o.src = e;
    } catch {
      t(e);
    }
  });
}
async function lB(e) {
  var u, d, f, l, g;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((u = t.body) == null ? void 0 : u.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = t.body) == null ? void 0 : d.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((f = t.body) == null ? void 0 : f.cancel()), "";
  let r = "", s = 0;
  const o = (b) => {
    let k = 0;
    for (; ; ) {
      const S = r.slice(k).search(/<img\b/i);
      if (S < 0)
        return r = b ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const T = k + S, O = r.indexOf(">", T);
      if (O < 0)
        return r = r.slice(T), null;
      const F = r.slice(T, O + 1), E = F.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (E) return E[1].replace(/&amp;/g, "&");
      const B = F.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (B) return "/inscription/" + B[1];
      k = O + 1;
    }
  }, i = (g = (l = t.body) == null ? void 0 : l.getReader) == null ? void 0 : g.call(l);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: b, value: k } = await i.read();
    if (b) break;
    s += k.byteLength, r += a.decode(k, { stream: !0 });
    const S = o(!1);
    if (S)
      return await i.cancel(), S;
    if (s > cB)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function uB() {
  if (!kf) {
    kf = !0;
    try {
      for (; Jh.length; ) {
        const e = Jh.shift();
        if (!ir.has(e))
          try {
            const t = await lB(e);
            if (t === null) continue;
            if (!t) {
              ir.set(e, ""), nl(e, A0), Ku();
              continue;
            }
            const n = await E0(t);
            ir.set(e, n), n.startsWith("data:image/jpeg") && nl(e, n), Ku();
          } catch {
          }
      }
    } finally {
      kf = !1;
    }
  }
}
function Ao(e, t) {
  if (t && !ir.get(e) ? (ir.set(e, t), E0(t).then((r) => {
    r !== t && (ir.set(e, r), r.startsWith("data:image/jpeg") && nl(e, r), Ku());
  })) : t === "" && !ir.has(e) && ir.set(e, ""), ir.has(e)) return ir.get(e);
  const n = nl(e);
  if (n != null) {
    const r = n === A0 ? "" : n;
    return ir.set(e, r), r;
  }
  return Qm.has(e) || (Qm.add(e), Jh.push(e), vf || (vf = setTimeout(() => {
    vf = void 0, uB();
  }, 1200))), "";
}
function Jl(e) {
  if (ir.has(e)) return ir.get(e);
  const t = nl(e);
  if (t == null) return null;
  const n = t === A0 ? "" : t;
  return ir.set(e, n), n;
}
const Af = /* @__PURE__ */ new Map(), Ef = /* @__PURE__ */ new Set();
function Oa(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : Af.has(e) ? Af.get(e) : (Ef.has(e) || (Ef.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    Af.set(e, t), Ku();
  }).catch(() => {
    Ef.delete(e);
  })), "");
}
const Ma = 12, dB = 5e3, br = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, _a = (e, t, n = "") => {
  const r = br("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function fB(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", u = "recent", d = !1, f = Ma;
  const l = br("div", "", "ppp-shelf-box");
  tl(() => e.changed());
  const g = (R) => "xtrata.radio.shelf.pins.v1:" + R, b = (R) => "xtrata.radio.shelf.recent.v1:" + R, k = (R, ne) => {
    try {
      return JSON.parse(e.store.get(R) || "null") ?? ne;
    } catch {
      return ne;
    }
  }, S = (R) => new Set(k(g(R), []).filter((ne) => Number.isSafeInteger(ne))), T = (R) => {
    const ne = k(b(R), {}), J = {};
    for (const [le, He] of Object.entries(ne)) Number.isSafeInteger(Number(le)) && typeof He == "number" && (J[Number(le)] = He);
    return J;
  };
  async function O(R) {
    if (!s) {
      s = !0, o = !1;
      try {
        const ne = [];
        let J = 0, le = 0;
        for (let He = 0; He < dB / 100 + 1; He++) {
          const ze = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(R)}&after=${J}&limit=100`);
          if (ne.push(...oB(ze == null ? void 0 : ze.shelf)), le = Number(ze == null ? void 0 : ze.total) || ne.length, !(ze != null && ze.next) || !Number.isSafeInteger(ze.next)) break;
          J = ze.next;
        }
        R === t && (n = ne, r = le, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const F = () => {
    i = -1 / 0;
  }, E = br("input");
  E.type = "search", E.placeholder = "Search title, artist or #", E.setAttribute("aria-label", "Search your albums"), E.oninput = () => {
    a = E.value, f = Ma, e.changed();
  };
  const B = br("select");
  B.setAttribute("aria-label", "Sort albums");
  for (const R of rB) {
    const ne = document.createElement("option");
    ne.value = R.value, ne.textContent = R.label, B.append(ne);
  }
  B.onchange = () => {
    u = B.value, f = Ma, e.changed();
  };
  const M = _a("", () => {
    d = !d, f = Ma, e.changed();
  }, "tiny"), H = br("div", "", "ppp-shelf-tools");
  H.append(E, B, M);
  const re = br("div"), X = br("div");
  function z(R) {
    const ne = R.step === "off" || R.step === "elsewhere" ? void 0 : R.root;
    if (ne !== t && (t = ne, n = [], r = 0, i = -1 / 0, f = Ma), !ne || R.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && O(ne), !n.length)
      return o ? (X.replaceChildren(br("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), _a("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), l.replaceChildren(X), l) : null;
    const J = S(ne), le = T(ne), He = iB(n.filter((C) => {
      var P;
      return !((P = e.archived) != null && P.call(e, C.player.id));
    }), { query: a, sort: u, pinnedOnly: d, pins: J, recents: le });
    E.value !== a && (E.value = a), B.value = u, M.textContent = d ? "★ Pinned only" : "☆ Pinned only", M.setAttribute("aria-pressed", String(d));
    const ze = [];
    if (R.slot > 0 && ze.push(_a("← My player", () => e.open(0), "quiet")), !He.length) ze.push(br("p", "No album matches that.", "ppp-mute"));
    else {
      const C = br("ul", "", "ppp-shelf-list");
      for (const P of He.slice(0, f)) {
        const de = br("li", "", P.slot === R.slot ? "now" : ""), Ie = J.has(P.slot), Ne = _a(Ie ? "★" : "☆", () => {
          const U = new Set(J);
          Ie ? U.delete(P.slot) : U.add(P.slot), e.store.set(g(ne), JSON.stringify([...U])), e.changed();
        }, "tiny");
        Ne.setAttribute("aria-label", Ie ? `Unpin ${P.player.title}` : `Pin ${P.player.title}`);
        const Ze = [P.player.subtitle, `${Ur(P.player).length} ${Ur(P.player).length === 1 ? "song" : "songs"}`, P.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), qt = P.slot === R.slot, nt = _a(qt ? "Playing" : "Select", () => {
          e.store.set(b(ne), JSON.stringify(aB({ ...le, [P.slot]: e.now() }))), e.open(P.slot);
        }, qt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        nt.disabled = qt, nt.setAttribute("aria-label", qt ? `${P.player.title}, playing now` : `Open ${P.player.title}`);
        const Ae = Ur(P.player)[0], ee = P.player.cover ?? (Ae == null ? void 0 : Ae.id), ye = ee ? Ao(String(ee)) : "", ie = br("span", "", "ppp-shelf-art");
        if (ye) {
          const U = document.createElement("img");
          U.src = ye, U.alt = "", U.decoding = "async", ie.append(U);
        } else ie.textContent = "💿";
        const A = br("span", "", "ppp-shelf-txt");
        A.append(br("span", P.player.title, "t"), br("span", Ze, "ppp-mute")), de.append(Ne, ie, A, nt), C.append(de);
      }
      ze.push(C), He.length > f && ze.push(_a(`Show more (${He.length - f} left)`, () => {
        f += Ma, e.changed();
      }, "quiet"));
    }
    return o && ze.push(br("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), re.replaceChildren(...ze), l.firstChild !== H && l.replaceChildren(H, re), l;
  }
  return { render: z, invalidate: F, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const R = T(t), ne = [...n].filter((J) => J.player).sort((J, le) => (R[le.slot] ?? 0) - (R[J.slot] ?? 0) || le.slot - J.slot)[0];
    return ne ? { slot: ne.slot, title: ne.player.title } : null;
  }, all: () => n };
}
const ew = "http://www.w3.org/2000/svg", hB = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Wu(e = "", t = !1) {
  const n = document.createElementNS(ew, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of hB) {
    const o = document.createElementNS(ew, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Ut = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Zn = (e, t, n, r = !1) => {
  const s = Ut("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, R2 = (e) => e.toLocaleString(), tw = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, pB = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function Ju(e, t) {
  const n = Ut("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = Ut("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(Ut("i", "", s < t ? "✓" : String(s + 1)), Ut("span", "", r)), n.append(o);
  }), n;
}
function gB() {
  const e = Ut("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(Ut("span", "tier-disc__mark", "?")), e;
}
const or = {
  gift: { title: "Your disc is ready", primary: "Claim my free player", play: "Play", hint: "Free. Face ID or fingerprint.", returning: "I already have a player", full: "Look around first" },
  installedNew: { title: "Open your player", body: "Use your face or fingerprint to open the player you already have.", primary: "Open my player", hint: "Face ID or fingerprint.", fresh: "I’m new: make my player" },
  new: {
    title: "Music that pays the artist",
    body: "Every play counts for whoever owns the song. Make your player once and you’re in.",
    primary: "Make my player",
    hint: "One tap with Face ID or your fingerprint. No app, no account, no password.",
    returning: "I’ve listened here before",
    full: "Look around first"
  },
  back: { title: "Welcome back", body: "Unlock your player and carry on listening.", primary: "Unlock my player", hint: "One tap with Face ID or your fingerprint.", returning: "Use a different passkey", full: "Look around first" },
  backClaim: {
    title: "A free player is waiting",
    body: "This device already has a player you made before. You can claim the free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is.",
    primary: "Claim it as a new player",
    hint: "One tap with Face ID or your fingerprint. You can switch between your players at any time.",
    unlock: "Open my existing player instead",
    replace: "Replace my old player",
    replaceHint: "Its balance is sent back first, then it is removed from this device. You end up with one player that has 24 backup words.",
    both: "Keep both players"
  },
  arriving: { title: "Your player is made", body: "Your plays are on their way to it. This usually takes about a minute: keep this page open and it carries on by itself.", playing: "Your player is made" },
  landed: { title: "You’re in", primary: "Start listening", playing: "Keep listening" },
  empty: { title: "Your player is ready", body: "It has no plays yet. Add some and every song you hear pays its artist.", primary: "Add plays", full: "Look around the radio" },
  checking: "One moment…",
  asking: "Continue in the box below."
}, yB = (e) => e ? `Disc ${e} is yours` : or.gift.title, mB = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${R2(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", wB = (e) => e ? `${R2(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function nw(e, t = !1) {
  const n = Ut("div", "al-now" + (t ? " al-now--big" : "")), r = Ut("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = Ut("div", "al-now__t");
  s.append(Ut("b", "", e.title || "Playing now"), Ut("span", "", e.artist));
  const o = Ut("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Ut("s"), Ut("s"), Ut("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const bB = (e) => e ? `You got a ${e.name} player` : or.landed.title;
function SB(e, t = !0) {
  const n = Ut("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(Ut("span", "tier-disc__mark", e.mark)), n;
}
function xB(e) {
  const t = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var f, l;
      if (!r) {
        n && !s && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n = !1, delete t.dataset.welcome;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.welcome = r.mode, r.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const o = Ut("header", "al-top"), i = Ut("a", "al-brand");
      i.href = "/radio", i.append(Wu("al-logo"), Ut("span", "", "Xtrata "), Ut("b", "", "Music")), o.append(i);
      const a = Ut("div", "al-body al-body--welcome"), u = Ut("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        u.append(Ut("p", "al-welcome-wait", or.checking));
      else {
        const g = pB(d);
        g >= 0 && u.append(Ju(d === "new" ? tw.fresh : tw.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? u.append(SB(r.tier)) : d === "gift" || d === "arriving" ? u.append(gB()) : d === "new" && u.append(Wu("al-hero-mark"));
        const b = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, k = d === "new" && !!r.installed;
        if (u.append(Ut("h1", "", d === "landed" ? bB(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? yB(r.spot) : k ? or.installedNew.title : or[d].title)), b && d === "arriving" ? u.append(nw(b, !0)) : u.append(Ut("p", "", d === "gift" ? mB(r.plays, r.from, r.mystery) : d === "landed" ? wB(r.plays) : k ? or.installedNew.body : or[d].body)), b && d !== "arriving" && u.append(nw(b)), r.status.length) {
          const S = Ut("div", "al-status");
          S.setAttribute("role", "status"), S.append(...r.status), u.append(S);
        }
        if (r.asking) u.append(Ut("p", "al-hint al-hint--ask", or.asking));
        else if (d === "back" && r.claimNew) {
          const S = or.backClaim;
          u.append(Ut("p", "al-hint", S.body)), r.canStart && r.replaceOld ? u.append(Zn("al-primary", S.replace, r.replaceOld, r.busy), Ut("p", "al-hint", S.replaceHint), Zn("al-link", S.both, r.claimNew, r.busy), Zn("al-link", S.unlock, r.unlock, r.busy)) : r.canStart && u.append(Zn("al-primary", S.primary, r.claimNew, r.busy), Ut("p", "al-hint", S.hint), Zn("al-link", S.unlock, r.unlock, r.busy)), u.append(Zn("al-link", or.back.full, r.full));
        } else if (d === "gift") {
          const S = or.gift;
          if (r.canStart) {
            const T = Zn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? S.play : S.primary, r.start, r.busy);
            u.append(T, Ut("p", "al-hint", S.hint));
          }
          r.canStart ? u.append(Zn("al-link", S.returning, r.returning, r.busy)) : u.append(Zn("al-link", S.full, r.full));
        } else if (d === "new" && r.installed) {
          const S = or.installedNew;
          r.canStart && u.append(Zn("al-primary", S.primary, r.returning, r.busy), Ut("p", "al-hint", S.hint), Zn("al-link", S.fresh, r.start, r.busy)), u.append(Zn("al-link", or.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const S = or[d];
          r.canStart && u.append(Zn("al-primary", S.primary, d === "back" ? r.unlock : r.start, r.busy), Ut("p", "al-hint", S.hint)), r.canStart && u.append(Zn("al-link", S.returning, r.returning, r.busy)), u.append(Zn("al-link", S.full, r.full));
        } else if (d === "landed") {
          if (u.append(Zn("al-primary", (f = r.now) != null && f.playing ? or.landed.playing : or.landed.primary, r.full)), (l = r.albums) != null && l.length && !r.now) {
            u.append(Ut("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const S of r.albums) {
              const T = Zn("al-album", "", S.run);
              if (S.cover) {
                const F = Ut("img", "al-album__art");
                F.src = S.cover, F.alt = "", T.classList.add("al-album--art"), T.append(F);
              }
              const O = Ut("span", "al-album__t");
              O.append(Ut("b", "", S.title), Ut("span", "", S.by)), T.append(O), u.append(T);
            }
          }
        } else d === "empty" && u.append(Zn("al-primary", or.empty.primary, r.restock), Zn("al-link", or.empty.full, r.full));
      }
      a.append(u), e.hidden = !1, e.replaceChildren(o, a);
    }
  };
}
const kB = 20, vB = ["Album", "Passkey", "Listen"], lr = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, Hn = {
  grid: lr('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: lr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: lr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: lr('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: lr('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: lr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: lr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: lr('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: lr('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: lr('<path d="M6 9l6 6 6-6"/>', 18),
  right: lr('<path d="M9 6l6 6-6 6"/>', 16),
  close: lr('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: lr('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: lr('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: lr('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: lr('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: lr('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function Me(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const mr = (e, ...t) => Me("button", { type: "button", ...e }, ...t), Zl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, Bc = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, AB = { music: "My music", device: "This device", gifts: "Albums (admin)" }, EB = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function rw(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function u(w) {
    var W, R, ne;
    if (!w || !Number.isSafeInteger(w)) return "";
    const $ = (ne = (R = (W = t.radio()) == null ? void 0 : W.getState) == null ? void 0 : R.call(W)) == null ? void 0 : ne.albumCover;
    return $ != null && $.url && Number($.tokenId) === w ? $.url : Oa(w);
  }
  tl(() => z());
  function d(w) {
    var W;
    o = w, w ? a.dataset.sheet = w : delete a.dataset.sheet;
    const $ = document.querySelector(".side");
    if (w && w !== "more") {
      for (const J of EB[w]) {
        const le = $ == null ? void 0 : $.querySelector(J);
        le && (le.open = !0);
      }
      const R = document.getElementById("sheetTitle");
      R && (R.textContent = AB[w]);
      const ne = document.getElementById("sheetExtra");
      ne && ne.replaceChildren(...w === "music" ? [l()] : []), (W = $ == null ? void 0 : $.scrollTo) == null || W.call($, { top: 0 });
    }
    z();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (w) => {
    w.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const l = () => mr(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    Me("span", { class: "al-row-i", html: Hn.radio }),
    Me("span", { class: "al-row-t" }, Me("b", {}, "Xtrata Radio"), Me("small", {}, "Every song on-chain · FM, liked, all")),
    Me("span", { class: "al-row-go", html: Hn.right })
  );
  let g = null, b = !1;
  const k = () => {
    var $;
    const w = t.radio();
    b || !(w != null && w.subscribe) || (b = !0, w.subscribe((W) => {
      g = W, (s == null ? void 0 : s.mode) === "open" && z();
    }), g = (($ = w.getState) == null ? void 0 : $.call(w)) ?? null);
  };
  r || setInterval(() => {
    var R, ne;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const w = (ne = (R = t.radio()) == null ? void 0 : R.getPosition) == null ? void 0 : ne.call(R), $ = e.querySelector(".al-bar > i"), W = e.querySelectorAll(".al-times span");
    !w || !$ || ($.style.width = w.duration ? `${Math.min(100, w.current / w.duration * 100)}%` : "0%", W.length === 2 && (W[0].textContent = Zl(w.current || 0), W[1].textContent = w.duration ? Zl(w.duration) : "–:––"));
  }, 500);
  let S = "", T = null;
  function O(w, $, W = {}) {
    const R = W.song || u(w.cover), J = [R ? Me("img", { src: R, alt: W.song ? "Song artwork" : `${w.title} cover` }) : Me("div", { class: "al-cover-fallback" }, Me("b", {}, w.title), w.subtitle ? Me("span", {}, w.subtitle) : null), W.paused ? Me("span", { class: "al-paused" }, Me("i", { html: Hn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], le = "al-cover" + ($ ? "" : " al-cover--small") + (W.paused ? " is-paused" : "");
    return W.flip ? (J.push(Me("span", { class: "al-flip", "aria-hidden": "true", html: Hn.flip })), mr({ class: le + " is-flippable", "aria-label": W.flipped ? "Show this song’s artwork" : `Show the ${w.title} cover`, onClick: W.flip }, ...J)) : Me("div", { class: le }, ...J);
  }
  function F(w) {
    return w.plays === null || w.plays === void 0 ? Me("span", { class: "al-chip al-chip--quiet" }, w.playsComing ? "Plays on their way…" : "…") : w.plays === 0 ? Me("span", { class: "al-chip al-chip--out" }, w.playsComing ? "Plays on their way…" : "No plays left") : Me("span", { class: "al-chip" + (w.plays <= kB ? " al-chip--low" : "") }, `${Bc(w.plays, "play", "plays")} left`);
  }
  function E(w) {
    const $ = w.player, W = $.tracks.filter((ne) => !ne.hidden), R = [];
    return w.step !== void 0 && R.push(Ju(vB, w.step)), w.mode === "arrive" && w.from && R.push(Me("p", { class: "al-from" }, Me("span", { html: Hn.gift }), Me("span", {}, Me("b", {}, w.from), " sent you an album"))), R.push(O($, !0)), R.push(Me(
      "div",
      { class: "al-intro" },
      Me("h1", {}, $.title),
      $.subtitle ? Me("p", { class: "al-artist" }, $.subtitle) : null,
      W.length ? Me("p", { class: "al-songline" }, W.map((ne) => ne.title || `#${ne.id}`).join(" · ")) : null,
      Me("span", { class: "al-chip" }, [Bc(W.length, "song", "songs"), w.offered ? Bc(w.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), w.status.length && R.push(Me("div", { class: "al-status", role: "status" }, ...w.status)), R.push(Me("div", { class: "al-grow" })), w.asking ? R.push(Me("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : w.primary && R.push(mr({ class: "al-primary", onClick: w.primary.run, disabled: w.busy }, Me("span", { html: Hn.playSmall }), w.primary.label)), w.hint && !w.asking && R.push(Me("p", { class: "al-hint" }, w.hint)), w.secondary && !w.asking && R.push(mr({ class: "al-link", onClick: w.secondary.run, disabled: w.busy }, w.secondary.label)), R;
  }
  function B(w, $) {
    const { songs: W, current: R, started: ne, own: J, out: le, waiting: He } = $, ze = w.player, C = t.radio(), P = [];
    P.push(Me("div", { class: "al-listhead" }, Me("span", {}, Me("b", {}, ze.title), ` · ${Bc(W.length, "song", "songs")}`), F(w)));
    const de = u(ze.cover), Ie = "album:" + ze.cover;
    de && !ir.has(Ie) && (ir.set(Ie, de), E0(de).then((Ze) => {
      Ze !== de && (ir.set(Ie, Ze), z());
    }));
    const Ne = de ? ir.get(Ie) || de : "";
    return P.push(Me("ol", { class: "al-tracks" }, ...W.map((Ze, qt) => {
      const nt = String(Ze.id) === R, Ae = Ao(String(Ze.id), nt && ne ? J : void 0);
      return Me("li", {}, mr(
        { class: "al-track" + (nt ? " is-on" : ""), "aria-label": `Play ${Ze.title || "#" + Ze.id}`, "aria-current": nt ? "true" : void 0, disabled: le || He, onClick: () => {
          var ee;
          return (ee = C == null ? void 0 : C.playToken) == null ? void 0 : ee.call(C, Ze.id);
        } },
        Me(
          "span",
          { class: "al-th" + (Ae ? "" : " is-blank") },
          Ae ? Me("img", { src: Ae, alt: "", decoding: "async" }) : Ne ? Me("img", { src: Ne, alt: "", decoding: "async" }) : null,
          Ae ? null : Me("span", { class: "al-n" }, String(qt + 1)),
          nt ? Me("span", { class: "al-eq", html: Hn.eq }) : null
        ),
        Me("span", { class: "al-tt" }, Ze.title || `#${Ze.id}`, Ze.explicit ? Me("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), P;
  }
  function M(w) {
    var Ae;
    const $ = w.player, W = $.tracks.filter((ee) => !ee.hidden), R = t.radio(), ne = g == null ? void 0 : g.nowPlaying, J = ne && $.tracks.some((ee) => String(ee.id) === String(ne.tokenId)) ? String(ne.tokenId) : null, le = J ? $.tracks.find((ee) => String(ee.id) === J) : null, He = w.plays === 0 && !w.playsComing, ze = !!w.playsComing && !w.plays, C = !!(g != null && g.playing) && !!J, P = g == null ? void 0 : g.heart, de = J ? (Ae = R == null ? void 0 : R.getPosition) == null ? void 0 : Ae.call(R) : null;
    J && (C || ((de == null ? void 0 : de.current) ?? 0) > 0.5) && (S = $.id);
    const Ie = !!J && S === $.id;
    T && T !== J && (T = null);
    const Ne = Ie ? String((ne == null ? void 0 : ne.cover) || "") : "", Ze = !!Ne && T === J, nt = [O($, !He, { song: Ze ? "" : Ne, paused: Ie && !C, flip: Ne ? () => {
      T = T === J ? null : J, z();
    } : void 0, flipped: Ze })];
    if (nt.push(Me(
      "div",
      { class: "al-now" },
      Me(
        "div",
        { class: "al-now-t" },
        Me("div", { class: "al-song" }, le ? le.title || (ne == null ? void 0 : ne.title) || `#${le.id}` : $.title),
        Me("div", { class: "al-artist" }, le ? le.artist || (ne == null ? void 0 : ne.artist) || $.subtitle : $.subtitle || "Press play")
      ),
      J ? mr({ class: "al-icon" + (P != null && P.liked ? " is-on" : ""), "aria-label": P != null && P.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(P != null && P.liked)), disabled: !!(P != null && P.pending) || !!(P != null && P.locked) || ze, onClick: () => {
        var ee;
        return (ee = R == null ? void 0 : R.toggleLike) == null ? void 0 : ee.call(R);
      }, html: P != null && P.liked ? Hn.heartOn : Hn.heart }) : null
    )), He)
      nt.push(Me(
        "div",
        { class: "al-out" },
        Me("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        Me("p", { class: "al-out-t" }, "You've played this album out"),
        Me("p", { class: "al-out-s" }, "Add plays to keep listening."),
        H(w, !0)
      ));
    else {
      const ee = de != null && de.duration ? Math.min(100, de.current / de.duration * 100) : 0;
      nt.push(Me(
        "div",
        { class: "al-prog" },
        Me("div", { class: "al-bar" }, Me("i", { style: `width: ${ee}%` })),
        Me("div", { class: "al-times" }, Me("span", {}, Zl((de == null ? void 0 : de.current) || 0)), Me("span", {}, de != null && de.duration ? Zl(de.duration) : "–:––"))
      ));
    }
    return nt.push(Me(
      "div",
      { class: "al-ctl" + (He || ze ? " is-off" : "") },
      mr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: He || ze, onClick: () => {
        var ee;
        return (ee = R == null ? void 0 : R.prev) == null ? void 0 : ee.call(R);
      }, html: Hn.prev }),
      mr({ class: "al-play", "aria-label": C ? "Pause" : "Play", disabled: He || ze, onClick: () => {
        var ee;
        return (ee = R == null ? void 0 : R.playPause) == null ? void 0 : ee.call(R);
      }, html: C ? Hn.pause : Hn.play }),
      mr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: He || ze, onClick: () => {
        var ee;
        return (ee = R == null ? void 0 : R.next) == null ? void 0 : ee.call(R);
      }, html: Hn.next })
    )), w.status.length && nt.push(Me("div", { class: "al-status", role: "status" }, ...w.status)), nt.push(...B(w, { songs: W, current: J, started: Ie, own: Ne, out: He, waiting: ze })), nt.push(Me("div", { class: "al-grow" })), nt.push(mr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      Me("span", {}, "More ", Me("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      Me("span", { html: Hn.down })
    )), nt;
  }
  function H(w, $) {
    const W = Me("div", { class: "al-topups" + ($ ? " al-topups--primary" : "") }), R = $ ? [w.topUps[1] ?? w.topUps[0]] : [...w.topUps];
    for (const ne of R) {
      const J = w.myPlays !== void 0 && w.myPlays >= ne && !w.playsComing && !w.busy;
      W.append(mr({ class: "al-topup", disabled: !J, onClick: () => t.topUp(ne) }, $ ? `Add ${ne.toLocaleString()} plays` : `+${ne.toLocaleString()}`));
    }
    return $ && W.append(mr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), W;
  }
  function re(w) {
    const $ = w.myPlays !== void 0 && w.myPlays >= (w.topUps[0] ?? 0), W = Me(
      "div",
      { class: "al-card" },
      Me("div", { class: "al-card-h" }, Me("b", {}, `Add plays to ${w.player.title}`), Me("span", { class: "al-mono" }, w.plays === null || w.plays === void 0 ? "" : `${w.plays.toLocaleString()} left`)),
      H(w, !1),
      Me("p", { class: "al-mute al-small" }, w.playsComing ? "Plays are on their way. Add more once they arrive." : w.myPlays === void 0 ? "Checking My player…" : $ ? `Moved from My player · ${Bc(w.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !$ && !w.playsComing && w.myPlays !== void 0 ? mr({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open My player") : null
    ), R = (J, le, He, ze) => mr(
      { class: "al-row", onClick: ze },
      Me("span", { class: "al-row-i", html: J }),
      Me("span", { class: "al-row-t" }, Me("b", {}, le), Me("small", {}, He)),
      Me("span", { class: "al-row-go", html: Hn.right })
    ), ne = Me(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      R(Hn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, z();
      }),
      i ? Me("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return Me(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      Me("div", { class: "al-sheet-h" }, Me("b", {}, "More"), mr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Hn.close })),
      w.mode === "open" ? W : null,
      Me(
        "div",
        { class: "al-rows" },
        R(Hn.grid, "My music", "Your albums and the radio", () => d("music")),
        R(Hn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        w.canMake ? R(Hn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        R(Hn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        ne
      )
    );
  }
  function X(w) {
    var He, ze;
    const $ = w.player, W = g == null ? void 0 : g.nowPlaying, R = W && $.tracks.some((C) => String(C.id) === String(W.tokenId)) ? String(W.tokenId) : null, ne = !!(g != null && g.playing) && !!R, J = R ? (ze = (He = t.radio()) == null ? void 0 : He.getPosition) == null ? void 0 : ze.call(He) : null;
    R && (ne || ((J == null ? void 0 : J.current) ?? 0) > 0.5) && (S = $.id);
    const le = !!R && S === $.id;
    return B(w, {
      songs: $.tracks.filter((C) => !C.hidden),
      current: R,
      started: le,
      own: le ? String((W == null ? void 0 : W.cover) || "") : "",
      out: w.plays === 0 && !w.playsComing,
      waiting: !!w.playsComing && !w.plays
    });
  }
  function z() {
    const w = s;
    if (r) {
      if (!w || w.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      k(), e.hidden = !1, a.dataset.albumlist = "1", e.replaceChildren(...X(w));
      return;
    }
    if (!w) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    k(), e.hidden = !1;
    const $ = Me(
      "header",
      { class: "al-top" },
      Me("a", { class: "al-brand", href: "/radio" }, Wu("al-logo"), "Xtrata ", Me("b", {}, "Music")),
      w.mode === "open" ? mr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: Hn.grid }) : null
    ), W = Me("div", { class: "al-body al-body--" + w.mode }, ...w.mode === "open" ? M(w) : E(w));
    e.replaceChildren($, W, ...o === "more" ? [Me("div", { class: "al-scrim", onClick: () => d("") }), re(w)] : []);
  }
  return {
    render(w) {
      if (r) {
        s = w, z();
        return;
      }
      const $ = !!s;
      s = w, !w && ($ || o) && (o = "", delete a.dataset.sheet), w ? a.dataset.view = "album" : delete a.dataset.view, w != null && w.asking ? a.dataset.asking = "1" : delete a.dataset.asking, z();
    },
    sheet: () => o,
    setSheet: d
  };
}
const $B = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", IB = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${$B}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, CB = (e) => IB("source|audio", e), LB = 48 * 1024 * 1024;
function TB(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function NB(e) {
  const t = e.fetch ?? ((...f) => fetch(...f));
  let n = null, r = null, s = "", o = null;
  const i = (f) => {
    n = f, e.changed();
  }, a = () => {
    var f;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (f = r.load) == null || f.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function u(f, l, g = 0) {
    var E, B, M;
    const b = "/inscription/" + f, k = await t(b, { signal: l }), S = (k.headers.get("content-type") || "").toLowerCase();
    if (!k.ok)
      throw await ((E = k.body) == null ? void 0 : E.cancel()), new Error("not found");
    if (S.startsWith("audio/"))
      return await ((B = k.body) == null ? void 0 : B.cancel()), b;
    if (!S.includes("text/html"))
      throw await ((M = k.body) == null ? void 0 : M.cancel()), new Error("not a song");
    const T = await k.text();
    if (T.length > LB) throw new Error("too large");
    const O = T.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (O) return TB(O[1].replace(/&amp;/g, "&"));
    const F = g === 0 ? CB(T) : null;
    if (F) return u(Number(F), l, 1);
    throw new Error("no audio");
  }
  async function d(f) {
    var g;
    a();
    const l = o = new AbortController();
    i({ id: f, state: "loading" });
    try {
      const b = await u(f, l.signal);
      if (l.signal.aborted) {
        b.startsWith("blob:") && URL.revokeObjectURL(b);
        return;
      }
      if (s = b, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (a(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const k = n.id;
          a(), i({ id: k, state: "error" });
        }
      })), (g = e.quiet) == null || g.call(e), r.src = b, await r.play(), l.signal.aborted) return;
      i({ id: f, state: "playing" });
    } catch {
      if (l.signal.aborted) return;
      a(), i({ id: f, state: "error" });
    }
  }
  return {
    state: (f) => (n == null ? void 0 : n.id) === f ? n.state : "idle",
    toggle: (f) => {
      (n == null ? void 0 : n.id) === f && n.state !== "error" ? (a(), i(null)) : d(f);
    },
    stop: () => {
      n && (a(), i(null));
    }
  };
}
const BB = ["Earned", "Claim", "Yours"], MB = ["Connect", "Link", "Name"], ln = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, rr = (e, t, n, r = !1) => {
  const s = ln("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, ow = (e, t, n, r = !1) => {
  const s = rr("al-album", "", n, r), o = ln("span", "al-album__t");
  return o.append(ln("b", "", e), ln("span", "", t)), s.append(o), s;
}, _B = (e) => `No. ${String(e).padStart(4, "0")}`, PB = (e) => e.main ? e.linked ? 2 : 1 : 0;
function HB(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = ln("div", "aw-art");
    const a = document.createElement("iframe");
    return a.src = i.art, a.title = `${i.tier.name} record. Drag to turn it.`, a.setAttribute("sandbox", "allow-scripts"), s.append(a), s;
  };
  return {
    showing: () => n,
    /** `otherActive`: an album or a welcome screen owns the mount right now, so this view only steps aside. */
    render(i, a = !1) {
      if (!i) {
        n && !a && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n && (delete t.dataset.award, r = "", s = null), n = !1;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.award = i.screen, i.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const u = ln("header", "al-top"), d = ln("a", "al-brand");
      d.href = "/radio", d.append(Wu("al-logo"), ln("span", "", "Xtrata "), ln("b", "", "Music")), u.append(d);
      const f = ln("div", "al-welcome"), l = i.screen, g = i.tier.name, b = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(l === "have" ? Ju(MB, PB(i)) : Ju(BB, l === "making" ? 2 : l === "yours" ? 3 : 1)), l === "making") {
        const F = ln("div", "tier-disc tier-disc--mid");
        F.dataset.tier = i.tier.id, F.append(ln("span", "tier-disc__mark", i.tier.mark)), f.append(F);
      } else if (l !== "have" && l !== "get") {
        const F = o(i);
        F.classList.toggle("aw-art--small", l === "name"), f.append(F);
      }
      const k = l === "ready" ? `Your ${g} record is ready` : l === "name" ? "Put your name on it?" : l === "have" ? "Use the name in your wallet" : l === "get" ? "Get a .btc name" : l === "making" ? "Making your record" : "It’s yours";
      f.append(ln("h1", "", k));
      const S = (F, E = "") => f.append(ln("p", E, F)), T = [];
      if (l === "ready")
        S(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), T.push(rr("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), ln("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), rr("al-link", "Later", i.later));
      else if (l === "name")
        b ? (S(`Your record will carry ${b} beside your player’s address.`), T.push(rr("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy), rr("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (S("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), T.push(
          ow("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          ow("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          rr("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (S("Could not check for a .btc name just now.", "ppp-warn"), T.push(rr("al-primary", "Check again", i.refresh, i.busy), rr("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), T.push(ln("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), T.push(rr("al-link", "Later", i.later));
      else if (l === "have")
        i.main ? !i.linked && i.canLink ? (S(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), T.push(rr("al-primary", "Link my player", i.link, i.busy))) : i.linked ? b ? (S(`Found it: ${b}. It goes on your plaque beside your player’s address.`), T.push(rr("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy))) : (S(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), T.push(rr("al-primary", "Check again", i.refresh, i.busy))) : (S(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), T.push(rr("al-primary", "Show me how", () => i.go("get"), i.busy))) : (S("Connect the Leather or Xverse wallet that holds your .btc name."), T.push(rr("al-primary", "Connect my wallet", i.connect, i.busy))), T.push(rr("al-link", "Back", () => i.go("name")));
      else if (l === "get") {
        const F = ln("ol", "aw-steps"), E = ln("li");
        E.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const B = ln("a", "", "Open BNS One ↗");
        B.href = "https://bns.one", B.target = "_blank", B.rel = "noopener", E.append(B);
        const M = ln("li");
        M.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", ln("span", "ppp-addr-full", i.player), i.copyAddress());
        const H = ln("li", "", "Check again, and your name shows on the preview before you claim.");
        F.append(E, M, H), f.append(F), T.push(rr("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), rr("al-link", "Back", () => i.go("name")));
      } else if (l === "making") {
        if (S("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const F = ln("p", "al-hint"), E = ln("a", "", "See the claim on-chain ↗");
          E.href = i.claimLink, E.target = "_blank", E.rel = "noopener", F.append(E), f.append(F);
        }
      } else if (S(`${g} record ${_B(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), T.push(rr("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const F = ln("a", "al-link", "Open it full screen ↗");
        F.href = `/i/${i.inscription}`, F.target = "_blank", F.rel = "noopener", T.push(F);
      }
      if (i.status.length) {
        const F = ln("div", "al-status");
        F.setAttribute("role", "status"), F.append(...i.status), f.append(F);
      }
      i.asking ? f.append(ln("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...T);
      const O = ln("div", "al-body al-body--welcome");
      O.append(f), e.hidden = !1, e.replaceChildren(u, O);
    }
  };
}
const $f = (e) => {
  var t;
  return ((t = e.compilation) == null ? void 0 : t.primary) ?? e.artist;
}, je = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, In = (e, t, n = "") => {
  const r = je("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Ql = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), sw = (e) => {
  const t = Ur(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function eu(e, t, n = "", r = "") {
  const s = je("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(je("span", t)), s;
}
const If = (e) => !!e && yu(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function OB(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const I = new URLSearchParams(location.search).get("release");
      return yu(I) ? I : null;
    } catch {
      return null;
    }
  })();
  let a = i ? { id: i } : null;
  const u = (I) => "xtrata.radio.releases.shelf.v1:" + I;
  let d = null;
  const f = (I) => "xtrata.radio.rack.archived.v1:" + I;
  let l = null;
  const g = (I, _, se) => {
    const V = Array.isArray(_) ? _.filter(yu) : [];
    l = { for: I, ids: new Set(V) }, se && e.store.set(f(I), V.length ? JSON.stringify(V) : null);
  }, b = () => {
    const I = e.player().address;
    if (!I) return /* @__PURE__ */ new Set();
    if ((l == null ? void 0 : l.for) !== I)
      try {
        g(I, JSON.parse(e.store.get(f(I)) || "[]"), !1);
      } catch {
        g(I, [], !1);
      }
    return l.ids;
  };
  let k = !1, S = -1 / 0;
  const T = (I, _, se) => {
    const V = Array.isArray(_) ? _.filter(If).map((ue) => ({ ...ue, hidden: !!ue.hidden })) : [];
    d = { for: I, albums: V, fresh: se }, se && e.store.set(u(I), JSON.stringify(V));
  }, O = (I) => {
    try {
      T(I, JSON.parse(e.store.get(u(I)) || "[]"), !1);
    } catch {
      T(I, [], !1);
    }
  }, F = () => {
    const I = e.player().address;
    return I && (d == null ? void 0 : d.for) === I ? d.albums : [];
  };
  async function E(I, _ = "", se) {
    const V = e.player();
    if (!V.address || !V.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (k) return !1;
    k = !0, o = "", e.changed();
    try {
      const ue = await e.signShelf(I, _), me = await e.json("/radio/release/shelf", Ql(se ? { ...ue, fund: se } : ue));
      return T(V.address, me == null ? void 0 : me.albums, !0), Array.isArray(me == null ? void 0 : me.archived) && g(V.address, me.archived, !0), M(me == null ? void 0 : me.pay) ? re(V.address, me.pay) : I === "add" && re(V.address, null, _), !0;
    } catch (ue) {
      return I !== "list" && (o = ue.message || "That did not work. Try again."), !1;
    } finally {
      k = !1, e.changed();
    }
  }
  const B = (I) => "xtrata.radio.releases.orders.v1:" + I, M = (I) => !!I && /^[0-9a-f]{16}$/.test(I.order) && yu(I.release) && typeof I.to == "string" && /^\d{1,12}$/.test(I.amount) && typeof I.memo == "string", H = (I) => {
    if (!I) return {};
    try {
      const _ = JSON.parse(e.store.get(B(I)) || "{}");
      return _ && typeof _ == "object" ? Object.fromEntries(Object.entries(_).filter(([, se]) => M(se))) : {};
    } catch {
      return {};
    }
  };
  function re(I, _, se = (_ == null ? void 0 : _.release) ?? "") {
    var ue;
    const V = H(I);
    _ ? V[_.release] = { ...((ue = V[_.release]) == null ? void 0 : ue.order) === _.order ? V[_.release] : {}, ..._ } : delete V[se], e.store.set(B(I), Object.keys(V).length ? JSON.stringify(V) : null);
  }
  const X = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Map();
  async function w(I, _, se = !1) {
    var V, ue, me;
    if (!X.has(_.order)) {
      X.add(_.order), z.set(_.order, e.now()), se && (o = "", e.changed());
      try {
        const pe = await e.json("/radio/release/paid", Ql({ order: _.order, ..._.txid ? { txid: _.txid } : {} }));
        (pe == null ? void 0 : pe.status) === "paid" ? (re(I, null, _.release), (_.split || (V = _.shares) != null && V.plays && _.shares.plays !== "0") && ((ue = e.albumArrived) == null || ue.call(e)), ((me = a == null ? void 0 : a.view) == null ? void 0 : me.id) === _.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", X.delete(_.order), (d == null ? void 0 : d.for) === I && (d.fresh = !1), e.player().unlocked && await E("list")) : (M(pe) && re(I, { ..._, ...pe }), se && (pe == null ? void 0 : pe.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (pe) {
        /did not go through|does not pay this order/.test(pe.message || "") && re(I, { ..._, txid: void 0, status: "pending" }), (se || _.txid) && (o = pe.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        X.delete(_.order), e.changed();
      }
    }
  }
  async function $(I, _, se) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        if ((se.split || se.shares) && !e.paySplit) throw new Error("Paying for this album is not available here.");
        const V = se.split || se.shares ? await e.paySplit(I, se) : await e.pay(I, se.to, BigInt(se.amount), se.memo), ue = { ...se, txid: V || void 0, status: "confirming" };
        re(_, ue), s = "", w(_, ue);
      } catch (V) {
        o = /cancel/i.test(V.message || "") ? "Payment cancelled. Nothing was sent." : V.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function W(I, _, se) {
    if (!(s || !e.playerPay)) {
      s = "Confirm in the listening wallet box…", o = "", e.changed();
      try {
        const V = await e.playerPay.pay(_, se), ue = { ..._, txid: V || void 0, status: "confirming" };
        re(I, ue), s = "", w(I, ue);
      } catch (V) {
        o = /cancel/i.test(V.message || "") ? "Payment cancelled. Nothing was paid." : V.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function R(I) {
    const _ = e.player();
    if (le(I) > 0n) {
      if (!await He(I) || !_.address) return;
    } else if (!await E("add", I.id) || !_.address) return;
    const se = H(_.address)[I.id];
    se && await W(_.address, se, I.title);
  }
  const ne = (I, _) => {
    const se = e.playerPay;
    if (!(se != null && se.can())) return null;
    const V = se.balance(), ue = I + se.fee(_);
    return V === void 0 ? { ok: !0 } : V >= ue ? { ok: !0 } : { ok: !1, has: V, needs: ue };
  };
  async function J(I) {
    const _ = e.player();
    if (le(I) > 0n) {
      if (!await He(I) || !_.address) return;
    } else if (!await E("add", I.id) || !_.address) return;
    const se = H(_.address)[I.id], V = e.main();
    se && V && await $(V, _.address, se);
  }
  const le = (I) => {
    var se, V;
    const _ = (V = (se = I.edition) == null ? void 0 : se.terms) == null ? void 0 : V.plays;
    return _ && /^\d{1,12}$/.test(_) ? BigInt(_) : 0n;
  };
  async function He(I) {
    const _ = e.player();
    if (!_.address || !e.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", e.changed(), !1;
    let se;
    try {
      se = await e.album.next(_.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    }
    if (!Number.isSafeInteger(se) || se < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    for (let V = 0; V < 5; V++, se++) {
      let ue;
      try {
        ue = await e.album.bind(se);
      } catch (me) {
        return o = me.message || "Your player could not make a wallet for this album.", e.changed(), !1;
      }
      if (await E("add", I.id, ue)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function ze() {
    if (r || (r = !0, e.json("/radio/release/config").then((_) => {
      t = (_ == null ? void 0 : _.enabled) === !0, n = { copies: t && (_ == null ? void 0 : _.copies) === !0, sales: t && (_ == null ? void 0 : _.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (a && !a.view && !a.error) {
      const _ = a;
      _.error = "", e.json("/radio/release/view?id=" + _.id).then(
        (se) => {
          If(se) ? (_.view = se, delete _.error) : _.error = "This release could not be read.";
        },
        (se) => {
          _.error = se.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const I = e.player();
    if (I.address) {
      (d == null ? void 0 : d.for) !== I.address && O(I.address), I.unlocked && !(d != null && d.fresh) && !k && e.now() - S > 6e4 && (S = e.now(), E("list"));
      for (const _ of Object.values(H(I.address)))
        if ((_.txid || _.status === "confirming") && !X.has(_.order) && e.now() - (z.get(_.order) ?? -1 / 0) > 2e4) {
          const se = I.address;
          w(se, _).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const C = () => t ? F().filter((I) => !I.hidden) : [];
  function P(I, _) {
    const se = je("ol", "", "ppp-rel-songs");
    return I.forEach((V, ue) => {
      const me = je("li");
      me.append(eu(e.art.song(V.id, !0) || "", String(ue + 1), _), je("span", V.title)), se.append(me);
    }), se;
  }
  function de() {
    if (!t || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [je("p", `♫ ${a.error}`, "ppp-warn")] : [je("p", "♫ Opening this release…", "ppp-mute")];
    const I = a.view, _ = je("div", "", "ppp-release-in"), se = je("p", "", "ppp-release-in__h"), V = BigInt(/^\d{1,12}$/.test(I.price ?? "") ? I.price : "0");
    se.append(je("b", I.title), je("span", `${I.subtitle || e.who($f(I))} · ${sw(I)}${V > 0n ? ` · ${Xr(V)} STX` : ""}`));
    const ue = Ur(I), me = e.art.cover(I.cover) || (I.cover ? "" : ue[0] && e.art.song(ue[0].id, !0) || ""), pe = je("div", "", "ppp-rel-top");
    pe.append(eu(me, "💿", "", "is-cover"), se), _.append(pe, P(ue.map((Pe) => ({ id: Pe.id, title: Pe.title || `#${Pe.id}` })), e.art.cover(I.cover))), _.append(je("p", `${I.compilation ? `Made by ${e.who($f(I))} from their own collection` : `Released by ${e.who(I.artist)}`}. ${I.added === 1 ? "1 player has" : `${I.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: We, row: et } = Ie(I, "above");
    return _.append(...We), et.append(In("Not now", () => {
      a && (a.dismissed = !0), e.changed();
    }, "quiet")), _.append(et), s && _.append(je("p", s, "ppp-cyan")), o && _.append(je("p", o, "ppp-warn")), [_];
  }
  function Ie(I, _) {
    var We, et, Pe, It, sn, Sn, v, G, ce, Z;
    const se = { lines: [], append(...te) {
      this.lines.push(...te);
    } }, V = BigInt(/^\d{1,12}$/.test(I.price ?? "") ? I.price : "0"), ue = e.player(), me = F().find((te) => te.id === I.id), pe = je("div", "", "ppp-award__row");
    if (me)
      se.append(je("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), pe.append(In("Play it", () => e.open(I), "primary"));
    else if (!ue.address)
      se.append(je("p", `Make your player first (${_}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), _ !== "above" && pe.append(In("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!ue.unlocked)
      se.append(je("p", "Unlock your player to add this album to it.", "ppp-mute")), _ !== "above" && pe.append(In("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (V > 0n) {
      const te = H(ue.address)[I.id], $e = e.main(), Ve = `${Xr((te == null ? void 0 : te.amount) ?? V)} STX`;
      if (te != null && te.txid || (te == null ? void 0 : te.status) === "confirming") {
        se.append(je("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const Fe = In("Check now", () => void w(ue.address, te, !0));
        Fe.disabled = X.has(te.order), pe.append(Fe);
      } else {
        const Fe = le(I);
        if (((et = (We = I.edition) == null ? void 0 : We.content) == null ? void 0 : et.payout) === "per-song") {
          const lt = BigInt((te == null ? void 0 : te.amount) ?? V);
          se.append(je("p", `This album costs ${Ve}, paid in one go${Fe > 0n ? `: ${Xr(Fe)} STX goes into a new album wallet in your player, as about ${(((It = (Pe = I.edition) == null ? void 0 : Pe.terms) == null ? void 0 : It.playsApprox) ?? 0).toLocaleString()} plays of this album, and the rest` : ", and it"} is split equally by song between the wallets that hold its songs (${Xr(lt - Fe)} STX). Xtrata takes nothing and never holds the money.`, "ppp-mute"));
        } else if (Fe > 0n) {
          const lt = BigInt((te == null ? void 0 : te.amount) ?? V);
          se.append(je("p", `This album costs ${Ve}, paid in one go: ${Xr(lt - Fe)} STX goes straight to ${e.who(I.artist)}, and ${Xr(Fe)} STX goes into a new album wallet in your player, as about ${(((Sn = (sn = I.edition) == null ? void 0 : sn.terms) == null ? void 0 : Sn.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else se.append(je("p", `This album costs ${Ve}. You pay ${e.who(I.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        const Te = ne(BigInt((te == null ? void 0 : te.amount) ?? V), te ?? (Fe > 0n || ((G = (v = I.edition) == null ? void 0 : v.content) == null ? void 0 : G.payout) === "per-song"));
        if (Te && !Te.ok && se.append(je("p", `Your player has ${Xr(Te.has)} STX: not enough for ${Ve} and the network fee (${Xr(Te.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, "ppp-warn")), !n.sales && !te) se.append(je("p", "Buying is paused right now.", "ppp-warn"));
        else if (te) {
          if (Te != null && Te.ok) {
            const st = In(`Pay ${Ve} from my player`, () => void W(ue.address, te, I.title), "primary");
            st.disabled = !!s, pe.append(st);
          }
          if ($e) {
            const st = In(`Pay ${Ve} from my wallet`, () => void $($e, ue.address, te), Te != null && Te.ok ? "" : "primary");
            st.disabled = !!s, pe.append(st);
          } else if (te.split || te.shares) {
            const st = te.shares ? "every song holder" : "the artist";
            se.append(je("p", Te != null && Te.ok ? `Or connect a Stacks wallet (Xverse or Leather): one approval pays ${st}${te.split || (ce = te.shares) != null && ce.plays ? " and your album wallet" : ""} together.` : `Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays ${st}${te.split || (Z = te.shares) != null && Z.plays ? " and your album wallet" : ""} together.`, "ppp-mute")), pe.append(In("Connect Stacks wallet", Yu, Te != null && Te.ok ? "" : "primary"));
          } else
            se.append(je("p", Te != null && Te.ok ? "Or connect a Stacks wallet, or pay from any wallet exactly like this:" : "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), pe.append(In("Connect Stacks wallet", Yu, Te != null && Te.ok ? "" : "primary"));
          if (!te.split && !te.shares) {
            const st = je("div", "", "ppp-rel-pay"), kt = (Xt, Ft, Ct) => {
              const mn = je("p");
              return mn.append(je("span", Xt), je("code", Ft), Kr(`order-${Ct}:${te.order}`, "Copy", () => Ft, "tiny", e.changed)), mn;
            };
            st.append(kt("Send", Xr(te.amount) + " STX", "amount"), kt("To", te.to, "to"), kt("Memo", te.memo, "memo")), se.append(st, je("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const lt = In("I have paid: check", () => void w(ue.address, te, !0));
          lt.disabled = X.has(te.order), pe.append(lt);
        } else {
          if (Te != null && Te.ok) {
            const st = In(`Buy · ${Ve} from my player`, () => void R(I), "primary");
            st.disabled = k || !!s, pe.append(st);
          }
          const lt = In(Te != null && Te.ok ? "Pay from a Stacks wallet" : `Buy · ${Ve}`, () => void J(I), Te != null && Te.ok ? "" : "primary");
          lt.disabled = k || !!s, pe.append(lt);
        }
      }
    } else {
      se.append(je("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const te = In("Add to my player", () => {
        E("add", I.id).then(($e) => {
          var Ve;
          $e && ((Ve = a == null ? void 0 : a.view) == null ? void 0 : Ve.id) === I.id && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      te.disabled = k, pe.append(te);
    }
    return { lines: se.lines, row: pe };
  }
  function Ne(I) {
    if (!t) return [je("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: _, row: se } = Ie(I, "under You");
    return [..._, ...se.childElementCount ? [se] : [], ...s ? [je("p", s, "ppp-cyan")] : [], ...o ? [je("p", o, "ppp-warn")] : []];
  }
  const Ze = () => {
    var I;
    return `${s}|${o}|${k}|${(I = e.playerPay) != null && I.can() ? String(e.playerPay.balance() ?? "?") : "-"}|${JSON.stringify(H(e.player().address))}|${F().map((_) => _.id + ":" + (_.copy ?? "")).join(",")}`;
  }, qt = (I) => {
    const _ = F().find((se) => se.id === I);
    return _ ? _.copy ?? null : void 0;
  };
  let nt = !1;
  function Ae() {
    const I = t ? F() : [];
    if (!I.length) return null;
    const _ = je("details", "", "ppp-release-manage");
    _.open = nt, _.ontoggle = () => {
      nt = _.open;
    };
    const se = I.filter((ue) => ue.hidden).length;
    _.append(je("summary", `Albums I added (${I.length}${se ? `, ${se} hidden` : ""})`));
    const V = e.player().unlocked;
    V || _.append(je("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const ue of I) {
      const me = je("div", "", "ppp-release-row" + (ue.hidden ? " is-hidden" : "")), pe = je("span", "", "ppp-release-row__t");
      pe.append(je("b", ue.title), je("span", `${ue.subtitle || e.who($f(ue))}${ue.hidden ? " · hidden" : ""}`));
      const We = In(ue.hidden ? "Show" : "Hide", () => void E(ue.hidden ? "show" : "hide", ue.id), "tiny"), et = In("Remove", () => void E("remove", ue.id), "tiny");
      We.disabled = et.disabled = !V || k, me.append(pe, We, et), _.append(me);
    }
    return _.append(je("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && _.append(je("p", o, "ppp-warn")), _;
  }
  let ee = null, ye = [], ie = null;
  const A = je("input");
  A.maxLength = 60, A.placeholder = "Title of the single, EP or album", A.setAttribute("aria-label", "Release title");
  const U = je("input");
  U.maxLength = 80, U.placeholder = "Artist name shown under the title", U.setAttribute("aria-label", "Artist name");
  const oe = je("input");
  oe.inputMode = "numeric", oe.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", oe.setAttribute("aria-label", "Cover inscription number");
  const Ee = je("input");
  Ee.inputMode = "decimal", Ee.placeholder = "Price in STX, e.g. 2 (0 makes it free)", Ee.setAttribute("aria-label", "Price in STX");
  let Se = null;
  const Ye = (I, _, se = "") => {
    Se = (Se == null ? void 0 : Se.id) === I && Se.what === _ ? null : { id: I, what: _ }, (Se == null ? void 0 : Se.what) === "price" && (Ee.value = se), o = "", e.changed();
  };
  async function ot(I, _) {
    if (s) return;
    const se = ZL(Ee.value);
    if (se === null || !YL(se)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const V = { artist: I, release: _.id, price: se.toString(), issued: e.now() }, ue = await e.sign(I, KL(V));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", Ql({ request: V, signature: ue })), o = se > 0n ? `Price set ✓ “${_.title}” now costs ${Xr(se)} STX, paid straight to this wallet.` : `“${_.title}” is free again ✓`, Se = null, Ue(I, !0);
    } catch (V) {
      o = V.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const Qe = (I) => `${location.origin}${location.pathname}?release=${I}`;
  function ke(I) {
    ee = { for: I, loading: !0 }, ye = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(I)).then(
      (_) => {
        const se = Array.isArray(_ == null ? void 0 : _.songs) ? _.songs.filter((V) => Number.isSafeInteger(V == null ? void 0 : V.id) && typeof V.title == "string") : null;
        ee = se ? { for: I, songs: se, more: !!_.more } : { for: I, error: "Your songs could not be read right now." };
      },
      (_) => {
        ee = { for: I, error: _.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function Ue(I, _ = !1) {
    !_ && (ie == null ? void 0 : ie.for) === I && e.now() - ie.at < 6e4 || (ie = { for: I, list: (ie == null ? void 0 : ie.for) === I ? ie.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(I)).then((se) => {
      Array.isArray(se == null ? void 0 : se.releases) && (ie = { for: I, list: se.releases.filter(If), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function it(I) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const _ = oe.value.trim().replace(/^#/, ""), se = w0({ title: A.value.trim(), subtitle: U.value.trim(), tracks: [...ye], cover: _ ? Number(_) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const V = { artist: I, hash: w2(se), issued: e.now() }, ue = await e.sign(I, GL(V));
        s = "Releasing…", e.changed();
        const me = await e.json("/radio/release/create", Ql({ definition: se, request: V, signature: ue }));
        o = `${me.existing ? "Already released" : "Released"} ✓ “${me.title}”. Its link is below.`, ye = [], A.value = "", oe.value = "", e.audition.stop(), Ue(I, !0);
      } catch (_) {
        o = _.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const xt = () => {
    queueMicrotask(() => e.audition.stop());
  }, Dt = /* @__PURE__ */ new Set();
  function D(I) {
    const _ = ye.map((v) => I.find((G) => G.id === v)).filter((v) => !!v), se = oe.value.trim().replace(/^#/, ""), V = /^\d{1,9}$/.test(se) ? Number(se) : null, ue = e.art.cover(V), me = _[0] ? e.art.song(_[0].id, !0) : null, pe = je("div", "", "ppp-release-preview");
    pe.append(je("p", "How it will look", "ppp-featured__h"));
    const We = je("p", "", "ppp-release-in__h"), et = je("b", A.value.trim() || "Untitled"), Pe = je("span", `${U.value.trim() || e.who(e.main())} · ${_.length} ${_.length === 1 ? "song" : "songs"}`);
    We.append(et, Pe);
    const It = je("div", "", "ppp-rel-top");
    It.append(eu(V ? ue : me || "", "💿", "", "is-cover"), We), pe.append(It, P(_.map((v) => ({ id: v.id, title: v.title })), ue));
    const sn = _.filter((v) => e.art.song(v.id, !0) === null).length, Sn = [];
    V && !ue && Sn.push(`Looking for an image in #${V}… If none appears, that inscription is not a picture.`), sn && Sn.push(`Finding artwork for ${sn} ${sn === 1 ? "song" : "songs"}…`), !sn && _.some((v) => e.art.song(v.id, !1) === "") && Sn.push(`A numbered square is a song with no artwork of its own${ue ? ": it shows the cover, dimmed" : ""}.`);
    for (const v of Sn) pe.append(je("p", v, "ppp-mute"));
    return A.oninput = () => {
      et.textContent = A.value.trim() || "Untitled";
    }, U.oninput = () => {
      Pe.textContent = `${U.value.trim() || e.who(e.main())} · ${_.length} ${_.length === 1 ? "song" : "songs"}`;
    }, oe.onchange = () => e.changed(), pe;
  }
  function ae() {
    var se;
    const I = e.main();
    if (!t || !I)
      return ee && (ee = null, ye = [], xt()), null;
    const _ = [je("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (ee && ee.for !== I && (ee = null, ye = [], Dt.clear(), xt()), !ee) _.push(In("Show the songs in my wallet", () => ke(I), "primary"));
    else if (ee.loading) _.push(je("p", "Reading your wallet…", "ppp-cyan"));
    else if (ee.error) _.push(je("p", ee.error, "ppp-warn"), In("Try again", () => ke(I)));
    else if (!ee.songs.length) _.push(je("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      _.push(je("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const V = je("div", "", "ppp-release-songs");
      for (const pe of ee.songs) {
        const We = ye.indexOf(pe.id), et = je("div", "", "ppp-release-song" + (We >= 0 ? " is-on" : "")), Pe = e.audition.state(pe.id);
        Pe !== "idle" && Dt.add(pe.id);
        const It = In(Pe === "playing" ? "❚❚" : Pe === "loading" ? "…" : "▶", () => e.audition.toggle(pe.id), "ppp-release-hear" + (Pe === "playing" ? " is-on" : ""));
        It.setAttribute("aria-label", Pe === "playing" ? `Stop ${pe.title}` : `Listen to ${pe.title}`), It.title = Pe === "error" ? "This song could not be played just now" : Pe === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const sn = e.art.song(pe.id, We >= 0 || Dt.has(pe.id)), Sn = In("", () => {
          ye = We >= 0 ? ye.filter((v) => v !== pe.id) : [...ye, pe.id], e.changed();
        }, "ppp-release-pick");
        Sn.setAttribute("aria-pressed", String(We >= 0)), Sn.append(je("i", We >= 0 ? String(We + 1) : "+"), je("b", pe.title), je("span", Pe === "error" ? "could not play" : `${pe.artist ? pe.artist + " · " : ""}#${pe.id}`, Pe === "error" ? "ppp-warn" : "")), et.append(It, eu(sn || "", sn === "" ? "♪" : "", ""), Sn), V.append(et);
      }
      _.push(V), ee.more && _.push(je("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !U.value && ye.length && (U.value = ((se = ee.songs.find((pe) => pe.id === ye[0])) == null ? void 0 : se.artist) || "");
      const ue = ye.length === 0 ? "release" : ye.length === 1 ? "single" : ye.length <= 6 ? "EP" : "album", me = In(ye.length ? `Sign and release this ${ue} · ${ye.length} ${ye.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void it(I), "primary");
      me.disabled = !ye.length || !!s, _.push(A, U, oe), ye.length && _.push(D(ee.songs)), _.push(me);
    }
    if (s && _.push(je("p", s, "ppp-cyan")), o && !a && _.push(je("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), Ue(I), (ie == null ? void 0 : ie.for) === I && ie.list.length) {
      _.push(je("p", "Your releases", "ppp-featured__h"));
      for (const V of ie.list) {
        const ue = je("div", "", "ppp-release-row"), me = je("span", "", "ppp-release-row__t"), pe = BigInt(/^\d{1,12}$/.test(V.price ?? "") ? V.price : "0"), We = pe > 0n ? ` · ${Xr(pe)} STX · ${(V.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (me.append(je("b", V.title), je("span", `${sw(V)} · added by ${V.added.toLocaleString()} ${V.added === 1 ? "player" : "players"}${We}`)), ue.append(me, Kr("release-link:" + V.id, "Copy link", () => Qe(V.id), "tiny", e.changed)), n.sales) {
          const Pe = In("Price", () => Ye(V.id, "price", pe > 0n ? Xr(pe) : ""), "tiny");
          Pe.setAttribute("aria-expanded", String((Se == null ? void 0 : Se.id) === V.id && Se.what === "price")), ue.append(Pe);
        }
        if (n.copies && e.copies) {
          const Pe = In("Send copies", () => Ye(V.id, "copies"), "tiny");
          Pe.setAttribute("aria-expanded", String((Se == null ? void 0 : Se.id) === V.id && Se.what === "copies")), ue.append(Pe);
        }
        if (_.push(ue), (Se == null ? void 0 : Se.id) !== V.id) continue;
        const et = je("div", "", "ppp-release-way");
        if (Se.what === "price" && n.sales) {
          const Pe = In("Sign this price", () => void ot(I, V), "primary");
          Pe.disabled = !!s, et.append(
            je("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            Ee,
            Pe
          );
        } else Se.what === "copies" && n.copies && e.copies && et.append(...e.copies(I, { id: V.id, title: V.title }));
        et.childNodes.length && _.push(et);
      }
    }
    return _;
  }
  const fe = () => t === !0 && (!!(a != null && a.view) && !a.dismissed || !!(ee != null && ee.songs) && !!e.main()), Q = () => t ? F() : [];
  return { sync: ze, albums: C, banner: de, manage: Ae, fold: ae, wantsArt: fe, enabled: () => t === !0, all: Q, isArchived: (I) => b().has(I) || Q().some((_) => _.id === I && _.hidden), putAway: (I, _) => E(_ ? "hide" : "show", I), removeAlbum: (I) => E("remove", I), gave: (I, _) => {
    const se = e.player().address;
    se && (T(se, I, !0), Array.isArray(_) && g(se, _, !0), e.changed());
  }, buyBox: Ne, buyState: Ze, owned: qt, note: () => o, busy: () => k };
}
const Cf = "xtrata.radio.replace.v1", ur = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, ls = (e, t, n = "") => {
  const r = ur("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, iw = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function UB(e) {
  let n = (() => {
    try {
      const k = JSON.parse(e.store.get(Cf) || "null");
      return k && typeof k.old == "string" ? k : null;
    } catch {
      return null;
    }
  })();
  const r = (k) => {
    n = k, e.store.set(Cf, k ? JSON.stringify(k) : null), e.changed();
  };
  let s = null, o = !1, i = "", a = !1;
  function u(k) {
    o || (s == null ? void 0 : s.for) === k && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(k) + "&limit=1").then(
      (S) => {
        s = { for: k, n: Number.isSafeInteger(S == null ? void 0 : S.total) ? S.total : null, at: Date.now() };
      },
      () => {
        s = { for: k, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const d = () => !!n, f = () => !!(n != null && n.removed);
  function l(k) {
    k.listening && (i = "", r({ old: k.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function b(k) {
    var M;
    if (!n) return null;
    n.removed && k.listening === n.old && (n = { old: n.old }, e.store.set(Cf, JSON.stringify(n)));
    const S = [], T = (H, re) => S.push(ur("p", `Replacing your old player · step ${H} of 3 · ${re}`, "ppp-cyan")), O = () => ls("Stop · keep my old player", g, "quiet");
    if (k.listening && k.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      S.push(ur("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), k.phrase && !k.backedUp ? S.push(ur("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), ls("Back up my player · 24 words", e.backup, "primary")) : k.backedUp && S.push(ur("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const H = k.passkeyName ? `the one called “${k.passkeyName}”` : "the newest one";
      return S.push(ur("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${H}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), S.push(ls("Done", g, "quiet")), S;
    }
    if (!k.listening || n.removed)
      return n.removed ? (T(3, "claim your new player"), S.push(ur("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), S.push(ls("Hide this", g, "quiet")), S) : null;
    if (u(n.old), k.step === "locked" || k.step === "intro")
      return T(1, "empty it"), S.push(ur("p", "Unlock your old player so it can be emptied."), ls("Unlock my old player", e.unlock, "primary"), O()), S;
    const F = e.keepBoth(k), E = (H) => (T(1, "empty it"), S.push(ur("p", H, "ppp-warn")), F && S.push(ls("Keep both players instead", () => {
      g(), F();
    }, "primary")), S.push(O()), S);
    if (k.slot !== 0) return E("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return T(1, "empty it"), S.push(ur("p", "Checking what this player has…", "ppp-mute"), O()), S;
    if (s.n === null) return E("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return E(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((M = k.award) == null ? void 0 : M.state) === "claimed" && k.award.holds !== !1) return E("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (k.depositPending || k.entries.some((H) => ["prepared", "signed", "unknown", "pending"].includes(String(H.status))))
      return T(1, "empty it"), S.push(ur("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), O()), S;
    if (k.balance === void 0)
      return T(1, "empty it"), S.push(ur("p", "Checking what it holds…", "ppp-mute"), O()), S;
    if (k.balance > e.dust(k))
      return T(1, "empty it"), S.push(ur("p", `It holds ${iw(k.balance)} STX. Send it back${k.returnTo ? ` to ${e.who(k.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), k.returnTo || k.gift ? S.push(ls("Send everything back", e.returnAll, "primary")) : S.push(ur("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), ls("Connect Stacks wallet", Yu, "primary")), S.push(O()), S;
    T(2, "remove it from this device"), S.push(ur("p", k.balance > 0n ? `Empty ✓ (the ${iw(k.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), S.push(ur("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const B = ls(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (H) => {
        i = /cancel/i.test((H == null ? void 0 : H.message) || "") ? "" : (H == null ? void 0 : H.message) || "It was not removed.";
      }).finally(() => {
        a = !1, e.changed();
      }));
    }, "primary");
    return B.disabled = a || !!k.busy, S.push(B, O()), i && S.push(ur("p", i, "ppp-warn")), S;
  }
  return { active: d, claiming: f, start: l, stop: g, lines: b };
}
const cn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Pa = (e, t, n = "") => {
  const r = cn("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, DB = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) });
function FB(e) {
  const t = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, s = "", o = "", i = "", a = null;
  const u = (g) => {
    const b = (e.store.get(t(g)) || "").trim();
    return jn(b) && b !== g ? b : "";
  };
  async function d(g) {
    if (!r) {
      r = !0, e.changed();
      try {
        const b = encodeURIComponent(g), [k, S] = await Promise.all([e.json("/radio/release/songs?wallet=" + b), e.json("/radio/release/images?wallet=" + b)]);
        if (!Array.isArray(k == null ? void 0 : k.songs) || !Array.isArray(S == null ? void 0 : S.images)) throw new Error("unreadable");
        n = { for: g, at: Date.now(), error: "", view: {
          songs: k.songs.filter((T) => Number.isSafeInteger(T == null ? void 0 : T.id)).map((T) => ({ id: T.id, title: String(T.title ?? "") })),
          images: S.images.filter((T) => Number.isSafeInteger(T)),
          more: !!k.more || !!S.more
        } };
      } catch {
        n = { for: g, at: Date.now(), view: null, error: "Could not read what this player holds right now. Try again shortly." };
      } finally {
        r = !1, e.changed();
      }
    }
  }
  async function f(g, b) {
    if (!s) {
      s = g.id, o = "", e.changed();
      try {
        const k = await e.signGive(g.id, b, { title: g.title, copy: g.copy }), S = await e.json("/radio/release/give", DB(k));
        e.gave(S == null ? void 0 : S.albums, S == null ? void 0 : S.archived), o = `Given ✓ ${g.title} No. ${g.copy} is now in that player.`;
      } catch (k) {
        const S = (k == null ? void 0 : k.message) || "";
        o = /cancel/i.test(S) ? "" : S || "It was not given. Try again.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  function l(g) {
    const b = e.player();
    if (!b.address) return null;
    const k = b.address, S = [];
    if (S.push(cn("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !b.unlocked)
      return S.push(cn("p", "Unlock your player first.", "ppp-warn")), S;
    const T = u(k);
    if (a || (a = cn("input"), a.type = "text", a.placeholder = "SP… address of your other player", a.autocomplete = "off", a.spellcheck = !1, a.setAttribute("aria-label", "Address of the player to move to"), a.oninput = () => {
      i = a.value;
    }), !T) {
      a.value = i;
      const X = Pa("Move to this player", () => {
        const w = i.trim();
        if (!jn(w)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", e.changed();
          return;
        }
        if (w === k) {
          o = "That is this player itself. Enter the other player’s address.", e.changed();
          return;
        }
        e.store.set(t(k), w), i = "", o = "", e.changed();
      }, "tiny"), z = cn("div", "", "ppp-pick");
      return z.append(a, " ", X), S.push(z), o && S.push(cn("p", o, "ppp-warn")), S;
    }
    const O = cn("p", "Moving to ", "");
    if (O.append(cn("code", T, "ppp-addr-full"), " ", Pa("Change", () => {
      e.store.set(t(k), null), e.changed();
    }, "tiny")), S.push(O), !g) return S;
    const F = e.busy() || !!s, E = e.copies();
    S.push(cn("p", "1 · Your copies of editions", "ppp-cyan")), E.length || S.push(cn("p", "This player has no copies of editions.", "ppp-mute"));
    for (const X of E) {
      const z = cn("p", `${X.title} · No. ${X.copy} `, "");
      if (X.plays) z.append(cn("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const w = Pa(s === X.id ? "Confirm in the box below…" : "Give to that player", () => void f(X, T), "tiny");
        w.disabled = F, z.append(w);
      }
      S.push(z);
    }
    S.push(cn("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== k || n.error && Date.now() - n.at > 3e4) && (r || d(k));
    const B = e.sent(), M = e.record(), H = (X, z) => {
      const w = cn("p", `#${X} · ${z} `, ""), $ = B[String(X)];
      if ($) {
        w.append(cn("span", $.to === T ? "on its way ✓ " : `sent to ${$.to} `, "ppp-ok"));
        const W = cn("a", "tx");
        W.href = e.explorer($.txid), W.target = "_blank", W.rel = "noopener", w.append(W);
      } else {
        const W = Pa("Send", () => void e.sendInscription(X, T), "tiny");
        W.disabled = F, w.append(W);
      }
      return w;
    };
    if (!n || n.for !== k || r) S.push(cn("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) S.push(cn("p", n.error, "ppp-warn"), Pa("Try again", () => void d(k), "tiny"));
    else {
      const X = n.view;
      X.songs.length && S.push(cn("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const z of X.songs) S.push(H(z.id, `${z.title || "Song"} (song)`));
      for (const z of X.images) z !== M && S.push(H(z, "image"));
      X.more && S.push(cn("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    M !== null && S.push(H(M, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && M === null && S.push(cn("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), S.push(cn("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), S.push(cn("p", "3 · Last, the STX", "ppp-cyan"));
    const re = e.linked();
    if (re) S.push(cn("p", `This player is linked to ${re}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (e.returnTo() === T) S.push(cn("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      S.push(cn("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const X = Pa("Send returns to that player", () => e.setReturnTo(T), "tiny");
      X.disabled = F, S.push(X);
    }
    return S.push(cn("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && S.push(cn("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), S;
  }
  return { body: l };
}
const jB = "xtrata.xyz/radio/listener", RB = {
  join: "Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission",
  leave: "Take this wallet out of an Xtrata Music player; no spending permission",
  primary: "Make this wallet the main name of an Xtrata Music player; no spending permission",
  hide: "Hide this wallet from the public list of an Xtrata Music player; no spending permission",
  show: "Show this wallet in the public list of an Xtrata Music player; no spending permission",
  read: "Read my own Xtrata Music player, hidden wallets included; no spending permission"
}, tu = 10, aw = 7 * 24 * 60 * 60 * 1e3, z2 = (e) => ({
  domain: fr({ name: Gt(jB), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: Gt(RB[e.action]),
    action: Gt(e.action),
    listener: Gt(e.listener),
    wallet: Gt(e.wallet),
    issued: Fn(e.issued)
  })
}), zB = (e) => p0(g0(FC(z2(e))));
function VB(e, t) {
  try {
    if (typeof t != "string") return null;
    const n = t.replace(/^0x/, "");
    return /^[a-fA-F0-9]{130}$/.test(n) ? LI(TI(zB(e), t0(n)), Ko.Mainnet) : null;
  } catch {
    return null;
  }
}
function cw(e) {
  if (!e || !jn(e.listener) || !Array.isArray(e.members)) return null;
  const t = e.members.filter((o) => jn(o == null ? void 0 : o.wallet) && Number.isSafeInteger(o == null ? void 0 : o.joinedAt)).map((o) => ({ wallet: o.wallet, joinedAt: o.joinedAt, ...o.hidden ? { hidden: !0 } : {} })), n = e.primary, r = n && jn(n.wallet) && (n.source === "chosen" || n.source === "linked") ? { wallet: n.wallet, source: n.source, setAt: Number.isSafeInteger(n.setAt) ? n.setAt : null } : null, s = e.previous && jn(e.previous.wallet) && Number.isSafeInteger(e.previous.until) ? { wallet: e.previous.wallet, until: e.previous.until } : null;
  return {
    listener: e.listener,
    linked: jn(e.linked) ? e.linked : null,
    members: t,
    hiddenCount: Number.isSafeInteger(e.hiddenCount) && e.hiddenCount > 0 ? e.hiddenCount : 0,
    primary: r,
    previous: s,
    nextPrimaryAt: Number.isSafeInteger(e.nextPrimaryAt) ? e.nextPrimaryAt : null,
    own: e.own === !0
  };
}
const Ge = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, wr = (e, t, n = "tiny") => {
  const r = Ge("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Lf = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), nu = (e) => new Date(e).toLocaleDateString(void 0, { day: "numeric", month: "short" }), ru = (e) => /cancel|reject|denied|closed|not now/i.test(e), XB = /^[a-z0-9-]{1,48}\.[a-z]{2,16}$/i;
function GB(e) {
  let t = null, n = "", r = "", s = !1, o = 0;
  const i = /* @__PURE__ */ new Map();
  let a = !1, u = null, d = !1, f = "", l = "", g = "", b = !1, k = "", S = "", T = null, O = "", F = "", E = !1, B = "", M = null, H = null, re = !1, X = !1;
  const z = (ee, ye = !1) => {
    F = ee, E = ye, e.changed();
  }, w = (ee) => {
    k = ee, e.changed();
  };
  async function $(ee, ye = !1) {
    if (!(s || !ye && n === ee && Date.now() - o < 6e4 && !r)) {
      s = !0, e.changed();
      try {
        let ie;
        if (e.player().canSign) {
          const U = await e.readOwn();
          ie = (await e.json("/radio/listener", Lf({ request: U.request, listenerSignature: U.signature }))).view;
        } else ie = (await e.json("/radio/listener?listener=" + encodeURIComponent(ee))).view;
        const A = cw(ie);
        if (!A || A.listener !== ee) throw new Error("unreadable");
        t = A, n = ee, r = "";
      } catch {
        n = ee, r = "Could not read the wallets under this player right now.";
      } finally {
        o = Date.now(), s = !1, e.changed();
      }
    }
  }
  const W = (ee) => [ee, ...t != null && t.linked ? [t.linked] : [], ...(t == null ? void 0 : t.members.map((ye) => ye.wallet)) ?? []];
  async function R(ee) {
    if (!a) {
      a = !0, e.changed();
      try {
        await Promise.all(W(ee).map(async (ye) => {
          const ie = i.get(ye);
          if (!(ie != null && ie.songs && Date.now() - ie.at < 12e4))
            try {
              const A = await e.json("/radio/release/songs?wallet=" + encodeURIComponent(ye));
              if (!Array.isArray(A == null ? void 0 : A.songs)) throw new Error("unreadable");
              i.set(ye, { at: Date.now(), more: !!A.more, songs: A.songs.filter((U) => Number.isSafeInteger(U == null ? void 0 : U.id)).map((U) => ({ id: U.id, title: String(U.title ?? ""), artist: String(U.artist ?? "") })) });
            } catch {
              i.set(ye, { at: Date.now(), more: !1, songs: null });
            }
        }));
      } finally {
        a = !1, e.changed();
      }
    }
  }
  async function ne(ee) {
    const ye = await e.json("/radio/listener", Lf(ee)), ie = cw(ye == null ? void 0 : ye.view);
    ie && ie.listener === n ? t = ie : n && await $(n, !0);
  }
  async function J(ee) {
    const ye = await e.signWallet(ee.wallet, z2(ee)), ie = VB(ee, ye);
    if (ie === ee.wallet) return ye;
    if (!ie) throw new Error("The wallet did not sign. Nothing changed.");
    return S = ie, null;
  }
  const le = (ee = !1) => {
    u = ee ? "choose" : "about", d = ee, f = "", l = "", g = "", k = "", S = "", T = null, M && (M.value = ""), F = "", e.changed();
  }, He = () => {
    u = null, k = "", S = "", e.changed();
  };
  async function ze(ee) {
    const ye = g.trim();
    k = "";
    let ie = ye, A = "";
    if (XB.test(ye)) {
      b = !0, e.changed();
      try {
        ie = await e.resolveName(ye.toLowerCase()) ?? "";
      } catch {
        ie = "";
      } finally {
        b = !1;
      }
      if (!ie) {
        w(`Could not find a wallet for ${ye}. Check the name, or paste its SP address instead.`);
        return;
      }
      A = ye.toLowerCase();
    }
    if (!jn(ie)) {
      w("Enter the wallet’s SP address, or its .btc name.");
      return;
    }
    if (ie === ee) {
      w("That is this player itself. Enter another wallet.");
      return;
    }
    if (W(ee).includes(ie)) {
      w(`${e.who(ie)} is under this player already.`);
      return;
    }
    f = ie, l = A || e.nameOf(ie) || "", u = "sign", k = "", S = "", e.changed();
  }
  async function C(ee) {
    if (!O) {
      O = "join", k = "", S = "", e.changed();
      try {
        const ye = { action: "join", listener: ee, wallet: f, issued: e.now() }, ie = await J(ye);
        if (!ie) return;
        u = "confirm", e.changed();
        const A = await e.signListener("join", f, l || e.nameOf(f), ye.issued);
        if (A.request.issued !== ye.issued || A.request.wallet !== f || A.request.listener !== ee) throw new Error("The box signed something different. Nothing changed: try again.");
        await ne({ request: A.request, walletSignature: ie, listenerSignature: A.signature }), T = f, u = "done", i.delete(f), R(ee);
      } catch (ye) {
        const ie = (ye == null ? void 0 : ye.message) || "";
        u = "sign", k = ru(ie) ? "Stopped. Nothing changed. Sign again when you are ready." : ie || "Nothing changed. Try again.";
      } finally {
        O = "", e.changed();
      }
    }
  }
  function P(ee, ye) {
    const ie = Ge("div", "", "ppp-walk"), A = { about: 1, choose: 2, sign: 3, confirm: 4, done: 4 }[u];
    ie.append(Ge("p", u === "done" ? "Added ✓" : `Add a wallet · step ${A} of 4`, "ppp-walk-step"));
    const U = e.busy() || !!O, oe = () => wr(u === "done" ? "Finished" : "Cancel", He, "tiny");
    if (u === "about") {
      ie.append(
        Ge("p", "What joining means", "ppp-walk-title"),
        Ge("p", "⚠ Anyone can see that a joined wallet and this player belong to the same holder. You can hide it from your list later, and its songs still count.", "ppp-warn"),
        Ge("p", "This player can sign compilations of the songs a joined wallet holds."),
        Ge("p", "Either side can take the wallet out at any time. Nothing made before is undone, and its songs stop counting for anything new."),
        Ge("p", "Only add a wallet of yours, or of someone you make music with.", "ppp-mute")
      );
      const ke = Ge("div", "", "ppp-walk-actions");
      return ke.append(wr("I understand, continue", () => {
        u = "choose", e.changed();
      }, "primary"), " ", oe()), ie.append(ke), ie;
    }
    if (u === "choose") {
      ie.append(Ge("p", d ? "Which wallet next?" : "Which wallet?", "ppp-walk-title"));
      const ke = Ge("ol", "", "ppp-walk-list");
      ke.append(
        Ge("li", "Open Xverse or Leather from your browser’s toolbar and switch to the wallet you want to add. Use the extension’s own account menu: this page’s Switch button changes something else."),
        Ge("li", "Enter that wallet’s .btc name, or copy its address (starting SP) from the extension.")
      ), ie.append(ke), e.hasStacksWallet() || ie.append(Ge("p", "This browser has no Xverse or Leather. Open the radio in the browser where you use them.", "ppp-warn")), M || (M = Ge("input"), M.type = "text", M.placeholder = "name.btc or SP… address", M.autocomplete = "off", M.spellcheck = !1, M.setAttribute("aria-label", "The .btc name or address of the wallet to add"), M.oninput = () => {
        g = M.value;
      }, M.onkeydown = (Dt) => {
        Dt.key === "Enter" && ze(ee);
      }), document.activeElement !== M && (M.value = g);
      const Ue = wr(b ? "Looking up…" : "Next", () => void ze(ee), "primary");
      Ue.disabled = b;
      const it = Ge("div", "", "ppp-pick");
      it.append(M, " ", Ue), ie.append(it), k && ie.append(Ge("p", k, "ppp-warn"));
      const xt = Ge("div", "", "ppp-walk-actions");
      return xt.append(oe()), ie.append(xt), ie;
    }
    const Ee = `${l ? l + " · " : ""}${f}`;
    if (u === "sign") {
      if (ie.append(Ge("p", "Sign in Xverse or Leather", "ppp-walk-title"), Ge("p", "Adding:"), Ge("code", Ee, "ppp-addr-full")), S) {
        ie.append(Ge("p", `Xverse or Leather signed as ${e.who(S)} (${S}), not the wallet above: it was still on that account. Nothing changed.`, "ppp-warn"));
        const xt = Ge("div", "", "ppp-walk-actions"), Dt = wr(`Add ${e.who(S)} instead`, () => {
          if (S === ee || W(ee).includes(S)) {
            w(`${e.who(S)} is ${S === ee ? "this player itself" : "under this player already"}. Switch the extension to the wallet above, then sign again.`);
            return;
          }
          f = S, l = e.nameOf(S) || "", S = "", k = "", e.changed();
        }, "tiny");
        return xt.append(wr("I switched: sign again", () => void C(ee), "primary"), " ", Dt, " ", oe()), ie.append(xt), k && ie.append(Ge("p", k, "ppp-warn")), ie;
      }
      ie.append(Ge("p", "Make sure Xverse or Leather is on this wallet, then tap Sign. The extension asks you to sign “Join this wallet to an Xtrata Music player as the same holder…”. It is a signature, not a payment: nothing is spent.", "ppp-mute"));
      const ke = Ge("div", "", "ppp-walk-actions"), Ue = wr(O ? "Waiting for Xverse or Leather…" : "Sign", () => void C(ee), "primary");
      Ue.disabled = U;
      const it = wr("Change wallet", () => {
        u = "choose", k = "", e.changed();
      }, "tiny");
      return it.disabled = !!O, ke.append(Ue, " ", it, " ", oe()), ie.append(ke), O && ie.append(Ge("p", "Look for the Xverse or Leather window. If nothing opened, click the extension’s icon in the toolbar.", "ppp-mute")), k && ie.append(Ge("p", k, "ppp-warn")), ie;
    }
    if (u === "confirm") {
      ie.append(
        Ge("p", "Now confirm in your player", "ppp-walk-title"),
        Ge("p", "Xverse or Leather signed ✓", "ppp-ok"),
        Ge("p", "Your player’s box is lit up higher on this page. Check the address there and tap “Add it”.")
      );
      const ke = Ge("div", "", "ppp-walk-actions");
      return ke.append(wr("Show me the box", () => e.showBox(), "primary")), ie.append(ke), ie;
    }
    const Se = T, Ye = ye.members.find((ke) => ke.wallet === Se), ot = i.get(Se);
    ie.append(Ge("p", `${e.who(Se)} is under your player`, "ppp-walk-title")), ie.append(Ge("p", ot ? ot.songs ? `${ot.songs.length}${ot.more ? "+" : ""} song${ot.songs.length === 1 ? "" : "s"} now count as this player’s.` : "Its songs could not be read right now: they show below once they can." : "Checking its songs…", ot != null && ot.songs ? "ppp-ok" : "ppp-mute")), Ye && ie.append(Ge("p", `It can be your main name from ${nu(Math.max(Ye.joinedAt + aw, ye.nextPrimaryAt ?? 0))}.`, "ppp-mute"));
    const Qe = Ge("div", "", "ppp-walk-actions");
    return ye.members.length < tu && Qe.append(wr("Add another wallet", () => le(!0), "primary"), " "), Qe.append(oe()), ie.append(Qe), ye.members.length < tu && ie.append(Ge("p", "For another wallet, switch Xverse or Leather to it first.", "ppp-mute")), ie;
  }
  async function de(ee, ye) {
    if (!O) {
      O = "primary" + ye, S = "", z(`Step 1 of 2: sign in Xverse or Leather as ${e.who(ye)}. Switch to that wallet in the extension first.`, !0);
      try {
        const ie = { action: "primary", listener: ee, wallet: ye, issued: e.now() }, A = await J(ie);
        if (!A) {
          z(`Xverse or Leather signed as ${e.who(S)}, not ${e.who(ye)}. Switch to ${e.who(ye)} in the extension, then tap Make main name again.`);
          return;
        }
        z("Step 2 of 2: tap “Make it the main name” in your player’s box (lit up above).", !0);
        const U = await e.signListener("primary", ye, e.nameOf(ye), ie.issued);
        await ne({ request: U.request, walletSignature: A, listenerSignature: U.signature }), z(`Main name set ✓ Your player now shows as ${e.who(ye)}.`, !0);
      } catch (ie) {
        const A = (ie == null ? void 0 : ie.message) || "";
        z(ru(A) ? "Stopped. Nothing changed." : A || "Nothing changed. Try again.");
      } finally {
        O = "", e.changed();
      }
    }
  }
  async function Ie(ee, ye, ie) {
    if (!O) {
      O = ee + ye, z("Tap to confirm in your player’s box (lit up above).", !0);
      try {
        const A = await e.signListener(ee, ye, e.nameOf(ye));
        await ne({ request: A.request, listenerSignature: A.signature }), ee === "leave" && i.delete(ye), z(ie, !0);
      } catch (A) {
        const U = (A == null ? void 0 : A.message) || "";
        z(ru(U) ? "Stopped. Nothing changed." : U || "Nothing changed. Try again.");
      } finally {
        O = "", e.changed();
      }
    }
  }
  async function Ne(ee) {
    var ye;
    if (!O) {
      O = "out" + ee, S = "", z(`Sign in Xverse or Leather as ${e.who(ee)}. Switch to that wallet in the extension first.`, !0);
      try {
        const ie = { action: "leave", listener: "", wallet: ee, issued: e.now() }, A = await J(ie);
        if (!A) {
          z(`Xverse or Leather signed as ${e.who(S)}, not ${e.who(ee)}. Switch to it in the extension, then try again.`);
          return;
        }
        const U = await e.json("/radio/listener", Lf({ request: ie, walletSignature: A }));
        B = "", H && (H.value = ""), (ye = U == null ? void 0 : U.view) != null && ye.listener && U.view.listener === n && await $(n, !0), z(`Taken out ✓ ${e.who(ee)} is no longer under that player.`, !0);
      } catch (ie) {
        const A = (ie == null ? void 0 : ie.message) || "";
        z(ru(A) ? "Stopped. Nothing changed." : A || "Nothing changed. Try again.");
      } finally {
        O = "", e.changed();
      }
    }
  }
  function Ze() {
    const ee = e.player().root;
    if (!t || t.listener !== ee) return "";
    const ye = t.members.length, ie = t.primary ? e.who(t.primary.wallet) : "";
    return ie ? `${ie}${ye ? ` + ${ye} wallet${ye === 1 ? "" : "s"}` : ""}` : ye ? `${ye} wallet${ye === 1 ? "" : "s"}` : "";
  }
  function qt(ee) {
    var fe;
    const ye = e.player();
    if (!ye.root) return null;
    const ie = ye.root;
    if (ye.canSign && (n !== ie || !s && r && Date.now() - o > 3e4 || Date.now() - o > 6e4) && $(ie), !ee) return [];
    const A = [];
    if (!ye.unlocked)
      return A.push(Ge("p", "Unlock your player first.", "ppp-warn")), A;
    if (!ye.canSign)
      return A.push(Ge("p", "The listening wallet box needs an update before wallets can be joined. Try again shortly.", "ppp-warn")), A;
    if (s && !t)
      return A.push(Ge("p", "Checking the wallets under this player…", "ppp-mute")), A;
    if (r || !t || t.listener !== ie)
      return A.push(Ge("p", r || "Checking…", "ppp-warn"), wr("Try again", () => void $(ie, !0))), A;
    const U = t, oe = e.busy() || !!O, Ee = e.now();
    if (u)
      return A.push(P(ie, U)), A;
    A.push(Ge("p", "Your other Stacks wallets, under this player: their names and songs in one place, as one holder.", "ppp-mute"));
    const Se = Ge("p", "Main name: ");
    U.primary ? Se.append(Ge("strong", e.who(U.primary.wallet)), U.primary.source === "linked" ? " (your linked wallet)" : "") : Se.append(Ge("span", "none yet (the player shows under its own address)", "ppp-mute")), A.push(Se), U.previous && A.push(Ge("p", `Previously ${e.who(U.previous.wallet)}, shown beside it until ${nu(U.previous.until)}.`, "ppp-mute")), U.nextPrimaryAt && A.push(Ge("p", `The main name can change again from ${nu(U.nextPrimaryAt)} (once a week).`, "ppp-mute"));
    const Ye = Ge("div", "", "ppp-umbrella-list"), ot = (Q) => {
      var ge;
      return ((ge = U.primary) == null ? void 0 : ge.wallet) === Q;
    }, Qe = (Q, ge) => {
      if (ot(Q)) return Ge("span", "main name ✓", "ppp-ok");
      const Le = Math.max(ge !== null ? ge + aw : 0, U.nextPrimaryAt ?? 0);
      if (Le > Ee) return Ge("span", `main name from ${nu(Le)}`, "ppp-mute");
      const ht = wr(O === "primary" + Q ? "Signing…" : "Make main name", () => void de(ie, Q));
      return ht.disabled = oe, ht;
    }, ke = (Q, ge, Le) => {
      const ht = Ge("div", "", "ppp-umbrella-row"), be = Ge("div", "", "ppp-umbrella-who");
      be.append(Ge("strong", e.who(Q)), Ge("span", " · " + ge, "ppp-mute"), Ge("code", Q, "ppp-addr-full"));
      const I = Ge("div", "", "ppp-umbrella-act");
      return I.append(...Le), ht.append(be, I), ht;
    };
    U.linked && Ye.append(ke(U.linked, "linked to this player", [Qe(U.linked, null)]));
    for (const Q of U.members) {
      const ge = wr(Q.hidden ? "Show" : "Hide", () => void Ie(Q.hidden ? "show" : "hide", Q.wallet, Q.hidden ? "Shown ✓ It is listed with your player again." : "Hidden ✓ It is off the public list, and still yours here."));
      ge.disabled = oe || !Q.hidden && ot(Q.wallet), !Q.hidden && ot(Q.wallet) && (ge.title = "The wallet with the main name is always shown.");
      const Le = wr(O === "leave" + Q.wallet ? "Confirm…" : "Take out", () => void Ie("leave", Q.wallet, `Taken out ✓ ${e.who(Q.wallet)} is no longer under this player. Anything made before stays.`));
      Le.disabled = oe, Ye.append(ke(Q.wallet, Q.hidden ? "hidden" : "joined", [Qe(Q.wallet, Q.joinedAt), ge, Le]));
    }
    if (A.push(Ye), A.push(Ge("p", `${U.members.length} of ${tu} wallets joined. Album wallets are part of your player already and never count.`, "ppp-mute")), A.push(Ge("p", ((fe = U.primary) == null ? void 0 : fe.source) === "chosen" ? `Your plays, likes and awards are credited to ${e.who(U.primary.wallet)}, your main name. Returns still go only to ${U.linked ? e.who(U.linked) : "where the money came from"}.` : "Choose a main name and your plays, likes and awards are credited to it. Returns never move: they still go only to your linked wallet.", "ppp-mute")), U.members.length < tu) {
      const Q = wr("＋ Add a wallet", () => le(), "primary ppp-umbrella-add");
      Q.disabled = oe, A.push(Q);
    }
    F && A.push(Ge("p", F, E ? "ppp-ok" : "ppp-warn"));
    const Ue = Ge("details", "", "ppp-umbrella-fold");
    Ue.open = re, Ue.ontoggle = () => {
      re !== Ue.open && (re = Ue.open, e.changed());
    };
    const it = W(ie);
    let xt = 0, Dt = 0, D = 0;
    for (const Q of it) {
      const ge = i.get(Q);
      ge && (D++, ge.songs ? xt += ge.songs.length : Dt++);
    }
    if (Ue.append(Ge("summary", D === it.length ? `Songs across your wallets (${xt}${Dt ? "+" : ""})` : "Songs across your wallets")), re) {
      it.some((ge) => !i.has(ge)) && !a && R(ie);
      for (const ge of it) {
        const Le = i.get(ge), ht = ge === ie ? "this player" : e.who(ge);
        if (!Le) {
          Ue.append(Ge("p", `${ht}: checking…`, "ppp-mute"));
          continue;
        }
        if (!Le.songs) {
          Ue.append(Ge("p", `${ht}: unavailable right now`, "ppp-warn"));
          continue;
        }
        const be = Ge("p", "");
        if (be.append(Ge("strong", ht), ` · ${Le.songs.length}${Le.more ? "+" : ""} song${Le.songs.length === 1 ? "" : "s"}`), Ue.append(be), Le.songs.length) {
          const I = Ge("ul", "", "ppp-umbrella-songs");
          for (const _ of Le.songs.slice(0, 40)) I.append(Ge("li", `#${_.id} · ${_.title || "Song"}${_.artist ? ` · ${_.artist}` : ""}`));
          Le.songs.length > 40 && I.append(Ge("li", `and ${Le.songs.length - 40} more`, "ppp-mute")), Ue.append(I);
        }
      }
      D === it.length && Ue.append(Ge("p", Dt ? `${xt} songs so far; ${Dt} wallet${Dt === 1 ? "" : "s"} could not be read.` : `${xt} songs in all, under one holder.`, "ppp-mute"));
      const Q = wr("Look again", () => {
        i.clear(), R(ie);
      });
      Q.disabled = a, Ue.append(Q);
    }
    A.push(Ue);
    const ae = Ge("details", "", "ppp-umbrella-fold");
    if (ae.open = X, ae.ontoggle = () => {
      X !== ae.open && (X = ae.open, e.changed());
    }, ae.append(Ge("summary", "A wallet of yours under someone else’s player?")), X) {
      ae.append(Ge("p", "The wallet itself can step out. Switch Xverse or Leather to it, enter its address, and sign.", "ppp-mute")), H || (H = Ge("input"), H.type = "text", H.placeholder = "SP… address of your wallet", H.autocomplete = "off", H.spellcheck = !1, H.setAttribute("aria-label", "Address of your wallet to take out"), H.oninput = () => {
        B = H.value;
      }), document.activeElement !== H && (H.value = B);
      const Q = wr(O.startsWith("out") ? "Signing…" : "Take it out", () => {
        const Le = B.trim();
        if (!jn(Le)) {
          z("Enter a Stacks address starting SP.");
          return;
        }
        Ne(Le);
      });
      Q.disabled = oe;
      const ge = Ge("div", "", "ppp-pick");
      ge.append(H, " ", Q), ae.append(ge);
    }
    return A.push(ae), A;
  }
  function nt() {
    const ee = e.player().root;
    return !ee || !t || t.listener !== ee ? null : W(ee).map((ye) => ({ wallet: ye, songs: i.has(ye) ? i.get(ye).songs : void 0 }));
  }
  function Ae() {
    const ee = e.player().root;
    ee && (i.clear(), (t == null ? void 0 : t.listener) === ee ? R(ee) : $(ee).then(() => {
      (t == null ? void 0 : t.listener) === ee && R(ee);
    }));
  }
  return {
    body: qt,
    summary: Ze,
    songsByWallet: nt,
    readSongs: Ae,
    mainWallet: () => {
      var ee;
      return (ee = t == null ? void 0 : t.primary) == null ? void 0 : ee.wallet;
    },
    /** The main name the player CHOSE (stage 2: plays, likes and awards are credited to it), or undefined. */
    chosenMain: () => {
      var ye;
      const ee = e.player().root;
      return ee && (t == null ? void 0 : t.listener) === ee && ((ye = t.primary) == null ? void 0 : ye.source) === "chosen" ? t.primary.wallet : void 0;
    },
    /** The player's other wallets (linked, then joined, hidden ones included), or null while not read yet. */
    otherWallets: () => {
      const ee = e.player().root;
      return ee && (t == null ? void 0 : t.listener) === ee ? [...t.linked ? [t.linked] : [], ...t.members.map((ye) => ye.wallet)] : null;
    },
    walking: () => u !== null,
    refresh: () => {
      n = "", i.clear(), e.changed();
    }
  };
}
const gt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, So = (e, t, n = "tiny") => {
  const r = gt("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, qB = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), YB = (e) => /cancel|reject|denied|closed|not now/i.test(e);
function KB(e) {
  let t = null, n = [], r = "", s = "", o = "", i = "", a = !1, u = null, d = !1, f = null;
  const l = {};
  function g(E, B, M, H, re, X) {
    let z = l[E];
    return z || (z = gt("input"), z.type = "text", z.placeholder = B, z.autocomplete = "off", z.maxLength = H, z.setAttribute("aria-label", M), z.oninput = () => X(z.value), l[E] = z), document.activeElement !== z && (z.value = re()), z;
  }
  function b(E, B = !1) {
    !B && (f == null ? void 0 : f.for) === E && Date.now() - f.at < 6e4 || (f = { for: E, list: (f == null ? void 0 : f.for) === E ? f.list : [], at: Date.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(E)).then(
      (M) => {
        Array.isArray(M == null ? void 0 : M.releases) && (f = { for: E, at: Date.now(), list: M.releases.filter((H) => typeof (H == null ? void 0 : H.id) == "string" && typeof (H == null ? void 0 : H.title) == "string" && H.compilation) });
      },
      () => {
      }
    ).finally(e.changed));
  }
  const k = () => {
    t = "kind", n = [], r = "", o = "", i = "", u = null, d = !1;
    const E = e.mainWallet();
    s = E ? e.who(E) : "";
    for (const B of Object.keys(l)) l[B].value = "";
    e.readSongs(), e.changed();
  }, S = () => {
    t = null, i = "", e.changed();
  };
  async function T(E, B) {
    if (a) return;
    let M;
    try {
      M = w0({ title: r.trim(), subtitle: s.trim(), tracks: [...n], cover: /^\d{1,9}$/.test(o.trim().replace(/^#/, "")) ? Number(o.trim().replace(/^#/, "")) : null });
    } catch (re) {
      i = re.message, t = "name", e.changed();
      return;
    }
    const H = new Set(n.map((re) => {
      var X;
      return (X = B.find((z) => {
        var w;
        return (w = z.songs) == null ? void 0 : w.some(($) => $.id === re);
      })) == null ? void 0 : X.wallet;
    }).filter(Boolean)).size;
    a = !0, i = "", e.changed();
    try {
      const re = await e.sign(M, H), X = await e.json("/radio/release/create", qB({ definition: re.definition, request: re.request, signature: re.signature, compilation: !0 }));
      u = { id: String(X.id), title: String(X.title ?? M.title), existing: !!X.existing }, t = "done", b(E, !0);
    } catch (re) {
      const X = (re == null ? void 0 : re.message) || "";
      i = YB(X) ? "Stopped. Nothing was made. Confirm again when you are ready." : X || "Nothing was made. Try again.";
    } finally {
      a = !1, e.changed();
    }
  }
  function O(E) {
    const B = gt("div", "", "ppp-walk"), M = e.songs(), H = { kind: 0, pick: 1, name: 2, sign: 3, done: 3 }[t];
    B.append(gt("p", t === "done" ? "Made ✓" : t === "kind" ? "Make an album" : `Free album · step ${H} of 3`, "ppp-walk-step"));
    const re = (...ne) => {
      const J = gt("div", "", "ppp-walk-actions");
      return J.append(...ne), J;
    }, X = () => So(t === "done" ? "Finished" : "Cancel", S), z = (ne) => M == null ? void 0 : M.flatMap((J) => J.songs ?? []).find((J) => J.id === ne);
    if (t === "kind") {
      B.append(gt("p", "What are you making?", "ppp-walk-title"));
      const ne = (J, le, He, ze) => {
        const C = gt("button", "", "ppp-compile-kind " + ze);
        return C.type = "button", C.append(gt("b", J), gt("span", le)), C.onclick = He, C;
      };
      return B.append(
        ne("An edition for the shop", "CD or vinyl, numbered copies, a price, in the record shop. Each sale is split equally by song between the wallets that hold them. Made in Masters.", () => {
          t = null, e.changed(), e.openMasters();
        }, "is-primary"),
        ne("A free album to share", "A link anyone can add to their player for free. Each play pays whichever wallet holds that song. No price, no copies.", () => {
          t = "pick", i = "", e.changed();
        }, ""),
        re(X())
      ), B;
    }
    if (t === "pick") {
      if (B.append(
        gt("p", "Pick the songs", "ppp-walk-title"),
        gt("p", `Tap songs in the order they should play (up to ${zc}). Tap one again to take it out.`, "ppp-mute")
      ), !M)
        return B.append(gt("p", "Reading your wallets…", "ppp-mute"), re(X())), B;
      for (const J of M) {
        const le = J.wallet === E ? "this player" : e.who(J.wallet);
        if (J.songs === void 0) {
          B.append(gt("p", `${le}: checking…`, "ppp-mute"));
          continue;
        }
        if (J.songs === null) {
          B.append(gt("p", `${le}: unavailable right now (its songs are not offered)`, "ppp-warn"));
          continue;
        }
        if (!J.songs.length) continue;
        const He = gt("p", "");
        He.append(gt("strong", le), ` · ${J.songs.length} song${J.songs.length === 1 ? "" : "s"}`), B.append(He);
        const ze = gt("div", "", "ppp-compile-songs");
        for (const C of J.songs) {
          const P = n.indexOf(C.id), de = gt("button", "", "ppp-compile-song" + (P >= 0 ? " is-on" : ""));
          de.type = "button", de.append(gt("i", P >= 0 ? String(P + 1) : "+"), gt("b", C.title || "Song"), gt("span", `${C.artist ? C.artist + " · " : ""}#${C.id}`)), de.onclick = () => {
            const Ie = n.indexOf(C.id);
            if (Ie >= 0) n.splice(Ie, 1);
            else if (n.length >= zc) {
              i = `An album holds up to ${zc} songs.`, e.changed();
              return;
            } else n.push(C.id);
            i = "", e.changed();
          }, ze.append(de);
        }
        B.append(ze);
      }
      M.every((J) => J.songs !== void 0) && !M.some((J) => {
        var le;
        return (le = J.songs) == null ? void 0 : le.length;
      }) && B.append(gt("p", "No songs found in your wallets yet.", "ppp-mute")), i && B.append(gt("p", i, "ppp-warn"));
      const ne = So(n.length ? `Next · ${n.length} song${n.length === 1 ? "" : "s"}` : "Next", () => {
        t = "name", i = "", e.changed();
      }, "primary");
      return ne.disabled = !n.length, B.append(re(ne, X(), So("Look again", () => e.readSongs()))), B;
    }
    if (t === "name") {
      B.append(gt("p", "Name it", "ppp-walk-title"));
      const ne = (le, He, ze = "") => {
        const C = gt("label", "", "ppp-compile-field");
        return C.append(gt("span", le), He), ze && C.append(gt("small", ze, "ppp-mute")), C;
      };
      B.append(
        ne("Title", g("title", "e.g. From the collection", "Album title", 60, () => r, (le) => {
          r = le;
        })),
        ne("By", g("by", "Your name", "Shown under the title", 80, () => s, (le) => {
          s = le;
        }), "Shown under the title."),
        ne("Cover (optional)", g("cover", "#1234", "Cover inscription number", 10, () => o, (le) => {
          o = le;
        }), "An image’s number. Left empty, the first song’s artwork fronts it.")
      );
      const J = gt("ol", "", "ppp-compile-order");
      for (const le of n) {
        const He = z(le);
        J.append(gt("li", `${(He == null ? void 0 : He.title) || "Song"} · #${le}`));
      }
      return B.append(gt("p", "In this order:", "ppp-mute"), J), i && B.append(gt("p", i, "ppp-warn")), B.append(re(
        So("Next", () => {
          if (!r.trim()) {
            i = "Give it a title.", e.changed();
            return;
          }
          if (o.trim() && !/^#?\d{1,9}$/.test(o.trim())) {
            i = "A cover is an inscription number, like #1234. Or leave it empty.", e.changed();
            return;
          }
          t = "sign", i = "", e.changed();
        }, "primary"),
        So("Back", () => {
          t = "pick", i = "", e.changed();
        }),
        X()
      )), B;
    }
    if (t === "sign") {
      B.append(gt("p", "Confirm in your player", "ppp-walk-title"));
      const ne = gt("p", "");
      ne.append(gt("strong", `“${r.trim()}”`), `${s.trim() ? " · " + s.trim() : ""} · ${n.length} song${n.length === 1 ? "" : "s"}`), B.append(
        ne,
        gt("p", "Tap “Make the album”, then confirm in your player’s box (it lights up). No Xverse or Leather needed: the wallets you joined already agreed to this.", "ppp-mute"),
        gt("p", "Listeners can add it to their player. Each play pays whichever of your wallets holds that song. It is free to add for now.", "ppp-mute")
      ), i && B.append(gt("p", i, "ppp-warn"));
      const J = So(a ? "Confirm in the box…" : "Make the album", () => void T(E, M ?? []), "primary");
      J.disabled = a || e.busy();
      const le = So("Show me the box", () => e.showBox());
      return B.append(re(J, ...a ? [le] : [So("Back", () => {
        t = "name", i = "", e.changed();
      })], X())), B;
    }
    const w = u;
    B.append(
      gt("p", `${w.existing ? "It was made already" : "Made"}: “${w.title}”`, "ppp-walk-title"),
      gt("p", "Share its link. Anyone who opens it can add it to their player.", "ppp-mute")
    );
    const $ = e.link(w.id), W = gt("a", $, "ppp-addr-full");
    W.href = $, W.target = "_blank", W.rel = "noopener", B.append(W);
    const R = So(d ? "Copied ✓" : "Copy link", () => {
      e.copy($).then((ne) => {
        d = ne, e.changed();
      });
    }, "primary");
    return B.append(re(R, So("Make another", k), X())), B;
  }
  function F(E) {
    const B = e.player();
    if (!B.root) return null;
    if (!E) return [];
    const M = B.root;
    if (!B.unlocked) return [gt("p", "Unlock your player first.", "ppp-warn")];
    if (!B.canSign) return [gt("p", "The listening wallet box needs an update before it can make albums. Try again shortly.", "ppp-warn")];
    if (t) return [O(M)];
    b(M);
    const H = [
      gt("p", "Put songs from all your wallets together as one album: the player, your linked wallet and every wallet under it. Sell it as an edition in the shop, or share it free. Your player signs it alone, so it works on your phone too.", "ppp-mute")
    ], re = So("♫ Make an album", k, "primary ppp-umbrella-add");
    if (re.disabled = e.busy(), H.push(re), (f == null ? void 0 : f.for) === M && f.list.length) {
      H.push(gt("p", "Albums made from your wallets", "ppp-cyan"));
      for (const X of f.list) {
        const z = gt("p", ""), w = gt("a", X.title);
        w.href = e.link(X.id), w.target = "_blank", w.rel = "noopener", z.append(w, gt("span", ` · ${X.tracks.length} song${X.tracks.length === 1 ? "" : "s"}`, "ppp-mute")), H.push(z);
      }
    }
    return H;
  }
  return { body: F, walking: () => t !== null };
}
const De = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, nr = (e, t, n, r) => {
  const s = De("button", e, t);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, WB = (e) => [...e].reduce((t, n) => t * 31 + n.charCodeAt(0) >>> 0, 7) % 360, ou = (e) => String(e).padStart(2, "0"), lw = (e) => e <= 1 ? 1 : e <= 4 ? 2 : e <= 9 ? 3 : Math.ceil(Math.sqrt(e)), JB = (e) => e <= 8 ? 1 : 2;
function ZB(e) {
  let t = [...e].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    t = t * 1103515245 + 12345 >>> 0, n.push(1 + (t >>> 16) % 4);
  return n;
}
const uw = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, QB = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Tf = (e, t, n) => Math.min(n, Math.max(t, e)), eM = (e, t) => {
  const n = t ? 180 : 0;
  return n + Math.round((e - n) / 360) * 360;
}, su = (e) => Math.cos(e * Math.PI / 180) > 0;
function V2(e) {
  const t = e.layout === "shop", n = De("section", t ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", t ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", a = !1, u = "", d = !1;
  const f = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let l = f(), g = f(), b = 0, k = 0, S = null;
  function T() {
    if (!S) return;
    const A = l, { body: U, zoom: oe, faces: Ee } = S;
    if (oe.style.transform = `translate(${A.panX.toFixed(1)}px, ${A.panY.toFixed(1)}px) scale(${A.zoom.toFixed(3)})`, S.cd) {
      U.style.transformOrigin = `${(50 - 50 * A.lid).toFixed(2)}% 50%`, U.style.transform = `translateX(${(A.shift * 100).toFixed(2)}%) rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const Se = -178 * A.lid;
      Ee.lid && (Ee.lid.style.transform = `translateZ(6px) rotateY(${Se.toFixed(2)}deg)`);
      const Ye = su(A.yaw), ot = su(A.yaw + Se);
      O(Ee.tray, Ye), O(Ee.rear, !Ye), O(Ee.out, ot && (A.lid > 0.02 || Ye)), O(Ee.in, !ot && A.lid > 0.02);
    } else {
      U.style.transform = `rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const Se = su(A.yaw);
      O(Ee.front, Se), O(Ee.back, !Se), Ee.rec && (Ee.rec.style.transform = `translateX(${(A.rec * 100).toFixed(2)}%) translateZ(0)`), Ee.wrap && (Ee.wrap.style.transform = `translateX(${(-40 * Math.max(0, A.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const O = (A, U) => {
    if (!A) return;
    const oe = U ? "" : "hidden";
    A.style.visibility !== oe && (A.style.visibility = oe);
  };
  function F(A) {
    b = 0;
    const U = k ? Math.min(0.05, (A - k) / 1e3) : 1 / 60;
    k = A;
    const oe = QB() ? 1 : 1 - Math.exp(-U * 9);
    let Ee = !1;
    for (const Se of Object.keys(l)) {
      const Ye = g[Se] - l[Se];
      Math.abs(Ye) < (Se === "zoom" || Se === "lid" || Se === "rec" || Se === "shift" ? 1e-3 : 0.05) ? l[Se] = g[Se] : (l[Se] += Ye * oe, Ee = !0);
    }
    T(), Ee ? b = requestAnimationFrame(F) : k = 0;
  }
  const E = () => {
    b || (k = 0, b = requestAnimationFrame(F));
  }, B = () => {
    l = { ...g }, T();
  };
  function M(A) {
    const U = /* @__PURE__ */ new Map();
    let oe = null, Ee = !1, Se = 0;
    const Ye = () => {
      const [ke, Ue] = [...U.values()];
      return ke && Ue ? Math.hypot(ke.x - Ue.x, ke.y - Ue.y) : 0;
    }, ot = () => {
      const [ke] = [...U.values()];
      oe = { x: ke.x, y: ke.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: Ye(), zoom: g.zoom };
    };
    A.addEventListener("pointerdown", (ke) => {
      U.set(ke.pointerId, { x: ke.clientX, y: ke.clientY }), U.size === 1 && (Ee = !1), ot();
    }), A.addEventListener("pointermove", (ke) => {
      if (!U.has(ke.pointerId) || !oe) return;
      if (U.set(ke.pointerId, { x: ke.clientX, y: ke.clientY }), U.size >= 2) {
        const xt = Ye();
        oe.dist > 0 && (g.zoom = Tf(oe.zoom * (xt / oe.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), Ee = !0, B());
        return;
      }
      const Ue = ke.clientX - oe.x, it = ke.clientY - oe.y;
      if (!(!Ee && Math.hypot(Ue, it) < 6)) {
        if (!Ee) {
          Ee = !0;
          try {
            A.setPointerCapture(ke.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = oe.panX + Ue, g.panY = oe.panY + it) : (g.yaw = oe.yaw + Ue * 0.6, ke.pointerType === "mouse" && (g.pitch = Tf(oe.pitch - it * 0.3, -35, 35))), B();
      }
    });
    const Qe = (ke) => {
      if (U.delete(ke.pointerId), U.size) {
        ot();
        return;
      }
      if (oe = null, Ee) {
        re();
        return;
      }
      if (ke.pointerType !== "mouse") {
        const Ue = Date.now();
        Ue - Se < 320 ? (H(g.zoom > 1.02 ? 1 : 2.2), Se = 0, Ee = !0) : Se = Ue;
      }
    };
    A.addEventListener("pointerup", Qe), A.addEventListener("pointercancel", Qe), A.addEventListener("click", (ke) => {
      Ee && (ke.stopPropagation(), ke.preventDefault(), Ee = !1);
    }, !0), A.addEventListener("dblclick", (ke) => {
      ke.preventDefault(), H(g.zoom > 1.02 ? 1 : 2.2);
    }), A.addEventListener("wheel", (ke) => {
      ke.ctrlKey && (ke.preventDefault(), g.zoom = Tf(g.zoom * Math.exp(-ke.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), B());
    }, { passive: !1 });
  }
  function H(A) {
    g.zoom = A, A === 1 && (g.panX = 0, g.panY = 0), E();
  }
  function re() {
    const A = w();
    if (!A) return;
    const U = !su(g.yaw);
    U && o !== "back" ? (o = "back", Ne(A)) : !U && o === "back" && (o = "front", Ne(A));
  }
  const X = (A, U, oe) => (U ? A.style.backgroundImage = `url("${U.replace(/"/g, "%22")}")` : A.style.backgroundColor = `hsl(${WB(oe)} 45% 32%)`, A), z = (A, U) => X(De("span", U), e.art(A), A.id), w = () => s ? e.albums().find((A) => A.key === s) : void 0;
  function $(A) {
    const U = nr(`rk-sp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => ne(A.key), `${A.title}${A.by ? ", " + A.by : ""}${A.playing ? ", playing now" : ""}`), oe = De("span", "rk-sp-band");
    return oe.append(De("span", "rk-sp-t", A.title), ...A.by ? [De("span", "rk-sp-b", A.by)] : []), U.append(z(A, "rk-sp-art"), oe), U.setAttribute("aria-expanded", String(s === A.key)), U;
  }
  function W(A) {
    const U = nr(`rk-lp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => ne(A.key), `${A.title}${A.by ? ", " + A.by : ""}, vinyl${A.playing ? ", playing now" : ""}`);
    return U.append(z(A, "rk-lp-art")), U.setAttribute("aria-expanded", String(s === A.key)), U;
  }
  function R(A) {
    const U = nr(
      `rk-fc rk-fc--${A.format}${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`,
      "",
      () => ne(A.key),
      [A.title, A.by, A.format === "vinyl" ? "vinyl" : "CD", A.tag, A.badge].filter(Boolean).join(", ")
    ), oe = z(A, "rk-fc-art");
    return A.badge && oe.append(De("span", "rk-fc-badge", A.badge)), U.append(oe, De("b", "rk-fc-t", A.title), ...A.by ? [De("span", "rk-fc-b", A.by)] : [], ...A.tag ? [De("span", "rk-fc-tag", A.tag)] : [], ...A.mark ? [De("span", "rk-fc-mark", A.mark)] : []), U.setAttribute("aria-haspopup", "dialog"), U;
  }
  function ne(A) {
    if (A === null || s === A) {
      s = null, Ae(!0);
      return;
    }
    s = A, o = "front", a = !1, d = !0, l = f(), g = f(), Ae(!0), requestAnimationFrame(t ? () => {
      var U;
      return (U = n.querySelector(".rk-out .rk-close")) == null ? void 0 : U.focus({ preventScroll: !0 });
    } : () => {
      var U;
      return (U = n.querySelector(".rk-out")) == null ? void 0 : U.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function J(A, U) {
    const oe = De("div", `rk-rear ${U}`);
    oe.append(De("b", "rk-rear-t", A.title), De("span", "rk-rear-b", [A.by, `${A.songs.length} ${A.songs.length === 1 ? "song" : "songs"}`, A.copy].filter(Boolean).join(" · ")));
    const Ee = De("ol", "rk-songs"), Se = JB(A.songs.length);
    Ee.style.setProperty("--cols", String(Se)), Ee.style.setProperty("--rows", String(Math.ceil(A.songs.length / Se))), A.songs.forEach((Qe, ke) => {
      const Ue = De("li"), it = nr("rk-song", "", () => e.play(A, Qe.id), `Play ${Qe.title}`);
      it.dataset.song = String(Qe.id), it.append(De("span", "rk-n", ou(ke + 1)), De("span", "rk-st", Qe.title)), Ue.append(it), Ee.append(Ue);
    });
    const Ye = De("div", "rk-rear-f"), ot = De("span", "rk-bars");
    ot.setAttribute("aria-hidden", "true");
    for (const Qe of ZB(A.id)) {
      const ke = De("i");
      ke.style.width = `${Qe}px`, ot.append(ke);
    }
    return Ye.append(De("span", "rk-mark", A.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), ot), oe.append(Ee, Ye), oe;
  }
  function le(A) {
    const U = nr("rk-cdisc", "", () => e.play(A), `Play ${A.title}`), oe = X(De("span", "rk-cdisc-face"), e.art(A), A.id);
    return oe.append(De("b", "rk-cdisc-t", A.title), De("span", "rk-cdisc-b", A.by), De("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), De("span", "rk-hub")), U.append(oe), U;
  }
  function He(A) {
    const U = De("div", "rk-book"), oe = De("div", "rk-book-h");
    oe.append(De("b", "", A.title), De("span", "", A.by));
    const Ee = De("div", "rk-tiles");
    return Ee.style.setProperty("--cols", String(lw(A.songs.length))), Ee.style.setProperty("--rows", String(Math.ceil(A.songs.length / lw(A.songs.length)))), A.songs.forEach((Se, Ye) => {
      const ot = nr("rk-tile", "", () => e.play(A, Se.id), `Play ${Se.title}`);
      ot.dataset.song = String(Se.id);
      const Qe = De("span", "rk-tile-art"), ke = e.songArt(Se.id);
      ke ? X(Qe, ke, A.id) : (X(Qe, e.art(A), A.id), Qe.append(De("span", "rk-tile-no", ou(Ye + 1)))), Qe.append(De("span", "rk-tile-now", "▶ PLAYING")), ot.append(Qe, De("span", "rk-tile-t", `${ou(Ye + 1)} · ${Se.title}`)), Ee.append(ot);
    }), U.append(oe, Ee), U;
  }
  function ze(A) {
    const U = De("div", "rk-stage rk-cdstage"), oe = De("div", "rk-zoom"), Ee = De("div", "rk-case"), Se = De("div", "rk-face rk-tray");
    Se.append(le(A));
    const Ye = J(A, "rk-face rk-cd-rear"), ot = De("div", "rk-lid"), Qe = De("div", "rk-face rk-lid-out");
    Qe.append(z(A, "rk-front-art"), De("span", "rk-hinge")), A.copy && Qe.append(De("span", "rk-sticker", `${A.copy} · CD`)), Qe.addEventListener("click", () => Ie(A, "open"));
    const ke = De("div", "rk-face rk-lid-in");
    return ke.append(He(A)), ot.append(Qe, ke), Ee.append(Se, Ye, ot), oe.append(Ee), U.append(oe), M(U), S = { stage: U, zoom: oe, body: Ee, faces: { tray: Se, rear: Ye, lid: ot, out: Qe, in: ke }, cd: !0 }, U;
  }
  function C(A) {
    const U = De("div", "rk-stage rk-lpstage"), oe = De("div", "rk-zoom"), Ee = De("div", "rk-lpwrap"), Se = De("div", "rk-jacket"), Ye = nr("rk-rec", "", () => e.play(A), `Play ${A.title}`), ot = De("span", "rk-rec-spin");
    ot.append(X(De("span", "rk-rec-label"), e.art(A), A.id), De("span", "rk-rec-hole")), Ye.append(ot);
    const Qe = De("div", "rk-face rk-jk-front");
    Qe.append(z(A, "rk-front-art")), A.copy && Qe.append(De("span", "rk-sticker", `${A.copy} · Vinyl`)), Qe.addEventListener("click", () => Ie(A, o === "out" ? "front" : "out"));
    const ke = J(A, "rk-face rk-jk-back");
    return Se.append(Ye, Qe, ke), Ee.append(Se), oe.append(Ee), U.append(oe), M(U), S = { stage: U, zoom: oe, body: Se, faces: { front: Qe, back: ke, rec: Ye, wrap: Ee }, cd: !1 }, U;
  }
  function P(A) {
    const U = De("div", "rk-acts"), oe = A.format === "cd", Ee = [nr("rk-play", A.playing ? "▶ Playing · go to it" : "▶ Play album", () => e.play(A))];
    A.playing && Ee.push(nr("rk-btn", "Back to the radio", () => e.stop(A)));
    const Se = nr("rk-btn", o === "back" ? "Front" : "Turn over", () => Ie(A, o === "back" ? "front" : "back"));
    if (oe ? Ee.push(nr("rk-btn", o === "open" ? "Close case" : "Open case", () => Ie(A, o === "open" ? "front" : "open")), Se) : Ee.push(nr("rk-btn", o === "out" ? "Record back in" : "Take record out", () => Ie(A, o === "out" ? "front" : "out")), Se), !t) {
      const ke = nr("rk-btn", "Put away", () => {
        s = null, e.archive(A, !0), Ae(!0);
      });
      ke.disabled = e.busy(), Ee.push(ke);
    }
    U.append(...Ee);
    const Ye = [];
    if (oe && o === "open") {
      const ke = De("div", "rk-parts");
      ke.setAttribute("role", "group"), ke.setAttribute("aria-label", "What to look at");
      const Ue = [["book", "Booklet"], ["disc", "Disc"], ...uw() ? [["both", "Both"]] : []];
      for (const [it, xt] of Ue) {
        const Dt = nr("rk-part", xt, () => {
          i = it, de(), Ne(A);
        });
        Dt.setAttribute("aria-pressed", String(i === it)), ke.append(Dt);
      }
      Ye.push(ke);
    }
    Ye.push(U, De("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const ot = oe ? o === "open" : o === "out", Qe = A.songs.filter((ke) => {
      var Ue;
      return (Ue = A.songNotes) == null ? void 0 : Ue[ke.id];
    });
    if (ot && (A.liner || Qe.length)) {
      const ke = De("div", "rk-words");
      if (ke.append(De("h4", "rk-words-h", oe ? "In the booklet" : "On the inner sleeve")), A.liner) for (const Ue of A.liner.split(/\n{2,}/)) ke.append(De("p", "rk-liner", Ue));
      if (Qe.length) {
        const Ue = De("ol", "rk-snotes");
        for (const it of Qe) {
          const xt = De("li");
          xt.dataset.song = String(it.id), xt.append(De("b", "", `${ou(A.songs.indexOf(it) + 1)} · ${it.title}`), De("p", "", A.songNotes[it.id])), Ue.append(xt);
        }
        ke.append(Ue);
      }
      Ye.push(ke);
    }
    return Ye;
  }
  function de() {
    const A = w();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = eM(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (A == null ? void 0 : A.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, E();
  }
  function Ie(A, U) {
    U === "open" && o !== "open" && (i = uw() ? "both" : "book"), o = U, de(), Ne(A);
  }
  function Ne(A, U) {
    const oe = n.querySelector(".rk-out");
    if (!oe) return;
    oe.dataset.view = o, oe.dataset.part = i, oe.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((Se) => Se.remove());
    const Ee = oe.querySelector(".rk-detail") ?? oe.querySelector(".rk-close");
    for (const Se of P(A)) oe.insertBefore(Se, Ee);
    qt();
  }
  function Ze(A) {
    var Ee;
    const U = De("div", `rk-out rk-${A.format}${d ? " is-enter" : ""}${t ? " rk-sheet" : ""}`);
    d = !1, U.dataset.view = o, U.dataset.part = i, t && (U.setAttribute("role", "dialog"), U.setAttribute("aria-modal", "true"), U.setAttribute("aria-label", A.title));
    const oe = (Ee = e.detail) == null ? void 0 : Ee.call(e, A);
    return oe && oe.classList.add("rk-detail"), U.append(
      A.format === "cd" ? ze(A) : C(A),
      ...P(A),
      ...oe ? [oe] : [],
      nr("rk-close", "✕", () => {
        s = null, Ae(!0);
      }, t ? "Back to the shelves" : "Put it back on the rack")
    ), t && U.addEventListener("keydown", (Se) => {
      Se.key === "Escape" && (s = null, Ae(!0));
    }), U;
  }
  function qt() {
    const A = e.now(), U = w(), oe = !!(U != null && U.playing) && A.playing;
    n.querySelectorAll("[data-song]").forEach((Ee) => Ee.classList.toggle("is-now", !!(U != null && U.playing) && Number(Ee.dataset.song) === A.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((Ee) => Ee.classList.toggle("is-spin", oe));
  }
  function nt(A) {
    const U = De("div", "rk-arc");
    if (!A.length)
      return U.append(De("p", "rk-mute", "Nothing put away.")), U;
    for (const oe of A) {
      const Ee = De("div", "rk-arc-row"), Se = De("span", "rk-arc-t");
      Se.append(De("b", "", oe.title), De("small", "", [oe.by, oe.format === "vinyl" ? "Vinyl" : "", oe.copy].filter(Boolean).join(" · "))), Ee.append(z(oe, "rk-arc-art"), Se, nr("rk-btn", "Back on the rack", () => e.archive(oe, !1))), oe.removable && Ee.append(nr("rk-btn rk-rm", "Remove", () => e.remove(oe), `Remove ${oe.title} from your player`));
      for (const Ye of Ee.querySelectorAll("button")) Ye.disabled = e.busy();
      U.append(Ee);
    }
    return U.append(De("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), U;
  }
  function Ae(A = !1) {
    var fe, Q, ge, Le, ht;
    const U = e.albums(), oe = s ? U.find((be) => be.key === s) : void 0, Ee = JSON.stringify([U.map((be) => [be.key, be.archived, be.playing, be.copy, be.format, be.tag, be.badge, be.mark, !!be.liner, be.songNotes ? Object.keys(be.songNotes).length : 0, !!e.art(be)]), s, oe == null ? void 0 : oe.songs.map((be) => !!e.songArt(be.id)), a, e.note(), e.busy(), U.length ? "" : ((fe = e.empty) == null ? void 0 : fe.call(e)) ?? ""]), Se = ((Q = e.stamp) == null ? void 0 : Q.call(e)) ?? "";
    if (!A && Ee === u) {
      if (Se !== r && oe) {
        r = Se;
        const be = n.querySelector(".rk-out .rk-detail"), I = (ge = e.detail) == null ? void 0 : ge.call(e, oe);
        I && I.classList.add("rk-detail"), be && I ? be.replaceWith(I) : be ? be.remove() : I && ((Le = n.querySelector(".rk-out .rk-close")) == null || Le.before(I));
      }
      qt();
      return;
    }
    u = Ee, r = Se;
    const Ye = U.filter((be) => !be.archived), ot = U.filter((be) => be.archived);
    s && !Ye.some((be) => be.key === s) && (s = null), b && (cancelAnimationFrame(b), b = 0), S = null;
    const Qe = [], ke = De("div", "rk-head"), Ue = e.heading === void 0 ? "Your albums" : e.heading;
    if (Ue && ke.append(De("h3", "rk-h", Ue)), !t && (ot.length || a)) {
      const be = nr("rk-arc-btn", `Archived (${ot.length})`, () => {
        a = !a, s = null, Ae(!0);
      });
      be.setAttribute("aria-expanded", String(a)), ke.append(be);
    }
    ke.childElementCount && Qe.push(ke);
    const it = e.note();
    it && Qe.push(De("p", "rk-warn", it)), a && Qe.push(nt(ot));
    const xt = Ye.filter((be) => be.format === "cd"), Dt = Ye.filter((be) => be.format === "vinyl");
    Ye.length || Qe.push(De("p", "rk-mute", ((ht = e.empty) == null ? void 0 : ht.call(e)) ?? (ot.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const D = (be, I, _, se) => {
      if (!I.length) return;
      const V = De("div", `rk-shelf ${se}`);
      V.setAttribute("role", "list"), V.setAttribute("aria-label", be);
      for (const me of I) {
        const pe = _(me);
        pe.setAttribute("role", "listitem"), V.append(pe);
      }
      Qe.push(De("p", "rk-lab", `${be} · ${I.length.toLocaleString()}`), V);
      const ue = I.find((me) => me.key === s);
      ue && Qe.push(Ze(ue));
    };
    t ? (D("CDs", xt, R, "rk-faces"), D("Vinyl", Dt, R, "rk-faces rk-faces--lp")) : (D("CDs", xt, $, "rk-cds"), D("Vinyl", Dt, W, "rk-crate")), t && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const ae = [...n.querySelectorAll(".rk-shelf")].map((be) => be.scrollLeft);
    n.replaceChildren(...Qe), [...n.querySelectorAll(".rk-shelf")].forEach((be, I) => {
      ae[I] && (be.scrollLeft = ae[I]);
    }), S && (T(), JSON.stringify(l) !== JSON.stringify(g) && E()), qt();
  }
  function ee() {
    return !t && !e.albums().length ? null : (Ae(), n);
  }
  return { render: ee, takeOut: (A) => ne(A), current: () => s };
}
const dw = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], fw = "xtrata.radio.shop.format.v1", hw = "xtrata.radio.shop.human.v1", tM = 6e4, nM = { single: "Single", ep: "EP", album: "Album" }, Yt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, pw = (e) => Number.isSafeInteger(e) && e >= 0;
function rM(e) {
  const t = e == null ? void 0 : e.edition, n = t == null ? void 0 : t.content, r = t == null ? void 0 : t.terms;
  return !e || typeof e.id != "string" || typeof e.title != "string" || !Array.isArray(e.tracks) || !e.tracks.length || typeof e.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !pw(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![t.sold, t.reserved, t.remaining].every(pw) || typeof t.name != "string" ? null : { ...e, createdAt: Number(e.createdAt) || 0, edition: { ...t, soldOut: !!t.soldOut || t.sold >= n.size } };
}
const oM = (e) => e.edition.terms.inShop !== !1 && !(e.edition.terms.status === "ended" && !e.edition.soldOut && e.edition.terms.endedReason !== "sold-out"), sM = (e) => e.edition.terms.status === "on-sale" && !e.edition.soldOut, gw = (e) => BigInt(e.edition.terms.price) === 0n ? "Free" : `${Xr(e.edition.terms.price)} STX`, yw = (e) => {
  const t = e.edition.terms.plays;
  return t && /^\d{1,12}$/.test(t) ? BigInt(t) : 0n;
};
function iM(e, t) {
  const n = [...e];
  return t === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : t === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function aM(e) {
  let t = { items: null, at: -1 / 0, error: "" }, n = !1, r = e.store.get(fw) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = e.store.get(hw) === "1", a = (() => {
    try {
      const C = new URLSearchParams(location.search), P = C.get("release");
      return P && C.get("buy") === "1" ? P : null;
    } catch {
      return null;
    }
  })();
  const u = /* @__PURE__ */ new Map();
  let d = null;
  async function f() {
    if (!n) {
      n = !0;
      try {
        const C = await e.json("/radio/release/shop");
        if (!Array.isArray(C == null ? void 0 : C.editions)) throw new Error("unreadable");
        t = { items: C.editions.map(rM).filter((P) => !!P && oM(P)), at: Date.now(), error: "" };
      } catch {
        t = { items: t.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, e.changed();
      }
    }
  }
  const l = (C) => {
    var P;
    return [C.title, C.subtitle, e.who(C.artist), ((P = C.edition.content.notes) == null ? void 0 : P.genre) ?? "", C.edition.name].join(" ").toLowerCase();
  }, g = () => {
    const C = t.items ?? [], P = s.trim().toLowerCase();
    return iM(C.filter((de) => de.edition.content.format === r && (!i || !!de.edition.human) && (!P || P.split(/\s+/).every((Ie) => l(de).includes(Ie)))), o);
  }, b = (C) => {
    if (e.owned(C.id) !== void 0) return "In your rack";
    if (C.edition.soldOut) return "Sold out";
    if (C.edition.terms.status === "paused") return "Not on sale";
    if (C.edition.remaining <= 5) return C.edition.remaining === 0 ? "Being bought" : `${C.edition.remaining} left`;
  }, k = (C) => {
    var Ie, Ne;
    const P = e.owned(C.id), de = C.edition.content.size;
    return {
      key: "e:" + C.id,
      id: C.id,
      title: C.title,
      by: C.subtitle || e.who(C.artist),
      format: C.edition.content.format,
      songs: Ur(C).map((Ze) => ({ id: Ze.id, title: Ze.title || `#${Ze.id}` })),
      ...typeof P == "number" ? { copy: `No. ${P} of ${de.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: e.playing(C),
      tag: gw(C) + (yw(C) > 0n ? " · plays incl." : ""),
      ...b(C) ? { badge: b(C) } : {},
      ...C.edition.human ? { mark: "Human made" } : {},
      ...(Ie = C.edition.content.notes) != null && Ie.liner ? { liner: C.edition.content.notes.liner } : {},
      ...(Ne = C.edition.content.songNotes) != null && Ne.length ? { songNotes: Object.fromEntries(C.edition.content.songNotes.map((Ze) => [Ze.id, Ze.note])) } : {}
    };
  }, S = () => (u.clear(), g().map((C) => (u.set("e:" + C.id, C), k(C))));
  function T(C) {
    var ee, ye;
    const P = u.get(C.key);
    if (!P) return null;
    const de = P.edition, Ie = de.content.size, Ne = Yt("div", "", "shp-deal");
    if (Ne.append(Yt("p", [de.name, de.content.format === "vinyl" ? "Vinyl" : "CD", nM[de.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), Ne.append(Yt("h3", P.title, "shp-t")), Ne.append(Yt("p", `Released by ${P.subtitle ? `${P.subtitle} · ` : ""}${e.who(P.artist)}`, "shp-by")), de.human) {
      const ie = Yt("details", "", "shp-human"), A = de.human.how === "declared" && de.human.at ? ` · declared later, ${new Date(de.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      ie.append(Yt("summary", `✋ Human made${A}`), Yt("p", `Declared and signed by the artist. ${de.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), Ne.append(ie);
    }
    const Ze = Yt("p", "", "shp-price");
    Ze.append(Yt("b", gw(P))), yw(P) > 0n && Ze.append(Yt("span", ` + about ${(de.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), Ne.append(Ze);
    const qt = de.soldOut ? `Sold out · all ${Ie.toLocaleString()} copies have gone` : `${de.sold.toLocaleString()} of ${Ie.toLocaleString()} sold · ${de.remaining.toLocaleString()} left${de.reserved ? ` (${de.reserved.toLocaleString()} being paid for)` : ""}`;
    Ne.append(Yt("p", qt, de.soldOut ? "shp-count is-out" : "shp-count"));
    const nt = e.owned(P.id);
    if (de.terms.status === "paused" && nt === void 0) Ne.append(Yt("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (nt !== void 0 || sM(P)) {
      const ie = Yt("div", "", "shp-buy");
      ie.append(...e.buyBox(P)), Ne.append(ie);
    }
    const Ae = de.content.notes ?? {};
    if ((ee = de.shopNote) != null && ee.text) {
      const ie = Yt("div", "", "shp-words shp-note");
      ie.append(Yt("h4", "From the artist"), ...de.shopNote.text.split(/\n{2,}/).map((A) => Yt("p", A))), Ne.append(ie);
    }
    if (Ae.genre && Ne.append(Yt("p", Ae.genre, "shp-genre")), Ae.description) {
      const ie = Yt("div", "", "shp-words");
      ie.append(Yt("h4", "About it"), ...Ae.description.split(/\n{2,}/).map((A) => Yt("p", A))), Ne.append(ie);
    }
    if (Ae.credits) {
      const ie = Yt("div", "", "shp-words");
      ie.append(Yt("h4", "Credits"), ...Ae.credits.split(/\n+/).map((A) => Yt("p", A))), Ne.append(ie);
    }
    return (Ae.liner || (ye = de.content.songNotes) != null && ye.length) && Ne.append(Yt("p", de.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), Ne;
  }
  const O = V2({
    layout: "shop",
    heading: null,
    albums: S,
    art: (C) => {
      const P = u.get(C.key);
      return P ? e.coverArt(P) : "";
    },
    songArt: e.songArt,
    now: e.now,
    play: (C, P) => {
      const de = u.get(C.key);
      de && e.play(de, P);
    },
    stop: (C) => {
      const P = u.get(C.key);
      P && e.stop(P);
    },
    archive: () => {
    },
    remove: () => {
    },
    note: () => "",
    busy: () => !1,
    detail: T,
    stamp: () => `${e.buyState()}|${t.at}`,
    empty: () => t.items ? t.error ? t.error : s.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${s.trim()}”${i ? " and is human made" : ""}.` : i ? `No ${r === "cd" ? "CDs" : "vinyl"} declared human made yet. Turn “Human made only” off to see everything.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : t.error || "Opening the shop…"
  }), F = Yt("div", "", "shp"), E = Yt("div", "", "shp-top"), B = Yt("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), M = Yt("div", "", "shp-fmt");
  M.setAttribute("role", "tablist"), M.setAttribute("aria-label", "Shelves");
  const H = (C) => {
    const P = Yt("button", "", "shp-fmt-b");
    return P.type = "button", P.setAttribute("role", "tab"), P.dataset.f = C, P.onclick = () => {
      r !== C && (r = C, e.store.set(fw, C), O.takeOut(null), le(), e.changed());
    }, P;
  }, re = H("cd"), X = H("vinyl");
  M.append(re, X);
  const z = Yt("div", "", "shp-find"), w = Yt("input");
  w.type = "search", w.placeholder = "Search the shop", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Search the shop"), w.oninput = () => {
    s = w.value, O.takeOut(null), e.changed();
  };
  const $ = Yt("select");
  $.setAttribute("aria-label", "Sort");
  for (const [C, P] of dw) {
    const de = Yt("option", P);
    de.value = C, $.append(de);
  }
  $.onchange = () => {
    var C;
    o = ((C = dw.find(([P]) => P === $.value)) == null ? void 0 : C[0]) ?? "new", e.changed();
  };
  const W = Yt("label", "", "shp-hm"), R = Yt("input");
  R.type = "checkbox", R.checked = i, R.onchange = () => {
    i = R.checked, e.store.set(hw, i ? "1" : null), O.takeOut(null), le(), e.changed();
  }, W.append(R, document.createTextNode(" Human made only")), W.title = "Only editions whose artist declared and signed that the music is human made", z.append(w, $);
  const ne = Yt("a", "Walk into the 3D record shop ↗", "shp-walk");
  ne.href = e.walkUrl, ne.target = "_blank", ne.rel = "noopener", E.append(B, M, z, W);
  const J = Yt("div", "", "shp-body");
  F.append(E, J, ne);
  function le() {
    const C = t.items ?? [], P = (de) => C.filter((Ie) => Ie.edition.content.format === de && (!i || !!Ie.edition.human)).length;
    re.textContent = t.items ? `CDs · ${P("cd")}` : "CDs", X.textContent = t.items ? `Vinyl · ${P("vinyl")}` : "Vinyl";
    for (const de of [re, X]) de.setAttribute("aria-selected", String(de.dataset.f === r));
  }
  function He(C) {
    if (!C) {
      const de = O.current();
      return de && (d = de, O.takeOut(null)), F;
    }
    if (d) {
      const de = d;
      d = null, (u.has(de) || g().some((Ie) => "e:" + Ie.id === de)) && (O.render(), O.takeOut(de));
    }
    if (!n && Date.now() - t.at > (t.error ? 15e3 : tM) && f(), a && t.items) {
      const de = t.items.find((Ie) => Ie.id === a);
      if (a = null, de) {
        r = de.edition.content.format, s = "", w.value = "", le();
        const Ie = O.render();
        Ie && J.firstChild !== Ie && J.replaceChildren(Ie), O.takeOut("e:" + de.id);
      }
    }
    le();
    const P = O.render();
    return P && J.firstChild !== P && J.replaceChildren(P), F;
  }
  return { render: He, wants: () => !!a };
}
const mw = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, cM = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, lM = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, ww = { cd: "CD", vinyl: "Vinyl" }, Nf = 1e4, Mi = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, Bf = 500, uM = 1e3, Mf = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, _f = "v1", dM = {
  "per-song": "Each sale, after the plays share, is split equally by song and paid to whoever holds each song’s master at the time of the sale. A master is for holding, not trading: if any song’s master is listed for sale, sales of this edition pause for everyone until it is back in a wallet, and no share is paid while it is listed."
}, fM = 10000n, hM = (e) => Number(e / Gn(fo)), he = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, dn = (e, t, n, r) => {
  const s = he("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, pM = 5 * 6e4, iu = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), gM = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", bw = { single: "Single", ep: "EP", album: "Album" }, _i = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, au = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= S2 && r <= x2 ? r.toString() : null;
}, Sw = (e) => e === "0" ? "" : _i(e).replace(/ STX$/, ""), Pf = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= fM ? r.toString() : null;
}, xo = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, yM = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Hf = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), Of = (e) => `about ${hM(BigInt(e)).toLocaleString()} plays`;
function mM(e, t) {
  let n, r = null, s = null, o = null, i = !1, a = !1, u = !1, d = !1, f = "";
  const l = /* @__PURE__ */ new Map();
  let g = "", b = [];
  const k = (D) => {
    var ae;
    return (((ae = t.others) == null ? void 0 : ae.call(t)) ?? []).filter((fe, Q, ge) => fe !== D && ge.indexOf(fe) === Q);
  }, S = (D) => {
    var ae;
    return ((ae = t.who) == null ? void 0 : ae.call(t, D)) ?? `${D.slice(0, 6)}…${D.slice(-4)}`;
  }, T = (D) => {
    var fe;
    const ae = (fe = r == null ? void 0 : r.find((Q) => Q.id === D)) == null ? void 0 : fe.holder;
    return ae && ae !== n ? ae : null;
  };
  let O = null, F = -1 / 0, E = !1, B, M = "closed", H = Hf(), re = null, X = "", z = "", w = "", $ = null, W = !1, R = !1, ne = 0, J = "";
  tl(() => {
    r != null && r.length && (ne++, xt());
  });
  const le = () => {
    ne++, xt();
  }, He = (D) => {
    D !== B && (B = D, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: D } })));
  };
  async function ze(D) {
    var I, _, se;
    if (E) return;
    E = !0, R || (R = !0, t.json("/radio/release/config").then((V) => {
      W = (V == null ? void 0 : V.playsIncluded) === !0, ne++, t.changed();
    }, () => {
      R = !1;
    }));
    const ae = k(D);
    g = ae.join(",");
    const [fe, Q, ge, Le, ht] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(D)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(D)}`),
      O ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      M !== "closed" ? C(D) : Promise.resolve(null),
      Promise.allSettled(ae.map((V) => t.json(`/radio/release/songs?wallet=${encodeURIComponent(V)}`)))
    ]);
    if (E = !1, D !== n) return;
    F = t.now();
    const be = (V, ue) => V.songs.filter((me) => Number.isSafeInteger(me == null ? void 0 : me.id) && typeof (me == null ? void 0 : me.title) == "string").map((me) => ({ id: me.id, title: me.title, artist: typeof me.artist == "string" ? me.artist : "", holder: ue }));
    if (fe.status === "fulfilled" && Array.isArray((I = fe.value) == null ? void 0 : I.songs)) {
      const V = be(fe.value, D);
      b = [], ht.status === "fulfilled" && ht.value.forEach((ue, me) => {
        var pe;
        if (ue.status === "fulfilled" && Array.isArray((pe = ue.value) == null ? void 0 : pe.songs))
          for (const We of be(ue.value, ae[me])) V.some((et) => et.id === We.id) || V.push(We);
        else b.push(ae[me]);
      }), r = V, i = !1;
    } else i = !0;
    if (Q.status === "fulfilled" && Array.isArray((_ = Q.value) == null ? void 0 : _.releases) ? (s = Q.value.releases, a = !1) : a = !0, ge.status === "fulfilled" && ge.value) {
      const V = /* @__PURE__ */ new Map();
      for (const ue of Array.isArray((se = ge.value) == null ? void 0 : se.tracks) ? ge.value.tracks : []) {
        const me = Number(ue == null ? void 0 : ue.id);
        Number.isSafeInteger(me) && V.set(me, { plays: Number.isFinite(ue == null ? void 0 : ue.paid_plays) ? ue.paid_plays : null, likes: Number.isFinite(ue == null ? void 0 : ue.onchain_likes) ? ue.onchain_likes : null });
      }
      O = V, u = !1;
    } else ge.status === "rejected" && (u = !0);
    Le.status === "fulfilled" && Le.value ? (o = Le.value, d = !1) : Le.status === "rejected" && (d = !0), ne++, t.changed();
  }
  async function C(D) {
    const ae = async (ge) => {
      const Le = await t.json(`/radio/release/images?wallet=${encodeURIComponent(ge)}`);
      if (!Array.isArray(Le == null ? void 0 : Le.images)) throw new Error("unreadable");
      return Le.images.filter((ht) => Number.isSafeInteger(ht));
    }, fe = await ae(D), Q = await Promise.allSettled(k(D).map(ae));
    return [.../* @__PURE__ */ new Set([...fe, ...Q.flatMap((ge) => ge.status === "fulfilled" ? ge.value : [])])];
  }
  const P = () => {
    F = -1 / 0, t.changed();
  }, de = (D) => /Cancelled in the listening wallet|cancel/i.test((D == null ? void 0 : D.message) ?? "");
  async function Ie(D, ae) {
    var fe;
    if (!X) {
      if (!t.signEdition) {
        w = "Signing is not available here.", le();
        return;
      }
      X = D, w = "", z = "", le();
      try {
        return await ae();
      } catch (Q) {
        w = de(Q) ? "Not signed. Nothing changed." : (Q == null ? void 0 : Q.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        X = "", (fe = t.show) == null || fe.call(t, "masters"), le();
      }
    }
  }
  function Ne() {
    const D = H, ae = Number(D.size), fe = D.free ? "0" : au(D.price), Q = (I) => (w = I, le(), null);
    if (!D.tracks.length) return Q("Choose at least one song.");
    if (!D.title.trim()) return Q("Give it a title.");
    if (D.cover === null) return Q("Choose a cover.");
    if (!Number.isSafeInteger(ae) || ae < 1 || ae > Nf) return Q(`Copies: 1 to ${Nf.toLocaleString()}.`);
    if (fe === null) return Q("A price is free, or 0.1 to 1,000 STX.");
    const ge = W && D.withPlays && fe !== "0" ? Pf(D.plays) : "0";
    if (ge === null || ge !== "0" && BigInt(ge) >= BigInt(fe)) return Q("Plays included: at least 0.01 STX, and less than the price.");
    const Le = Object.fromEntries(["genre", "description", "credits"].map((I) => [I, D[I].trim()]).filter(([, I]) => I));
    if (D.liner.trim() && (Le.liner = D.liner.trim()), D.liner.trim().length > Mi.liner) return Q(`Liner notes: up to ${Mi.liner.toLocaleString()} characters.`);
    const ht = D.tracks.filter((I) => (D.songNotes[I] ?? "").trim()).map((I) => ({ id: I, note: D.songNotes[I].trim() }));
    if (ht.some((I) => I.note.length > Bf)) return Q(`A song note: up to ${Bf} characters.`);
    const be = D.tracks.some((I) => T(I));
    return {
      draft: {
        artist: n,
        title: D.title.trim(),
        format: D.format,
        tracks: D.tracks,
        cover: D.cover,
        explicit: [],
        size: ae,
        notes: Le,
        ...ht.length ? { songNotes: ht } : {},
        ...D.human ? { humanMade: _f } : {},
        ...be ? { payout: "per-song" } : {}
      },
      terms: { price: fe, status: D.start, inShop: D.inShop, ...ge !== "0" ? { plays: ge } : {} }
    };
  }
  async function Ze() {
    const D = Ne();
    if (!(!D || X)) {
      X = "Checking your edition…", w = "", le();
      try {
        re = await t.json("/radio/release/edition/prepare", iu({ draft: D.draft })), M = "review";
      } catch (ae) {
        w = (ae == null ? void 0 : ae.message) || "Your edition could not be checked just now.";
      } finally {
        X = "", le();
      }
    }
  }
  async function qt() {
    var Q;
    const D = Ne();
    if (!D || !re) return;
    const ae = re.content, fe = await Ie("Waiting for your player…", async () => {
      var Le;
      (Le = t.show) == null || Le.call(t, "you");
      const ge = await t.signEdition("create", ae, D.terms);
      return X = "Saving your edition…", le(), t.json("/radio/release/edition/create", iu({ content: ge.content, signature: ge.signature, terms: ge.terms, termsSignature: ge.termsSignature }));
    });
    if (!fe) {
      w && /changed since|would now be/.test(w) && (M = "form");
      return;
    }
    z = `Made ✓ ${((Q = fe == null ? void 0 : fe.edition) == null ? void 0 : Q.label) ?? re.name}. ${D.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, M = "closed", H = Hf(), re = null, P();
  }
  async function nt(D, ae) {
    var ht, be;
    const fe = D.edition, Q = { price: fe.terms.price, status: fe.terms.status, inShop: fe.terms.inShop, ...fe.terms.plays && fe.terms.plays !== "0" ? { plays: fe.terms.plays } : {}, ...ae };
    Q.plays === "0" && delete Q.plays;
    const ge = await Ie("Waiting for your player…", async () => {
      var _;
      (_ = t.show) == null || _.call(t, "you");
      const I = await t.signEdition("terms", fe.content, Q);
      return X = "Saving…", le(), t.json("/radio/release/edition/terms", iu({ request: I.terms, signature: I.termsSignature }));
    });
    if (!ge) return;
    $ = null;
    const Le = ((be = (ht = ge == null ? void 0 : ge.edition) == null ? void 0 : ht.terms) == null ? void 0 : be.status) ?? Q.status;
    z = Le === "ended" ? `${fe.label} has ended. No more copies will be sold.` : `Saved ✓ ${fe.label}: ${_i(Q.price)}, ${Le === "on-sale" ? "on sale" : "paused"}${Q.inShop ? ", in the shop" : ""}.`, P();
  }
  async function Ae(D, ae, fe) {
    const Q = D.edition;
    if (!t.signStatement) {
      w = "Signing is not available here.", le();
      return;
    }
    await Ie("Waiting for your player…", async () => {
      var ht;
      (ht = t.show) == null || ht.call(t, "you");
      const Le = await t.signStatement(ae, Q.content, fe);
      return X = "Saving…", le(), t.json(ae === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", iu({ request: Le.request, signature: Le.signature }));
    }) && ($ = null, z = ae === "human" ? `Declared ✓ ${Q.label} is human made, for good.` : fe ? `Saved ✓ The shop note for ${Q.label} is up.` : `Saved ✓ The shop note for ${Q.label} is gone.`, P());
  }
  function ee(D) {
    const ae = he("span", "mst-art"), fe = D ? Ao(String(D)) : "";
    if (fe) {
      const Q = document.createElement("img");
      Q.src = fe, Q.alt = "", Q.decoding = "async", ae.append(Q);
    }
    return ae;
  }
  function ye(D) {
    const ae = he("li", "mst-song"), fe = dn("mst-play", "", () => t.play(D.id));
    fe.setAttribute("aria-label", `Play ${D.title}`);
    const Q = he("span", "mst-txt");
    Q.append(he("b", "", D.title), he("small", "", [D.artist, `#${D.id}`, D.holder && D.holder !== n ? `in ${S(D.holder)}` : ""].filter(Boolean).join(" · ")));
    const ge = O == null ? void 0 : O.get(D.id), Le = he("span", "mst-stats");
    return O && ge ? (Le.append(he("span", "", ge.plays === null ? "▶ –" : `▶ ${ge.plays.toLocaleString()}`), he("span", "", ge.likes === null ? "♥ –" : `♥ ${ge.likes.toLocaleString()}`)), Le.title = `${ge.plays === null ? "Paid plays unavailable" : xo(ge.plays, "paid play")} · ${ge.likes === null ? "likes unavailable" : xo(ge.likes, "like")}`) : (u || O) && Le.append(he("span", "mst-mute", "Plays unavailable")), fe.append(ee(D.id), Q, Le), ae.append(fe), ae;
  }
  function ie(D) {
    var Le;
    const ae = he("li", "mst-rel"), fe = he("span", "mst-txt"), Q = D.tracks.length;
    fe.append(he("b", "", D.title), he("small", "", `${gM(Q)} · ${xo(Q, "song")}`));
    const ge = he("span", "mst-facts");
    return ge.append(he("span", "mst-price", _i(D.price))), D.price !== "0" && ge.append(he("span", "", `${xo(D.sold, "sold", "sold")}`)), ge.append(he("span", "", `In ${xo(D.added, "player")}`)), ae.append(ee(D.cover ?? ((Le = D.tracks[0]) == null ? void 0 : Le.id)), fe, ge), ae;
  }
  function A(D) {
    var V, ue;
    const ae = D.edition, fe = ae.content, Q = ae.terms, ge = he("li", "mst-ed");
    ge.dataset.ed = D.id;
    const Le = he("div", "mst-rel"), ht = he("span", "mst-txt");
    ht.append(he("b", "", fe.title), he("small", "", `${ae.name} · ${ww[fe.format]} · ${bw[fe.kind]} · ${xo(fe.tracks.length, "song")}`));
    const be = he("span", "mst-facts");
    be.append(he("span", "mst-price", _i(Q.price)), he("span", "", `${ae.sold.toLocaleString()} of ${fe.size.toLocaleString()} sold`));
    const I = Q.status === "ended" ? yM[Q.endedReason ?? "artist"] : Q.status === "on-sale" ? Q.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (Q.plays && Q.plays !== "0" && be.append(he("span", "", `+ ${Of(Q.plays)}`)), ae.human && be.append(he("span", "mst-human", ae.human.how === "declared" ? "Human made · declared later" : "Human made")), be.append(he("span", `mst-state mst-${Q.status}`, I)), Le.append(ee(fe.cover), ht, be), ge.append(Le), (V = ae.shopNote) != null && V.text && Q.status !== "ended" && ge.append(he("p", "mst-note", `Shop note: “${ae.shopNote.text}”`)), Q.status === "ended") return ge;
    const _ = he("div", "mst-acts"), se = !!X;
    if (($ == null ? void 0 : $.id) === D.id && $.step === "price") {
      const me = he("label", "mst-inline"), pe = he("input", "mst-in");
      pe.inputMode = "decimal", pe.value = $.price, pe.dataset.k = `price-${D.id}`, pe.placeholder = "0 = free", pe.setAttribute("aria-label", "New price in STX (0 for free)"), pe.oninput = () => {
        $ && ($.price = pe.value);
      }, me.append(pe, he("span", "mst-unit", "STX"));
      const We = [];
      if (W || Q.plays && Q.plays !== "0") {
        const et = he("label", "mst-inline"), Pe = he("input", "mst-in");
        Pe.inputMode = "decimal", Pe.value = $.plays, Pe.dataset.k = `plays-${D.id}`, Pe.placeholder = "0 = album only", Pe.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), Pe.oninput = () => {
          $ && ($.plays = Pe.value);
        }, et.append(he("span", "mst-unit", "of it as plays"), Pe, he("span", "mst-unit", "STX")), We.push(et);
      }
      _.append(me, ...We, dn("mst-go", "Sign new price", () => {
        const et = ($ == null ? void 0 : $.price.trim()) ?? "", Pe = et === "" || et === "0" ? "0" : au(et);
        if (Pe === null) {
          w = "A price is free (0), or 0.1 to 1,000 STX.", le();
          return;
        }
        const It = ($ == null ? void 0 : $.plays.trim()) ?? "", sn = !We.length || It === "" || It === "0" || Pe === "0" ? "0" : Pf(It);
        if (sn === null || sn !== "0" && BigInt(sn) >= BigInt(Pe)) {
          w = "Plays included: at least 0.01 STX, and less than the price.", le();
          return;
        }
        nt(D, { price: Pe, plays: sn });
      }, `save-${D.id}`), dn("mst-ghost", "Keep it", () => {
        $ = null, le();
      }));
    } else if (($ == null ? void 0 : $.id) === D.id && $.step === "human")
      _.append(
        he("span", "mst-warn", `Declare it human made, for good? ${Mf[_f]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        dn("mst-go", "Declare human made", () => void Ae(D, "human"), `human-${D.id}`),
        dn("mst-ghost", "Not now", () => {
          $ = null, le();
        })
      );
    else if (($ == null ? void 0 : $.id) === D.id && $.step === "note") {
      const me = he("textarea", "mst-in");
      me.maxLength = uM, me.value = $.note ?? "", me.dataset.k = `note-${D.id}`, me.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", me.setAttribute("aria-label", "Shop note"), me.oninput = () => {
        $ && ($.note = me.value);
      }, _.append(
        me,
        dn("mst-go", ($.note ?? "").trim() || !ae.shopNote ? "Sign note" : "Take the note away", () => void Ae(D, "note", (($ == null ? void 0 : $.note) ?? "").trim()), `note-save-${D.id}`),
        dn("mst-ghost", "Keep it", () => {
          $ = null, le();
        })
      );
    } else ($ == null ? void 0 : $.id) === D.id && $.step === "end" ? _.append(
      he("span", "mst-warn", `End it for good? The ${ae.remaining.toLocaleString()} unsold ${ae.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      dn("mst-danger", "End for good", () => void nt(D, { status: "ended" })),
      dn("mst-ghost", "Keep it", () => {
        $ = null, le();
      })
    ) : _.append(
      dn("mst-ghost", "Change price", () => {
        $ = { id: D.id, step: "price", price: Sw(Q.price) || "0", plays: Q.plays && Q.plays !== "0" ? Sw(Q.plays) : "0" }, w = "", le();
      }, `price-open-${D.id}`),
      dn("mst-ghost", Q.status === "on-sale" ? "Pause" : "Put on sale", () => void nt(D, { status: Q.status === "on-sale" ? "paused" : "on-sale" })),
      dn("mst-ghost", Q.inShop ? "Take out of shop" : "Put in shop", () => void nt(D, { inShop: !Q.inShop })),
      dn("mst-ghost", (ue = ae.shopNote) != null && ue.text ? "Change shop note" : "Add shop note", () => {
        var me;
        $ = { id: D.id, step: "note", price: "", plays: "", note: ((me = ae.shopNote) == null ? void 0 : me.text) ?? "" }, w = "", le();
      }, `note-open-${D.id}`),
      ...ae.human ? [] : [dn("mst-ghost", "Declare human made…", () => {
        $ = { id: D.id, step: "human", price: "", plays: "" }, w = "", le();
      }, `human-open-${D.id}`)],
      dn("mst-ghost mst-end", "End…", () => {
        $ = { id: D.id, step: "end", price: "", plays: "" }, w = "", le();
      })
    );
    for (const me of _.querySelectorAll("button")) me.disabled = se;
    return ge.append(_), ge;
  }
  function U(D, ae, fe) {
    const Q = he("div", "mst-f"), ge = he("span", "mst-fl", D);
    return Q.append(ge, fe), ae && Q.append(he("small", "mst-hint", ae)), Q;
  }
  function oe(D, ae, fe = "", Q = !1) {
    const ge = he(Q ? "textarea" : "input", "mst-in");
    return ge.maxLength = ae, ge.value = String(H[D]), ge.placeholder = fe, ge.dataset.k = `d-${D}`, ge.oninput = () => {
      H[D] = ge.value;
    }, ge;
  }
  function Ee(D, ae) {
    const fe = he("div", "mst-seg");
    fe.setAttribute("role", "radiogroup");
    for (const [Q, ge] of ae) {
      const Le = dn("mst-segb", ge, () => {
        H[D] = Q, le();
      }, `d-${D}-${Q}`);
      Le.setAttribute("role", "radio"), Le.setAttribute("aria-checked", String(H[D] === Q)), fe.append(Le);
    }
    return fe;
  }
  const Se = (D, ae) => ((D == null ? void 0 : D.title) || "").trim() || `Untitled #${ae}`;
  function Ye() {
    return [n, ...k(n)].map((fe) => ({ wallet: fe, songs: (r ?? []).filter((Q) => (Q.holder ?? n) === fe) })).filter((fe) => fe.songs.length);
  }
  const ot = (D) => D === n ? "This player" : S(D), Qe = (D) => {
    const ae = H.tracks.indexOf(D);
    H.tracks = ae >= 0 ? H.tracks.filter((fe) => fe !== D) : [...H.tracks, D], H.cover !== null && !H.tracks.includes(H.cover) && !(o ?? []).includes(H.cover) && (H.cover = null), H.cover === null && H.tracks.length && !(o ?? []).length && (H.cover = H.tracks[0]), w = "", le();
  }, ke = (D, ae) => {
    const fe = D + ae;
    if (fe < 0 || fe >= H.tracks.length) return;
    const Q = [...H.tracks];
    [Q[D], Q[fe]] = [Q[fe], Q[D]], H.tracks = Q, le();
  };
  function Ue() {
    const D = he("div", "mst-picker");
    if (H.tracks.length) {
      const ht = he("ol", "mst-order");
      H.tracks.forEach((be, I) => {
        const _ = r == null ? void 0 : r.find((et) => et.id === be), se = T(be), V = he("li", "mst-ord"), ue = he("span", "mst-ordt");
        ue.append(he("b", "", Se(_, be)), he("small", "", [_ == null ? void 0 : _.artist, se ? `in ${S(se)}` : ""].filter(Boolean).join(" · ")));
        const me = dn("mst-ordb", "↑", () => ke(I, -1), `ord-up-${be}`);
        me.disabled = I === 0, me.setAttribute("aria-label", `Move ${Se(_, be)} up`);
        const pe = dn("mst-ordb", "↓", () => ke(I, 1), `ord-down-${be}`);
        pe.disabled = I === H.tracks.length - 1, pe.setAttribute("aria-label", `Move ${Se(_, be)} down`);
        const We = dn("mst-ordb", "✕", () => Qe(be), `ord-out-${be}`);
        We.setAttribute("aria-label", `Take ${Se(_, be)} out`), V.append(he("span", "mst-no", String(I + 1)), ee(be), ue, me, pe, We), ht.append(V);
      }), D.append(he("p", "mst-sub", `Running order · ${xo(H.tracks.length, "song")}`), ht);
    }
    const ae = he("input", "mst-in mst-search");
    ae.type = "search", ae.placeholder = "Search by title, artist, wallet or #number", ae.value = f, ae.dataset.k = "song-search", ae.setAttribute("aria-label", "Search your songs"), ae.oninput = () => {
      f = ae.value, le();
    }, D.append(ae);
    const fe = f.trim().toLowerCase().replace(/^#/, ""), Q = he("div", "mst-pickbox");
    Q.dataset.scroll = "songs";
    let ge = 0;
    const Le = Ye();
    for (const [ht, be] of Le.entries()) {
      const I = (pe) => !fe || `${Se(pe, pe.id)} ${pe.artist} ${ot(be.wallet)} ${pe.id}`.toLowerCase().includes(fe), _ = be.songs.filter(I);
      if (!_.length) continue;
      ge += _.length;
      const se = be.songs.filter((pe) => H.tracks.includes(pe.id)).length, V = he("details", "mst-grp");
      V.dataset.g = be.wallet, V.open = fe ? !0 : l.get(be.wallet) ?? (ht === 0 || se > 0 || Le.length === 1), V.ontoggle = () => {
        fe || l.set(be.wallet, V.open);
      };
      const ue = he("summary", "mst-grph");
      ue.append(he("b", "", ot(be.wallet)), he("span", "", ` · ${xo(be.songs.length, "song")}${se ? ` · ${se} picked` : ""}`));
      const me = he("ol", "mst-pick");
      for (const pe of _) {
        const We = H.tracks.indexOf(pe.id), et = dn(`mst-pk${We >= 0 ? " on" : ""}`, "", () => Qe(pe.id), `pick-${pe.id}`);
        et.setAttribute("aria-pressed", String(We >= 0));
        const Pe = he("span", "mst-pkt");
        Pe.append(he("b", "", Se(pe, pe.id)), he("small", "", [pe.artist, `#${pe.id}`].filter(Boolean).join(" · "))), et.append(he("span", "mst-no", We >= 0 ? String(We + 1) : "+"), ee(pe.id), Pe);
        const It = he("li");
        It.append(et), me.append(It);
      }
      V.append(ue, me), Q.append(V);
    }
    return ge || Q.append(he("p", "mst-mute", fe ? `No songs match “${f.trim()}”.` : "No songs to choose from.")), D.append(Q), D;
  }
  function it() {
    var Pe, It, sn, Sn;
    const D = he("section", "mst-make");
    if (D.setAttribute("aria-label", "Make an edition"), M === "review" && re) {
      const v = re.content, G = H, ce = G.free ? "Free" : _i(au(G.price) ?? "x");
      D.append(he("h4", "mst-mh", "Check your edition"));
      const Z = he("div", "mst-rel"), te = he("span", "mst-txt");
      te.append(he("b", "", v.title), he("small", "", `${re.name} · ${ww[v.format]} · ${bw[v.kind]}`)), Z.append(ee(v.cover), te);
      const $e = he("ol", "mst-tl");
      for (const Te of v.tracks) {
        const lt = T(Te);
        $e.append(he("li", "", `${((Pe = r == null ? void 0 : r.find((st) => st.id === Te)) == null ? void 0 : Pe.title) ?? `#${Te}`}${lt ? ` · in ${S(lt)}` : ""}`));
      }
      const Ve = he("ul", "mst-sum");
      for (const Te of [
        `${v.size.toLocaleString()} ${v.size === 1 ? "copy" : "copies"}, numbered 1 to ${v.size.toLocaleString()}. One per player.`,
        (() => {
          const lt = W && G.withPlays && !G.free ? Pf(G.plays) : null, st = v.payout ? "split equally by song between the wallets that hold them" : "paid straight to this player";
          return `${ce === "Free" ? "Free" : lt ? `${ce} each: ${_i((BigInt(au(G.price) ?? "0") - BigInt(lt)).toString())} ${st}, and ${_i(lt)} into the buyer's player as ${Of(lt)} of this album` : `${ce} each, ${st}`}. ${G.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${G.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        v.art.length ? `Includes ${xo(v.art.length, "piece")} of artwork this player holds.` : "",
        v.notes.liner || (It = v.songNotes) != null && It.length ? `Printed in it: ${[v.notes.liner ? "liner notes" : "", (sn = v.songNotes) != null && sn.length ? xo(v.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        v.humanMade ? `You declare it human made. ${Mf[v.humanMade]}` : "",
        v.payout ? `Paid per song: ${v.tracks.filter((lt) => T(lt)).length} of its songs are in your other wallets (${[...new Set(v.tracks.map(T).filter((lt) => !!lt))].map(S).join(", ")}). ${dM[v.payout]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) Ve.append(he("li", "", Te));
      D.append(Z, $e, Ve, he("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const Fe = he("div", "mst-acts");
      return Fe.append(dn("mst-go", "Sign in my player", () => void qt(), "sign"), dn("mst-ghost", "Back", () => {
        M = "form", re = null, w = "", le();
      })), D.append(Fe), D;
    }
    D.append(he("h4", "mst-mh", "New edition")), D.append(U("Songs", H.tracks.some((v) => T(v)) ? "Tap songs below to add them in the order they play. With songs from your other wallets, each sale is split equally by song between the wallets that hold them. Masters are for holding: listing one for sale pauses this edition." : "Tap songs below to add them in the order they play.", Ue())), b.length && D.append(he("p", "mst-warn", `Songs in ${b.map(S).join(", ")} could not be read just now, so they are not offered.`)), D.append(U("Title", "", oe("title", 60, "Name of the release"))), D.append(U("Format", "CD and vinyl are separate editions, each numbered on its own.", Ee("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const ae = he("div", "mst-covers");
    ae.dataset.scroll = "covers";
    const fe = [.../* @__PURE__ */ new Set([...H.tracks, ...o ?? []])];
    for (const v of fe) {
      const G = dn(`mst-cv${H.cover === v ? " on" : ""}`, "", () => {
        H.cover = v, w = "", le();
      }, `cover-${v}`);
      G.setAttribute("aria-pressed", String(H.cover === v)), G.setAttribute("aria-label", H.tracks.includes(v) ? `Cover: the artwork of song #${v}` : `Cover: image #${v}`), G.append(ee(v), he("small", "", `#${v}`)), ae.append(G);
    }
    const Q = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : fe.length ? "Covers must be held by this player or a wallet under it." : "Choose a song first. Covers must be held by this player or a wallet under it.";
    D.append(U("Cover", Q, ae));
    const ge = oe("size", 5);
    ge.inputMode = "numeric", D.append(U("Copies", `1 to ${Nf.toLocaleString()}. Each copy is numbered. Fixed for good.`, ge));
    const Le = he("div", "mst-inline"), ht = he("label", "mst-check"), be = he("input");
    if (be.type = "checkbox", be.checked = H.free, be.dataset.k = "d-free", be.onchange = () => {
      H.free = be.checked, le();
    }, ht.append(be, document.createTextNode(" Free")), !H.free) {
      const v = oe("price", 12, "1");
      v.inputMode = "decimal", Le.append(v, he("span", "mst-unit", "STX"));
    }
    if (Le.append(ht), D.append(U("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", Le)), W && !H.free) {
      const v = he("div", "mst-f"), G = he("label", "mst-check"), ce = he("input");
      if (ce.type = "checkbox", ce.checked = H.withPlays, ce.dataset.k = "d-withPlays", ce.onchange = () => {
        H.withPlays = ce.checked, le();
      }, G.append(ce, document.createTextNode(" Include plays with each copy")), v.append(G), H.withPlays) {
        const Z = he("div", "mst-inline"), te = oe("plays", 12, "0.1");
        te.inputMode = "decimal", Z.append(te, he("span", "mst-unit", "STX of each price")), v.append(Z, he("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${Of("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else v.append(he("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      D.append(v);
    }
    const I = he("details", "mst-more");
    I.dataset.k = "d-more", I.append(
      he("summary", "", "Notes (optional)"),
      U("Genre", "", oe("genre", Mi.genre, "e.g. Chiptune")),
      U("About it", "", oe("description", Mi.description, "A few words for the shop", !0)),
      U("Credits", "", oe("credits", Mi.credits, "Who made it", !0))
    ), (H.genre || H.description || H.credits) && (I.open = !0), D.append(I);
    const _ = he("details", "mst-more");
    _.dataset.k = "d-words";
    const se = oe("liner", Mi.liner, H.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    se.rows = 6, _.append(
      he("summary", "", "Words on the record (optional)"),
      U("Liner notes", `Up to ${Mi.liner.toLocaleString()} characters. Paragraphs are kept.`, se)
    );
    for (const v of H.tracks) {
      const G = he("textarea", "mst-in");
      G.maxLength = Bf, G.rows = 2, G.value = H.songNotes[v] ?? "", G.dataset.k = `d-sn-${v}`, G.placeholder = "Its story, or a line of its words", G.oninput = () => {
        H.songNotes[v] = G.value;
      }, _.append(U(`${H.tracks.indexOf(v) + 1}. ${((Sn = r == null ? void 0 : r.find((ce) => ce.id === v)) == null ? void 0 : Sn.title) ?? `#${v}`}`, "", G));
    }
    H.tracks.length || _.append(he("small", "mst-hint", "Choose songs above to add a note to each.")), _.append(he("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (H.liner || Object.values(H.songNotes).some((v) => v.trim())) && (_.open = !0), D.append(_);
    const V = he("label", "mst-check"), ue = he("input");
    ue.type = "checkbox", ue.checked = H.human, ue.dataset.k = "d-human", ue.onchange = () => {
      H.human = ue.checked;
    }, V.append(ue, document.createTextNode(" This music is human made")), D.append(U("Human made", `${Mf[_f]} Signed with the edition, shown in the shop, and fixed for good.`, V));
    const me = he("label", "mst-check"), pe = he("input");
    pe.type = "checkbox", pe.checked = H.inShop, pe.dataset.k = "d-shop", pe.onchange = () => {
      H.inShop = pe.checked;
    }, me.append(pe, document.createTextNode(" List it in the Xtrata record shop")), D.append(U("Start", "", Ee("start", [["on-sale", "On sale"], ["paused", "Paused"]])), me);
    const We = he("div", "mst-acts"), et = dn("mst-go", "Check edition", () => void Ze(), "check");
    return et.disabled = !!X, We.append(et, dn("mst-ghost", "Cancel", () => {
      M = "closed", w = "", le();
    })), D.append(We), D;
  }
  function xt() {
    const D = JSON.stringify([ne, n, !!r, i, a, g]);
    if (D === J && e.childElementCount) return;
    J = D;
    const ae = document.activeElement, fe = ae && e.contains(ae) ? ae.dataset.k : void 0, Q = ae instanceof HTMLInputElement || ae instanceof HTMLTextAreaElement ? [ae.selectionStart, ae.selectionEnd] : null, ge = [...e.querySelectorAll("details[data-k]")].filter((V) => V.open).map((V) => V.dataset.k), Le = [...e.querySelectorAll("details[data-k]")].filter((V) => !V.open).map((V) => V.dataset.k), ht = new Map([...e.querySelectorAll("[data-scroll]")].map((V) => [V.dataset.scroll, V.scrollTop])), be = window.scrollY, I = [];
    if (I.push(he("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const V = he("p", "mst-warn", "Your masters could not be read just now. ");
      V.append(dn("mst-again", "Try again", P)), I.push(V);
    } else if (r) {
      b.length && I.push(he("p", "mst-warn", `Songs in ${b.map(S).join(", ")} could not be read just now.`)), I.push(he("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`));
      const V = Ye();
      if (V.length <= 1) {
        const ue = he("ol", "mst-songs");
        for (const me of r) ue.append(ye(me));
        I.push(ue);
      } else for (const [ue, me] of V.entries()) {
        const pe = he("details", "mst-grp");
        pe.dataset.k = `mg-${me.wallet}`, pe.open = ue === 0;
        const We = he("summary", "mst-grph");
        We.append(he("b", "", ot(me.wallet)), he("span", "", ` · ${xo(me.songs.length, "song")}`));
        const et = he("ol", "mst-songs");
        for (const Pe of me.songs) et.append(ye(Pe));
        pe.append(We, et), I.push(pe);
      }
    }
    if (I.push(he("h3", "mst-h", "Your editions")), X && I.push(he("p", "mst-work", X)), w && I.push(he("p", "mst-warn", w)), z && !X && I.push(he("p", "mst-ok", z)), M !== "closed" && (r != null && r.length)) I.push(it());
    else if (r != null && r.length) {
      const V = dn("mst-go mst-new", "Make an edition", () => {
        M = "form", z = "", w = "", (o === null || d) && C(n).then((ue) => {
          o = ue, d = !1;
        }, () => {
          d = !0;
        }).finally(le), le();
      }, "new");
      t.signEdition || (V.disabled = !0), I.push(V);
    }
    const _ = (s ?? []).filter((V) => V.edition), se = (s ?? []).filter((V) => !V.edition);
    if (a && !s) I.push(he("p", "mst-warn", "Your editions could not be read just now."));
    else if (_.length) {
      const V = he("ol", "mst-eds");
      for (const ue of _) V.append(A(ue));
      I.push(V);
    } else s && M === "closed" && I.push(he("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (se.length) {
      const V = he("ol", "mst-rels");
      for (const ue of se) V.append(ie(ue));
      I.push(he("h3", "mst-h", "Earlier releases"), V);
    }
    e.replaceChildren(...I);
    for (const V of ge) {
      const ue = e.querySelector(`details[data-k="${V}"]`);
      ue && (ue.open = !0);
    }
    for (const V of Le) {
      const ue = e.querySelector(`details[data-k="${V}"]`);
      ue && (ue.open = !1);
    }
    for (const [V, ue] of ht) {
      const me = e.querySelector(`[data-scroll="${V}"]`);
      me && (me.scrollTop = ue);
    }
    if (Math.abs(window.scrollY - be) > 1 && window.scrollTo({ top: be }), fe) {
      const V = e.querySelector(`[data-k="${CSS.escape(fe)}"]`);
      if (V == null || V.focus({ preventScroll: !0 }), Q && (V instanceof HTMLInputElement || V instanceof HTMLTextAreaElement))
        try {
          V.setSelectionRange(Q[0], Q[1]);
        } catch {
        }
    }
  }
  function Dt(D) {
    if (D !== n && (n = D, r = null, s = null, o = null, i = a = d = !1, F = -1 / 0, M = "closed", H = Hf(), re = null, $ = null, z = w = "", ne++, e.replaceChildren()), !D) {
      He(!1);
      return;
    }
    !E && !X && (t.now() - F > pM || k(D).join(",") !== g) && ze(D), He(!!(r != null && r.length)), r != null && r.length && xt();
  }
  return { render: Dt };
}
const wM = [
  ["Instagram", /Instagram/],
  ["Threads", /Barcelona/],
  ["Messenger", /Messenger|FB_IAB\/MESSENGER/i],
  ["Facebook", /FBAN|FBAV|FB_IAB|FBIOS|FB4A/],
  ["X", /Twitter/],
  ["TikTok", /BytedanceWebview|musical_ly|TikTok|aweme|Trill/],
  ["LinkedIn", /LinkedInApp/],
  ["Snapchat", /Snapchat/],
  ["Telegram", /Telegram/],
  ["WhatsApp", /WhatsApp/],
  ["LINE", /\bLine\//],
  ["WeChat", /MicroMessenger/],
  ["Discord", /Discord/],
  ["the Google app", /\bGSA\//]
];
function bM(e) {
  for (const [t, n] of wM) if (n.test(e)) return t;
  return null;
}
const X2 = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), G2 = (e) => /Android/.test(e);
function SM(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : X2(t) ? "x-safari-" + n.href : G2(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const xM = (e) => X2(e) ? "Safari" : G2(e) ? "Chrome" : "your browser", Ha = "Xtrata Music player", kM = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function xw(e, t = (n) => n) {
  var o, i, a;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: Ha, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((u) => !!u))];
  for (const u of s) {
    const d = e.standIn === u && kM.has(e.step);
    r.push({
      action: "linked",
      main: u,
      label: `${Ha} · ${t(u)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(u)}.`
    });
  }
  if ((a = e.gate) != null && a.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: Ha, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: Ha, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: Ha, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: Ha, detail: "Open on this device." });
    }
  return r;
}
const Uf = "xtrata.radio.novice", q2 = "xtrata.radio.novice.previewed.v1", kw = 6 * 6e4;
function vM(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(Uf, r), n = r;
    else {
      if (r === "0")
        return t.set(Uf, null), { on: !1, preview: !1 };
      n = t.get(Uf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const AM = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, vw = (e) => AM.test(e ?? ""), EM = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, $M = {
  connect: "MAKE YOUR PLAYER TO LISTEN",
  setup: "MAKE YOUR PLAYER TO LISTEN",
  checking: "CHECKING YOUR PLAYER",
  unavailable: "XTRATA MUSIC IS UNAVAILABLE HERE",
  locked: "UNLOCK TO LISTEN",
  link: "FINISH SETUP TO LISTEN",
  over: "TOO MUCH IN YOUR PLAYER — SEE THIS DEVICE",
  arriving: "YOUR PLAYS ARE ARRIVING",
  out: "OUT OF PLAYS — ADD MORE TO KEEP LISTENING",
  off: "SWITCH PLAYS ON TO LISTEN",
  tab: "PLAYING IN ANOTHER TAB"
}, IM = (e, t) => $M[e] ?? t;
function CM(e, t) {
  switch (e) {
    case "fund":
      return t.arriving ? [] : [
        t.played ? "Out of plays." : "No plays yet.",
        "Tap “Add plays” to top up, or open an album someone shares with you."
      ];
    case "over":
      return ["Your player is holding more than it should, so plays are paused. Open “This device” below to send the extra back."];
    default:
      return [];
  }
}
const LM = "Make your player once, with Face ID or your fingerprint, and the music starts.", TM = "Checking your player…", Zh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function Y2(e) {
  try {
    const t = JSON.parse(e.get(q2) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function NM(e, t) {
  const n = Y2(e).filter((r) => r !== t);
  n.push(t), e.set(q2, JSON.stringify(n.slice(-50)));
}
function Df(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Zh(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Zh();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > kw ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > kw ? { ...e, phase: "done" } : e;
  }
}
const cu = (e) => e.phase === "open" || e.phase === "playing";
function BM(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const MM = [100, 250, 500, 1e3], _M = (e, t = fo) => BigInt(e) * Gn(t);
function PM(e, t = fo, n = 0n) {
  const r = hs - e - n;
  return r > 0n ? Number(r / Gn(t)) : 0;
}
function HM(e, t = fo, n = 0n) {
  const r = e === void 0 ? 0 : PM(e, t, n);
  return MM.map((s) => ({ plays: s, stx: _M(s, t), fits: e !== void 0 && s <= r }));
}
const OM = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, UM = (e) => OM[e.unit](e.amount), Cn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Su = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function DM(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${Su(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${Su(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${Su(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function FM(e) {
  let t = null, n = 0, r = "stx";
  const s = (i) => {
    var u;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const a = i.filter((d) => d.fits);
    n = ((u = a.find((d) => {
      var f;
      return d.plays === ((f = i[1]) == null ? void 0 : f.plays);
    }) ?? a.at(-1)) == null ? void 0 : u.plays) ?? 0;
  };
  function o() {
    var b;
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const a = HM(i.balance, i.fee, i.incoming);
    s(a);
    const u = BM(i.switches);
    (b = u.find((k) => k.id === r)) != null && b.on || (r = "stx");
    const d = [], f = Cn("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push(Cn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Su(i.playsLeft, "play", "plays")} left.`));
    const l = DM(i.done);
    if (l && d.push(Cn("p", "ppp-restock__done", l)), i.arriving)
      d.push(Cn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(Cn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((k) => k.fits))
      d.push(Cn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const k = Cn("div", "ppp-restock__packs");
      k.setAttribute("role", "group"), k.setAttribute("aria-label", "How many plays");
      for (const O of a) {
        const F = Cn("button", "ppp-restock__pack" + (O.plays === n ? " is-on" : ""));
        F.type = "button", F.disabled = !O.fits, F.setAttribute("aria-pressed", String(O.plays === n)), F.append(Cn("b", "", O.plays.toLocaleString()), Cn("span", "", "plays")), F.onclick = () => {
          n = O.plays, o();
        }, k.append(F);
      }
      d.push(k);
      const S = Cn("div", "ppp-restock__ways");
      S.setAttribute("role", "group"), S.setAttribute("aria-label", "How to pay");
      for (const O of u) {
        const F = Cn("button", "ppp-restock__way" + (O.id === r ? " is-on" : ""));
        F.type = "button", F.disabled = !O.on, F.setAttribute("aria-pressed", String(O.id === r)), F.append(Cn("b", "", O.label), Cn("span", "", O.on ? O.blurb : "Soon")), F.onclick = () => {
          r = O.id, o();
        }, S.append(F);
      }
      d.push(S);
      const T = a.find((O) => O.plays === n);
      if (T && r === "stx") {
        const O = Cn("div", "ppp-restock__pay"), F = UM({ unit: "microSTX", amount: T.stx }), E = Cn("p", "ppp-restock__amount");
        E.append("Send ", Cn("b", "", F), " to your player:"), O.append(E, Cn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const B = Cn("div", "ppp-restock__row");
        B.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => ao(T.stx), "")), O.append(B), O.append(Cn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(O);
      }
    }
    d.push(Cn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = Cn("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => t == null ? void 0 : t.close(), d.push(g), t.replaceChildren(...d);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = Cn("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
      const i = t;
      i.addEventListener("close", () => {
        i.remove(), t === i && (t = null);
      }), i.addEventListener("click", (a) => {
        a.target === i && i.close();
      }), document.body.appendChild(i), o(), typeof i.showModal == "function" ? i.showModal() : i.setAttribute("open", "");
    },
    /** The page redrew (a balance changed, plays landed): keep the sheet in step. */
    refresh: o,
    close() {
      t == null || t.close();
    }
  };
}
const Eo = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), jM = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function RM(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: jM(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function zM(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = Eo(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function VM(e, t, n = "", r = 60) {
  const s = Eo(t).split(/\s+/).filter(Boolean), o = Eo(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of e) {
    const u = Eo(a.artist), d = Eo(a.title), f = String(a.id);
    if (o && u !== o) continue;
    let l = 0, g = !0;
    for (const b of s) {
      const k = b.replace(/^#/, "");
      if (d.includes(b)) l += d.startsWith(b) ? 0 : 1;
      else if (/^\d+$/.test(k) && f === k) l += 0;
      else if (u.includes(b)) l += 2;
      else if (/^\d+$/.test(k) && f.startsWith(k)) l += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: a, rank: l });
  }
  return i.sort((a, u) => a.rank - u.rank || a.s.id - u.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const zr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Aw = 12, XM = 14, Ew = (e) => [...e.trim()].length <= XM;
function GM(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = zr("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const u = zr("div", "hint"), d = zr("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), f = zr("ol", "likesList find-list");
  u.setAttribute("role", "status");
  const l = zr("div", "likesTools");
  l.append(a), t.artistsMount ? (e.replaceChildren(l, u, f), t.artistsMount.replaceChildren(d)) : e.replaceChildren(l, u, d, f), a.oninput = () => {
    s = a.value, b();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", b(), t.load().then((k) => {
      n = k, r = "ready", b();
    }, () => {
      r = "failed", b();
    }));
  }
  function b() {
    const k = t.locked();
    if (a.disabled = k, k) {
      if (u.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const B = zr("button", "find-back", "Back to My player");
        B.type = "button", B.onclick = () => t.leaveAlbum(), u.append(" ", B);
      }
      d.replaceChildren(), f.replaceChildren();
      return;
    }
    if (r === "idle") {
      u.textContent = "";
      return;
    }
    if (r === "loading") {
      u.textContent = "Loading the catalogue…";
      return;
    }
    if (r === "failed" || !n) {
      u.textContent = "The catalogue is unavailable right now. ";
      const B = zr("button", "", "Try again");
      B.type = "button", B.onclick = () => {
        r = "idle", g();
      }, u.append(B), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const S = zM(n), T = (B, M, H, re = "", X = "") => {
      const z = zr("button", "find-chip" + (X ? " " + X : "") + (M ? " is-on" : ""), B);
      return z.type = "button", z.setAttribute("aria-pressed", String(M)), re && (z.title = re), z.onclick = H, z;
    }, O = (B, M, H = "") => T(M, Eo(B.name) === Eo(o), () => {
      var re;
      o = Eo(B.name) === Eo(o) ? "" : B.name, b(), o && t.artistsMount && ((re = e.scrollIntoView) == null || re.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${B.name}’s ${B.songs === 1 ? "song" : `${B.songs} songs`}`, H);
    if (t.grid) {
      const B = S.filter((re) => Ew(re.name)), M = S.filter((re) => !Ew(re.name)), H = i ? M : M.filter((re) => Eo(re.name) === Eo(o));
      d.replaceChildren(
        ...B.map((re) => O(re, re.name)),
        ...M.length ? [T(i ? "Fewer artists" : `${M.length} more ${M.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, b();
        }, "", "find-more")] : [],
        ...H.map((re) => O(re, `${re.name} · ${re.songs}`, "find-chip--long"))
      );
    } else {
      const B = i ? S : S.slice(0, Aw);
      d.replaceChildren(
        ...B.map((M) => O(M, `${M.name} · ${M.songs}`)),
        ...S.length > Aw ? [T(i ? "Fewer artists" : `All ${S.length} artists`, !1, () => {
          i = !i, b();
        })] : []
      );
    }
    const F = VM(n, s, o), E = t.current();
    f.replaceChildren(...F.songs.map((B) => {
      var re, X;
      const M = zr("li", "lrow" + (B.id === E ? " now" : "")), H = zr("button", "lt", B.title);
      if (H.type = "button", H.title = `Play “${B.title}”${B.artist ? ` by ${B.artist}` : ""}`, H.onclick = () => t.play(B.id), (re = t.explicit) != null && re.call(t, B.id)) {
        const z = zr("span", "exp", "E");
        z.title = "Explicit lyrics: only plays when you choose it", H.append(" ", z);
      }
      if ((X = t.liked) != null && X.call(t, B.id)) {
        const z = zr("span", "find-liked", "♥");
        z.title = "You like this song", z.setAttribute("role", "img"), z.setAttribute("aria-label", "Liked"), M.append(H, z);
      } else M.append(H);
      return M.append(zr("span", "find-by", `${B.artist ? B.artist + " · " : ""}#${B.id}`)), M;
    })), u.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${S.length.toLocaleString()} artists. Search, or pick an artist.` : F.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : F.total > F.songs.length ? `Showing ${F.songs.length} of ${F.total.toLocaleString()}. Type more to narrow it down.` : `${F.total} ${F.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: b };
}
function qM(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const $w = (e, t, n) => p0(g0(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), YM = 317, KM = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, WM = 15 * 6e4, JM = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function Ff(e, t) {
  return e.standalone ? null : t ? "prompt" : JM(e) ? "ios" : null;
}
const za = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function ZM(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function QM(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Vr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, e_ = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function t_(e, t, n = "safari") {
  const r = QM(n), s = Vr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", za.title);
  const o = Vr("div", "a2hs-card"), i = Vr("div", "a2hs-head"), a = Vr("img", "a2hs-icon");
  a.src = e, a.alt = "";
  const u = Vr("div");
  u.append(Vr("h2", "", za.title), Vr("p", "", za.body)), i.append(a, u);
  const d = Vr("ol", "a2hs-steps");
  r.steps.forEach((g, b) => {
    const k = Vr("li");
    k.append(Vr("i", "", String(b + 1)), Vr("span", "", g)), d.append(k);
  });
  const f = Vr("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(e_(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const l = Vr("button", "a2hs-close", za.close);
  return l.type = "button", l.onclick = t, o.append(i, d, l), s.append(o, f), s.onclick = (g) => {
    g.target === s && t();
  }, s;
}
function n_(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : Ff(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", za.label), e.button.title = za.label, e.button.onclick = () => {
    var a;
    const i = Ff(e.env(), !!t);
    if (i === "prompt" && t) {
      const u = t;
      t = null;
      try {
        u.prompt();
      } catch {
      }
      o();
      return;
    }
    i === "ios" && !n && (n = t_(e.icon, s, ZM(e.env().userAgent)), e.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Ff(e.env(), !!t) };
}
const Iw = document.getElementById("ppp");
Iw && r_(Iw);
function r_(e) {
  var H0, O0;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = Nx(), s = (c) => e.querySelector(c), o = s(".ppp-frame"), i = /in the listening wallet|One more passkey check|backup words in the box/;
  let a = "";
  function u(c) {
    o.getClientRects().length || window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), requestAnimationFrame(() => {
      const h = o.getBoundingClientRect(), m = h.height > 0 && h.top >= 0 && h.bottom <= (window.innerHeight || document.documentElement.clientHeight);
      (c || !m) && o.scrollIntoView({ behavior: "smooth", block: "center" }), o.classList.remove("ppp-flash"), o.offsetWidth, o.classList.add("ppp-flash");
    });
  }
  let d = null;
  const f = async (c, h) => {
    const m = await fetch(c, { cache: "no-store", ...h, signal: AbortSignal.timeout(15e3) }), p = await m.json().catch(() => ({}));
    if (!m.ok) throw new Error((p == null ? void 0 : p.error) || `Request failed (${m.status}).`);
    return p;
  }, l = AT({
    now: Date.now,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    config: (c) => f("/radio/listening-wallet/config?main=" + encodeURIComponent(c || "")),
    links: async (c) => (await f("/radio/listening-wallet/link?main=" + encodeURIComponent(c))).links ?? [],
    mainOf: async (c) => {
      var m;
      const h = (await f("/radio/listening-wallet/link?listening=" + encodeURIComponent(c))).links;
      return ((m = h == null ? void 0 : h.find((p) => p.listening === c)) == null ? void 0 : m.main) ?? null;
    },
    saveLink: async (c) => {
      await f("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(c) });
    },
    bridge: async (c) => {
      d = document.createElement("iframe"), d.title = "Xtrata listening wallet", d.setAttribute("allow", `publickey-credentials-get ${c}; publickey-credentials-create ${c}`), d.referrerPolicy = "no-referrer";
      const h = new Promise((we, Be) => {
        d.addEventListener("load", () => we(), { once: !0 }), setTimeout(() => Be(new Error("The listening wallet did not load.")), 15e3);
      });
      d.src = c + "/", o.replaceChildren(d), await h;
      const m = new kx({ walletOrigin: c, frame: d, timeoutMs: 30 * 6e4 }), p = /* @__PURE__ */ new Set([
        "listening.unlock",
        "listening.link",
        "listening.prove",
        "listening.backup",
        "listening.signAward",
        "listening.approveSession",
        "listening.prepareReturn",
        "listening.signEdition",
        "listening.signSendRecord",
        "listening.signGive",
        "listening.signEditionStatement",
        "listening.signPurchase",
        "listening.forget",
        "listening.signListener",
        "listening.signCompilation"
      ]), K = (we, Be) => p.has(we) ? m.request(we, Be) : Promise.race([
        m.request(we, Be),
        new Promise((Oe, pt) => setTimeout(() => pt(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await K("listening.status"), { request: K };
    },
    chain: {
      verify: iT,
      balance: cT,
      account: aT,
      owner: lT,
      broadcast: uT,
      transaction: dT,
      confirmedNonce: async (c) => {
        const h = await gi(`/v2/accounts/${c}?proof=0`);
        if (!Number.isSafeInteger(h == null ? void 0 : h.nonce) || h.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(h.nonce);
      }
    },
    signWithMain: (c, h) => Xl({ ...h, network: "mainnet", stxAddress: c }),
    deposit: (c, h, m) => new Promise((p, K) => pm({
      recipient: h,
      amount: m.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: c,
      network: new lu(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (we) => p(we.txId || ""),
      onCancel: () => K(new Error("Deposit cancelled. Nothing was sent.")),
      onError: K
    })),
    validate: fT,
    tabLock: (c) => new Promise((h) => {
      const m = navigator.locks;
      if (!(m != null && m.request)) {
        h(!0);
        return;
      }
      m.request("xtrata-ppp:" + c, { ifAvailable: !0 }, async (p) => {
        h(!!p), p && await new Promise(() => {
        });
      });
    }),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    changed: () => vt(l.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (c) => {
      var h, m;
      return F.funder(c, () => gT(c, gi), !!((m = (h = l.snapshot().gate) == null ? void 0 : h.gifts) != null && m.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (c) => {
        var h;
        return CT((h = await f("/radio/listening-wallet/backup?player=" + encodeURIComponent(c))) == null ? void 0 : h.backup);
      },
      save: async (c) => {
        await f("/radio/listening-wallet/backup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(c) });
      }
    },
    giftInfo: async (c) => {
      const h = await f("/radio/gift/for?wallet=" + encodeURIComponent(c)), m = h == null ? void 0 : h.gift;
      if (!m) return null;
      if (typeof m.returnTo != "string" || typeof m.treasury != "string") throw new Error("Unreadable gift record.");
      return {
        returnTo: m.returnTo,
        from: typeof m.from == "string" ? m.from : null,
        source: String(m.source ?? ""),
        amount: String(m.amount ?? "0"),
        treasury: m.treasury,
        state: m.state === "sending" ? "sending" : "arrived",
        player: m.player ?? null,
        ...m.drop === "players" || m.drop === null ? { drop: m.drop } : {}
      };
    },
    // Music Hero awards: a failed request throws (shown as "can't check"), it is never read as "no award" or "no plays".
    awardStatus: async (c) => {
      const h = await f("/radio/awards/status?address=" + encodeURIComponent(c));
      if (typeof (h == null ? void 0 : h.state) != "string") throw new Error("Unreadable award status.");
      return h;
    },
    awardName: async (c) => {
      const h = await f("/radio/awards/name?address=" + encodeURIComponent(c));
      if ((h == null ? void 0 : h.name) !== null && typeof (h == null ? void 0 : h.name) != "string") throw new Error("Unreadable name.");
      return h.name;
    },
    awardNote: async (c, h) => {
      const m = await f("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: c, name: h }) });
      if (typeof (m == null ? void 0 : m.record) != "string" || typeof (m == null ? void 0 : m.signature) != "string" || !Number.isSafeInteger(m == null ? void 0 : m.cls) || !Number.isSafeInteger(m == null ? void 0 : m.number) || !Number.isSafeInteger(m == null ? void 0 : m.plays)) throw new Error("Unreadable award note.");
      return { cls: m.cls, number: m.number, plays: m.plays, record: m.record, signature: m.signature, name: typeof m.name == "string" ? m.name : null };
    },
    history: (c, h) => wT(c, (m) => gi(m), h),
    likesChanged: () => {
      var c, h;
      (h = (c = window.XtrataRadio) == null ? void 0 : c.refreshLikes) == null || h.call(c);
    },
    likeState: async (c, h) => {
      const m = await f("/radio/chain-likes?" + new URLSearchParams({ wallet: c, ids: String(h) })), p = Array.isArray(m == null ? void 0 : m.rows) ? m.rows.find((K) => (K == null ? void 0 : K.id) === h) : null;
      if (!p || typeof p.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: p.liked, by: Array.isArray(p.by) ? p.by.filter((K) => typeof K == "string") : p.liked ? [c] : [] };
    },
    likeSent: (c, h) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: c, liked: h } })),
    nameOf: (c) => Po(c) ?? void 0,
    likeConfirmed: (c, h) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: c, liked: h } })),
    likeFailed: (c) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: c } }))
  }), g = (c, h, m, p, K, we) => new Promise((Be, Oe) => pm({
    recipient: p,
    amount: K.toString(),
    memo: we,
    stxAddress: m,
    network: new lu(),
    appDetails: { name: c, icon: "/favicon.svg" },
    onFinish: (pt) => Be(pt.txId || ""),
    onCancel: () => Oe(new Error(h)),
    onError: Oe
  })), b = (c, h) => new Promise((m, p) => {
    var Oe, pt;
    const K = ((Oe = h.shares) == null ? void 0 : Oe.contract) ?? ((pt = h.split) == null ? void 0 : pt.contract);
    if (!K) {
      p(new Error("That order is paid in one go to the artist."));
      return;
    }
    const [we, Be] = K.split(".");
    fL({
      contractAddress: we,
      contractName: Be,
      functionName: "send-many",
      // Paid per song: every holder's part, then the plays; plays included: the artist, then the plays.
      functionArgs: h.shares ? WL(h.shares, h.memo) : JL({ ...h.split, memo: h.memo }),
      postConditionMode: Si.Deny,
      postConditions: [PC(c, sc.Equal, BigInt(h.amount))],
      network: new lu(),
      stxAddress: c,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (en) => m(en.txId || ""),
      onCancel: () => p(new Error("Payment cancelled. Nothing was sent.")),
      onError: p
    });
  }), k = (c) => F.incomingStarter() && c.canAnother && c.hadGift === !1 && !c.main && c.listening && !c.createdHere && !c.brandNew && ["locked", "ready", "fund", "over", "link"].includes(c.step) && !c.busy ? () => void l.create({ quick: !0, another: !0 }) : null, S = (c) => k(c) && c.canForget ? () => {
    T.start(c), vt(l.snapshot());
  } : null, T = UB({
    json: f,
    unlock: () => void l.unlock(),
    returnAll: () => void l.returnFunds("all"),
    forget: () => l.forget(),
    backup: () => void l.backup(),
    keepBoth: (c) => k(c),
    who: (c) => St(c),
    changed: () => vt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    dust: (c) => {
      var h;
      return BigInt(((h = c.gate) == null ? void 0 : h.limits.returnFee) ?? "3000");
    }
  }), O = () => ({ quick: !!F.incomingStarter(), ...T.claiming() ? { another: !0 } : {} }), F = nB({
    json: f,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    pay: (c, h, m, p) => g("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", c, h, m, p),
    sign: (c, h) => Xl({ ...h, network: "mainnet", stxAddress: c }),
    giftSent: (c, h) => l.giftSent(c, h),
    claiming: (c) => l.giftClaiming(c),
    batchDays: () => {
      var c, h;
      return (h = (c = l.snapshot().gate) == null ? void 0 : c.gifts) == null ? void 0 : h.batchDays;
    },
    claimNew: (c) => k(c),
    replaceOld: (c) => S(c),
    album: { bind: (c) => l.bindAlbum(c), arrived: async (c, h, m, p) => {
      X.invalidate(), await l.albumArriving(c, h, m, p);
    } },
    who: (c) => St(c),
    changed: () => vt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: Date.now
  }), E = (c) => {
    Promise.resolve(l.openAlbum(c)).then(() => {
      if (!hl()) return;
      const h = l.snapshot();
      window.dispatchEvent(new CustomEvent(h.slot === c && !h.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let B;
  const M = (c) => {
    c !== B && (B = c, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: c } })));
  }, H = document.getElementById("mastersBox"), re = H ? mM(H, {
    json: f,
    now: Date.now,
    changed: () => vt(l.snapshot()),
    signEdition: (c, h, m) => l.signEdition(c, h, m),
    signStatement: (c, h, m) => l.signEditionStatement(c, h, m),
    show: (c) => window.dispatchEvent(new CustomEvent(c === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    // The wallets under this player (umbrella.ts, made further down: before then, not known yet).
    others: () => {
      try {
        return ze.otherWallets();
      } catch {
        return null;
      }
    },
    who: (c) => {
      try {
        return St(c);
      } catch {
        return `${c.slice(0, 6)}…${c.slice(-4)}`;
      }
    },
    play: (c) => {
      var h, m;
      (m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, X = fB({
    json: f,
    open: E,
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: Date.now,
    changed: () => vt(l.snapshot()),
    archived: (c) => le.isArchived(c)
  }), z = {
    get: (c) => {
      try {
        return localStorage.getItem(c);
      } catch {
        return null;
      }
    },
    set: (c, h) => {
      try {
        h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
      } catch {
      }
    }
  }, w = vM(location.search, z);
  w.on && (document.documentElement.dataset.novice = w.preview ? "preview" : "1");
  const $ = (c) => w.on && c.solo, W = w.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), R = W ? document.getElementById("album") : null, ne = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (c) => void l.topUpAlbum(c),
    openPlayer: () => void l.openAlbum(0)
  }, J = R ? rw(R, ne) : null, le = OB({
    json: f,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    sign: (c, h) => Xl({ ...h, network: "mainnet", stxAddress: c }),
    signShelf: (c, h) => l.signShelf(c, h),
    pay: (c, h, m, p) => g("Xtrata Music · album", "Payment cancelled. Nothing was sent.", c, h, m, p),
    paySplit: b,
    // Paying with the player's own STX (claude/radio-pay-from-player.md): the wallet box shows and signs it.
    // The wallet box lives under You: from the Shop, go there while it asks, then back to the same edition.
    playerPay: {
      can: () => l.canPayFromPlayer(),
      balance: () => l.ownBalance(),
      fee: (c) => l.purchaseFee(c),
      pay: async (c, h) => {
        const m = document.documentElement.getAttribute("data-tab") === "shop";
        m && window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
        try {
          return await l.payFromPlayer(c, h);
        } finally {
          m && window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open"));
        }
      }
    },
    album: { next: async (c) => {
      var h;
      return Number((h = await f("/radio/gift/slots?root=" + encodeURIComponent(c))) == null ? void 0 : h.next);
    }, bind: (c) => l.bindAlbum(c) },
    albumArrived: () => {
      X.invalidate(), vt(l.snapshot());
    },
    copies: (c, h) => {
      var m;
      return F.copies(c, h, ((m = l.snapshot().gate) == null ? void 0 : m.radioUrl) ?? null);
    },
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root;
      return { address: h, unlocked: !!h && ["ready", "fund", "over", "link"].includes(c.step) };
    },
    open: (c) => Z(c, !0),
    who: (c) => St(c),
    art: { song: (c, h) => h && Ao(String(c)) || Jl(String(c)), cover: (c) => Oa(c) },
    audition: NB({
      changed: () => vt(l.snapshot()),
      quiet: () => {
        var h;
        const c = window.XtrataRadio;
        try {
          (h = c == null ? void 0 : c.getState) != null && h.call(c).playing && c.playPause();
        } catch {
        }
      }
    }),
    changed: () => vt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: () => Date.now()
  }), He = FB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root;
      return { address: h, unlocked: !!h && ["ready", "fund", "over", "link"].includes(c.step) };
    },
    record: () => {
      const c = l.snapshot().award;
      return (c == null ? void 0 : c.state) === "claimed" && c.holds === !0 && !c.sendTx && Number.isSafeInteger(c.inscription) ? c.inscription : null;
    },
    copies: () => le.all().filter((c) => Number.isSafeInteger(c.copy) && !!c.edition).map((c) => {
      var h, m;
      return { id: c.id, title: c.title, copy: c.copy, plays: !!((m = (h = c.edition) == null ? void 0 : h.terms) != null && m.plays) && c.edition.terms.plays !== "0" };
    }),
    sendInscription: (c, h) => l.sendInscription(c, h),
    sent: () => l.sentInscriptions(),
    signGive: (c, h, m) => l.signGive(c, h, m),
    gave: (c, h) => le.gave(c, h),
    returnTo: () => {
      const c = l.snapshot();
      return c.returnToKind === "chosen" ? c.returnTo : void 0;
    },
    linked: () => l.snapshot().linked,
    setReturnTo: (c) => l.setReturnAddress(c),
    busy: () => !!l.snapshot().busy,
    changed: () => vt(l.snapshot()),
    explorer: (c) => `https://explorer.hiro.so/txid/${c}?chain=mainnet`,
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    }
  }), ze = GB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root, m = !!h && ["ready", "fund", "over", "link"].includes(c.step);
      return { root: h, unlocked: m, canSign: m && l.canListener() };
    },
    hasStacksWallet: () => Cm(),
    signWallet: (c, h) => Xl({ ...h, network: "mainnet", stxAddress: c }),
    signListener: (c, h, m, p) => l.signListener(c, h, m, p),
    readOwn: () => l.listenerRead(),
    resolveName: async (c) => {
      var h;
      return ((h = await UN({ name: c, network: "mainnet" })) == null ? void 0 : h.address) ?? null;
    },
    showBox: () => u(!0),
    nameOf: (c) => Po(c) ?? void 0,
    who: (c) => St(c),
    busy: () => !!l.snapshot().busy,
    changed: () => vt(l.snapshot()),
    now: () => Date.now()
  }), C = KB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root, m = !!h && ["ready", "fund", "over", "link"].includes(c.step);
      return { root: h, unlocked: m, canSign: m && l.canCompile() && l.canListener() };
    },
    songs: () => ze.songsByWallet(),
    readSongs: () => ze.readSongs(),
    mainWallet: () => ze.mainWallet(),
    sign: (c, h) => l.signCompilation(c, h),
    who: (c) => St(c),
    showBox: () => u(!0),
    copy: (c) => Kh(c),
    link: (c) => `${location.origin}${location.pathname}?release=${c}`,
    openMasters: () => window.dispatchEvent(new CustomEvent("xtrata:radio-masters-open")),
    busy: () => !!l.snapshot().busy,
    changed: () => vt(l.snapshot())
  }), P = R ? HB(R) : null, de = "xtrata.radio.award.later.v1";
  let Ie = "ready", Ne = !1, Ze = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(de) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), qt = !1;
  const nt = "xtrata.radio.tier.v1";
  let Ae = (() => {
    const c = z.get(nt);
    return Wl(c) ? Vi(c) : null;
  })();
  const ee = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function ye(c) {
    var K;
    if (c.listening && c.slot === 0 && ["fund", "ready", "over"].includes(c.step) && !(c.gift && c.gift.drop === void 0)) {
      let we = null;
      try {
        we = c.gift && !c.gift.player && c.gift.drop === "players" ? KN(BigInt(c.gift.amount)) : null;
      } catch {
        we = null;
      }
      ((K = c.award) == null ? void 0 : K.state) === "claimed" && c.award.holds === !1 && (we = null), ((we == null ? void 0 : we.id) ?? null) !== ((Ae == null ? void 0 : Ae.id) ?? null) && (Ae = we, z.set(nt, we ? we.id : null));
    }
    const h = document.documentElement;
    Ae ? h.dataset.tier = Ae.id : delete h.dataset.tier;
    const m = document.querySelector("#ppp .ppp-head h3");
    if (!m) return;
    let p = m.querySelector(".ppp-tier");
    if (!Ae) {
      p == null || p.remove();
      return;
    }
    p || (p = j("span", "", "ppp-tier"), m.append(p)), p.dataset.tier = Ae.id, p.textContent = `${Ae.mark} ${Ae.name.toUpperCase()} PLAYER`, p.title = `A ${Ae.name} player from the Xtrata Music giveaway`;
  }
  const ie = (() => {
    var c;
    try {
      return !!((c = window.matchMedia) != null && c.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), A = document.getElementById("a2hs");
  A && n_({
    button: A,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: ie })
  });
  let U = w.on ? YM : null, oe = !1, Ee = 0, Se = "";
  w.on && f("/radio/giveaway/players/intro").then((c) => {
    const h = c && c.song === null ? null : KM(c == null ? void 0 : c.song) ? c.song : U;
    h !== U && !oe && (U = h, vt(l.snapshot()));
  }).catch(() => {
  });
  const Ye = (() => {
    try {
      const c = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(c) && c >= 1 && c <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(c));
      const h = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(h) && h >= 1 ? h : null;
    } catch {
      return null;
    }
  })(), ot = (c) => {
    var p, K, we;
    if (!oe || U === null) return !1;
    if (Date.now() - Ee > WM || c.step === "ready")
      return c.step !== "ready" && (oe = !1), !1;
    const h = (K = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : K.call(p), m = Number((we = h == null ? void 0 : h.nowPlaying) == null ? void 0 : we.tokenId);
    return Date.now() - Ee < 2e4 && !Number.isSafeInteger(m) ? !0 : m !== U ? (oe = !1, !1) : !0;
  };
  function Qe() {
    const c = window.XtrataRadio;
    if (!(U === null || !(c != null && c.playToken))) {
      oe = !0, Ee = Date.now(), l.holdFirstPlay(), vt(l.snapshot());
      try {
        c.playToken(U);
      } catch {
        oe = !1;
      }
    }
  }
  const ke = () => {
    var p, K;
    if (!oe || U === null) return null;
    const c = (K = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : K.call(p), h = c != null && c.nowPlaying && Number(c.nowPlaying.tokenId) === U ? c.nowPlaying : null, m = Nd.get(U);
    return { title: (h == null ? void 0 : h.title) || (m == null ? void 0 : m.title) || "", artist: (h == null ? void 0 : h.artist) || (m == null ? void 0 : m.artist) || "", art: `/radio/artwork?id=${U}`, playing: !!(c != null && c.playing) };
  }, Ue = w.on && R ? xB(R) : null, it = Date.now();
  let xt = !1, Dt = null, D = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const ae = () => {
    D = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    vt(l.snapshot());
  }, fe = (c, h) => {
    var we;
    if (!Ue || h || D) return null;
    if (!c.gate || c.step === "loading" || (xt = !0), !xt) return Date.now() - it < 1e4 ? "checking" : null;
    if (!$(c) || T.active() && c.step !== "intro") return null;
    if (c.step === "intro" || c.step === "unsupported") return F.incomingStarter() ? "gift" : "new";
    if (c.step === "locked") return "back";
    const p = c.slot === 0 && !((we = c.gift) != null && we.player), K = p && !c.entries.some((Be) => Be.kind === "play");
    return c.step === "fund" && K ? c.depositPending ? "arriving" : "empty" : c.step === "ready" && p && (Dt === "landed" || Dt === "arriving" && (K || oe)) ? "landed" : c.step === "loading" && Dt !== "checking" ? Dt : null;
  };
  let Q = !1;
  const ge = (() => {
    try {
      return qM(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function Le(c, h, m = [], p) {
    if (!Ue) return;
    const K = p !== void 0 ? p : fe(c, h);
    if (Dt = K, delete document.documentElement.dataset.noviceBoot, !K) {
      Ue.render(null, h);
      return;
    }
    const we = [...m];
    K === "arriving" && c.arrival && we.push(Cd(c.arrival)), c.step === "unsupported" ? we.push(j("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : c.error && we.push(j("p", c.error, "ppp-warn"));
    const Be = K === "gift" ? F.incomingStarter() : null;
    Be && (U === null || ge) && !Q && c.step === "intro" && !c.busy && !c.armed && !c.error && !ns && (Q = !0, l.create({ quick: !0, ...T.claiming() ? { another: !0 } : {} })), Ue.render({
      mode: K,
      status: we,
      asking: !!c.busy || c.armed,
      busy: !!c.busy,
      canStart: (c.step === "intro" || c.step === "locked") && !ns,
      plays: Be ? Be.plays : K === "landed" ? c.playsLeft : null,
      from: (Be == null ? void 0 : Be.from) ?? null,
      tier: Ae,
      mystery: ee,
      spot: Ye,
      installed: ie,
      intro: Be && U !== null && !ge && c.step === "intro" ? { ready: !0 } : null,
      now: ke(),
      albums: K === "landed" ? It.map((Oe) => ({ title: Oe.title, by: Oe.subtitle, cover: Oa(Oe.cover), run: () => {
        ae(), Z(Oe, !0);
      } })) : [],
      claimNew: K === "back" ? k(c) : null,
      replaceOld: K === "back" ? S(c) : null,
      start: () => {
        Be && U !== null && !ge && Qe(), l.create(O());
      },
      unlock: () => void l.unlock(),
      returning: () => void l.unlock(!0),
      restock: () => I(),
      full: () => {
        var en, Lt, At;
        const Oe = window.XtrataRadio, pt = K === "landed" && !((Lt = (en = Oe == null ? void 0 : Oe.getState) == null ? void 0 : en.call(Oe)) != null && Lt.playing);
        oe = !1, ae(), pt && ((At = Oe == null ? void 0 : Oe.playPause) == null || At.call(Oe));
      }
    });
  }
  Ue && setTimeout(() => {
    xt || vt(l.snapshot());
  }, 10100), tl(() => {
    (Ue != null && Ue.showing() || document.documentElement.dataset.asking || le.wantsArt()) && vt(l.snapshot());
  });
  const be = FM({
    input: () => {
      var K, we, Be, Oe;
      const c = l.snapshot();
      if (!["fund", "ready", "over"].includes(c.step)) return null;
      const h = c.slot === 0 ? { address: c.listening, balance: c.balance } : { address: c.root, balance: (K = c.likeFunds) == null ? void 0 : K.balance };
      if (!h.address) return null;
      const m = c.slot === 0 ? c.entries : [], p = m.filter((pt) => pt.kind === "play" && pt.status === "confirmed");
      return {
        playsLeft: h.balance === void 0 ? null : to(h.balance),
        balance: h.balance,
        incoming: 0n,
        fee: BigInt(((we = c.gate) == null ? void 0 : we.limits.playFee) ?? "300"),
        address: h.address,
        switches: ((Be = c.gate) == null ? void 0 : Be.restock) ?? {},
        backedUp: c.backedUp,
        done: p.length ? { plays: p.length, artists: new Set(p.map((pt) => pt.recipient)).size, likes: m.filter((pt) => pt.kind === "like" && pt.status === "confirmed" && pt.liked).length } : null,
        arriving: c.slot === 0 ? c.depositPending : !!((Oe = c.likeFunds) != null && Oe.pending)
      };
    },
    copyButton: (c, h, m, p) => Kr(c, h, m, p, () => {
      vt(l.snapshot());
    })
  }), I = () => {
    if (!l.snapshot().unproven) {
      be.open();
      return;
    }
    l.prove().then((c) => {
      c && be.open();
    });
  }, _ = document.getElementById("albumList"), se = _ ? rw(_, ne, { list: !0 }) : null, V = "xtrata.radio.album.last.v1", ue = () => {
    try {
      const c = JSON.parse(localStorage.getItem(V) || "null");
      return c && typeof c.root == "string" && Number.isSafeInteger(c.slot) && c.slot > 0 && c.player && Array.isArray(c.player.tracks) ? c : null;
    } catch {
      return null;
    }
  };
  let me = "";
  const pe = (c) => {
    const h = JSON.stringify(c);
    if (h !== me) {
      me = h;
      try {
        localStorage.setItem(V, h);
      } catch {
      }
    }
  };
  let We = null;
  window.XtrataRadioLikeHandler = (c) => {
    var m;
    if (!c || !Number.isSafeInteger(c.song) || c.song < 0) return !1;
    (m = l.snapshot().likeFunds) != null && m.album && (jt = !0), po();
    const h = hr(c.song, { title: c.title, artist: c.artist });
    return l.heart({ song: c.song, title: h.title || void 0, artist: h.artist || void 0, likedBy: Array.isArray(c.likedBy) ? c.likedBy : void 0 });
  };
  let et;
  window.XtrataRadioListeningIdentity = () => {
    const c = l.snapshot();
    return c.solo && c.step !== "off" && c.step !== "elsewhere" ? c.listening : void 0;
  };
  const Pe = (c) => {
    var m, p;
    const h = window.XtrataRadioListeningIdentity();
    h !== et && (et = h, (p = (m = window.XtrataRadio) == null ? void 0 : m.refreshLikes) == null || p.call(m));
  };
  let It = [], sn = 0, Sn = !1, v = null;
  const G = (c) => {
    var h, m;
    Sn || !((m = (h = c.gate) == null ? void 0 : h.gifts) != null && m.enabled) || Date.now() - sn < 6e4 || (sn = Date.now(), f("/radio/gift/featured").then((p) => {
      It = (Array.isArray(p == null ? void 0 : p.players) ? p.players : []).filter((K) => K && typeof K.id == "string" && typeof K.title == "string" && Array.isArray(K.tracks) && K.tracks.length > 0).slice(0, 6), Sn = !0, It.length && vt(l.snapshot());
    }).catch(() => {
    }));
  }, ce = (c) => {
    var h;
    return v && c.slot === 0 && !((h = c.gift) != null && h.player) && ["ready", "fund", "loading"].includes(c.step) ? v : null;
  }, Z = (c, h = !1) => {
    var p, K;
    v = c, vt(l.snapshot());
    const m = c && h ? Ur(c)[0] : null;
    m && ((K = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || K.call(p, m.id));
  }, te = /* @__PURE__ */ new Map(), $e = () => {
    var pt, en, Lt, At, Tt, rt, Kt, wt, Mn;
    const c = l.snapshot(), h = [], m = /* @__PURE__ */ new Set(), p = (ct) => Ur(ct).map((Wt) => ({ id: Wt.id, title: Wt.title })), K = (ct) => {
      var Wn, is;
      const Wt = (Wn = ct == null ? void 0 : ct.edition) == null ? void 0 : Wn.content, _n = typeof ((is = Wt == null ? void 0 : Wt.notes) == null ? void 0 : is.liner) == "string" && Wt.notes.liner ? Wt.notes.liner : "", ro = Array.isArray(Wt == null ? void 0 : Wt.songNotes) ? Wt.songNotes.filter((tr) => Number.isSafeInteger(tr == null ? void 0 : tr.id) && typeof (tr == null ? void 0 : tr.note) == "string") : [];
      return { ..._n ? { liner: _n } : {}, ...ro.length ? { songNotes: Object.fromEntries(ro.map((tr) => [tr.id, tr.note])) } : {} };
    };
    te.clear();
    const we = c.slot === 0 && !((pt = c.gift) != null && pt.player);
    for (const ct of It)
      m.add(ct.id), te.set(ct.id, ct), h.push({ key: "f:" + ct.id, id: ct.id, title: ct.title, by: ct.subtitle, format: "cd", songs: p(ct), removable: !1, archived: le.isArchived(ct.id), playing: we && (v == null ? void 0 : v.id) === ct.id });
    const Be = new Set(X.all().map((ct) => {
      var Wt;
      return (Wt = ct.player) == null ? void 0 : Wt.id;
    }).filter(Boolean)), Oe = new Map(le.all().map((ct) => [ct.id, ct]));
    for (const ct of le.all()) {
      if (m.has(ct.id) || Be.has(ct.id)) continue;
      m.add(ct.id), te.set(ct.id, ct);
      const Wt = (Lt = (en = ct.edition) == null ? void 0 : en.content) == null ? void 0 : Lt.size;
      h.push({
        key: "r:" + ct.id,
        id: ct.id,
        title: ct.title,
        by: ct.subtitle || St(ct.artist),
        format: ((Tt = (At = ct.edition) == null ? void 0 : At.content) == null ? void 0 : Tt.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(ct),
        ...K(ct),
        ...ct.copy ? { copy: Wt ? `No. ${ct.copy} of ${Wt.toLocaleString()}` : `No. ${ct.copy}` } : {},
        removable: !0,
        archived: le.isArchived(ct.id),
        playing: we && (v == null ? void 0 : v.id) === ct.id
      });
    }
    for (const ct of X.all()) {
      const Wt = ct.player;
      if (!Wt) continue;
      te.set("s:" + ct.slot, Wt);
      const _n = Oe.get(Wt.id), ro = (Kt = (rt = _n == null ? void 0 : _n.edition) == null ? void 0 : rt.content) == null ? void 0 : Kt.size;
      h.push({
        key: "s:" + ct.slot,
        id: Wt.id,
        title: Wt.title,
        by: Wt.subtitle,
        format: ((Mn = (wt = _n == null ? void 0 : _n.edition) == null ? void 0 : wt.content) == null ? void 0 : Mn.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(Wt),
        ...K(_n),
        ..._n != null && _n.copy ? { copy: ro ? `No. ${_n.copy} of ${ro.toLocaleString()}` : `No. ${_n.copy}` } : {},
        removable: !1,
        archived: le.isArchived(Wt.id),
        playing: c.slot === ct.slot
      });
    }
    return h;
  }, Ve = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), Fe = (c) => {
    var h, m;
    c && ((m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c));
  }, Te = V2({
    albums: $e,
    songArt: (c) => Ao(String(c)) || Jl(String(c)) || "",
    now: () => {
      var m, p, K;
      const c = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m), h = Number((K = c == null ? void 0 : c.nowPlaying) == null ? void 0 : K.tokenId);
      return { id: Number.isSafeInteger(h) ? h : null, playing: !!(c != null && c.playing) };
    },
    art: (c) => {
      var p;
      const h = te.get(c.key.startsWith("s:") ? c.key : c.id), m = h ? (p = Ur(h)[0]) == null ? void 0 : p.id : void 0;
      return (h == null ? void 0 : h.cover) != null && Oa(h.cover) || ((h == null ? void 0 : h.cover) != null ? Ao(String(h.cover)) : "") || (m ? Ao(String(m)) : "");
    },
    play: (c, h) => {
      const m = l.snapshot();
      if (c.key.startsWith("s:")) {
        const we = Number(c.key.slice(2));
        if (m.slot === we) {
          Fe(h), Ve();
          return;
        }
        Promise.resolve(l.openAlbum(we)).then(() => {
          const Be = l.snapshot();
          if (Be.slot !== we || Be.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => Fe(h), 300), Ve();
        });
        return;
      }
      const p = te.get(c.id);
      if (!p) return;
      const K = () => {
        if (c.playing && !h) {
          Ve();
          return;
        }
        Z(p, !h), Fe(h), Ve();
      };
      m.slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && K();
      }) : K();
    },
    stop: (c) => {
      c.key.startsWith("s:") ? l.openAlbum(0) : Z(null);
    },
    archive: (c, h) => void le.putAway(c.id, h),
    remove: (c) => void le.removeAlbum(c.id),
    note: () => le.note(),
    busy: () => le.busy()
  }), lt = document.getElementById("shopBox"), st = () => document.documentElement.getAttribute("data-tab");
  let kt = !1;
  const Xt = lt ? aM({
    json: f,
    who: (c) => St(c),
    coverArt: (c) => {
      var m;
      const h = (m = Ur(c)[0]) == null ? void 0 : m.id;
      return c.cover != null && Oa(c.cover) || (c.cover != null ? Ao(String(c.cover)) : "") || (h ? Ao(String(h)) : "");
    },
    songArt: (c) => Ao(String(c)) || Jl(String(c)) || "",
    now: () => {
      var m, p, K;
      const c = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m), h = Number((K = c == null ? void 0 : c.nowPlaying) == null ? void 0 : K.tokenId);
      return { id: Number.isSafeInteger(h) ? h : null, playing: !!(c != null && c.playing) };
    },
    playing: (c) => {
      var m;
      const h = l.snapshot();
      return h.slot === 0 && !((m = h.gift) != null && m.player) && (v == null ? void 0 : v.id) === c.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (c, h) => {
      const m = () => {
        if (!h && (v == null ? void 0 : v.id) === c.id) {
          Ve();
          return;
        }
        Z(c, !h), Fe(h);
      };
      l.snapshot().slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && m();
      }) : m();
    },
    stop: () => Z(null),
    buyBox: (c) => le.buyBox(c),
    buyState: () => le.buyState(),
    owned: (c) => le.owned(c),
    changed: () => vt(l.snapshot()),
    walkUrl: "https://xtrata.xyz/music/shop",
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    }
  }) : null, Ft = () => {
    if (!Xt || !lt) return;
    const c = Xt.render(st() === "shop");
    lt.firstChild !== c && lt.replaceChildren(c), Xt.wants() && st() !== "shop" && !kt && (kt = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => vt(l.snapshot())), Xt && ((H0 = document.querySelector("#tabs [data-t=shop]")) == null || H0.removeAttribute("hidden"));
  let Ct = Zh(), mn = null;
  const qn = (c) => {
    const h = w.preview && !ns && c.step === "intro" ? F.incomingAlbum() : null;
    return h ? (Ct = Df(Ct, { kind: "offer", album: h.player.id, already: Y2(z).includes(h.player.id) }), cu(Ct) ? h.player : null) : (Ct = Df(Ct, { kind: "withdraw" }), null);
  }, hn = (c) => {
    const h = Ct.phase;
    Ct = Df(Ct, c), Ct.phase !== h && (Ct.album && (Ct.phase === "playing" || Ct.phase === "done") && NM(z, Ct.album), vt(l.snapshot()));
  };
  setInterval(() => {
    Ct.phase === "playing" && hn({ kind: "tick", at: Date.now() });
  }, 5e3);
  let No = "", Fr, ya = !1, Br = !1, ma;
  const Bo = (c, h) => {
    var ct, Wt, _n, ro, Wn, is, tr, ut, nn, an;
    const m = window.XtrataRadio;
    if (!(m != null && m.setGiftPlayer) || !(m != null && m.setGiftStop)) return;
    const p = h.depositPending && c.step === "fund" && ((ct = c.giftStop) == null ? void 0 : ct.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : c.giftStop, K = mn, we = ot(c), Be = p ? $(c) ? IM(p.reason, p.text) : p.text : null, Oe = K || we ? null : Be ?? (t && (!((Wt = c.gate) != null && Wt.here) || c.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), pt = c.slot === 0 && !((_n = c.gift) != null && _n.player) && !c.entries.some((Jn) => Jn.kind === "play"), en = !!Ue && !D && $(c) && (c.step === "intro" || c.step === "unsupported" || c.step === "locked" || c.step === "fund" && pt), Lt = (p == null ? void 0 : p.reason) === "arriving" || (p == null ? void 0 : p.reason) === "tab" || en, At = !!Oe && !Lt, Tt = At ? null : Oe;
    At !== ma && ((ro = m.setSample) == null || ro.call(m, At), ma = At), Tt && Tt !== Fr && (m.setGiftStop(Tt), Fr = Tt);
    const rt = c.step === "off" || c.step === "elsewhere" ? null : ((Wn = c.gift) == null ? void 0 : Wn.player) ?? K ?? ce(c) ?? null, Kt = rt ? rt.id + ":" + rt.cover + ":" + rt.tracks.map((Jn) => Jn.id).join(",") : "";
    Kt !== No && (m.setGiftPlayer(rt ? { id: rt.id, title: rt.title, subtitle: rt.subtitle, tracks: Ur(rt).map((Jn) => Jn.id), hidden: ((is = VL(rt)) == null ? void 0 : is.id) ?? null, cover: rt.cover } : null), No = Kt), Tt !== Fr && (m.setGiftStop(Tt), Fr = Tt);
    const wt = !we && (p == null ? void 0 : p.reason) === "arriving";
    wt !== Br && ((tr = m.setGiftWait) == null || tr.call(m, wt), Br = wt);
    const Mn = !!rt && (!!K || !!((ut = c.albumLock) != null && ut.locked));
    Mn !== ya && ((nn = m.setGiftLock) == null || nn.call(m, Mn), ya = Mn), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(c.step) && ((an = m.forgetWallets) == null || an.call(m));
  };
  let jt = !1;
  const xn = /* @__PURE__ */ new Map(), wa = (c) => {
    if (!(c.step === "fund" && !c.depositPending && !!c.gift && !!c.listening && c.balance === 0n && !c.entries.some((p) => p.kind === "play") && (c.brandNew || c.createdHere))) return null;
    let m = xn.get(c.listening);
    return m === void 0 && (m = Date.now(), xn.set(c.listening, m)), Date.now() - m < Gu ? m : null;
  }, ba = (c) => c.step === "fund" && !c.depositPending && !!c.gift && c.balance === 0n && !c.entries.some((h) => h.kind === "play") && !!c.listening && xn.has(c.listening), Mo = (c) => c ? c.slice(0, 6) + "…" + c.slice(-4) : "", to = (c) => {
    const h = l.snapshot().playCost || 350n;
    return c > Tn ? Number((c - Tn) / h) : 0;
  }, kn = (c) => (Number(c) / 1e6).toFixed(c < 1000n ? 6 : 4), Yn = (c) => {
    const h = Math.round((Date.now() - c) / 6e4);
    return h < 1 ? "now" : h < 60 ? `${h}m` : h < 1440 ? `${Math.round(h / 60)}h` : `${Math.round(h / 1440)}d`;
  }, Mr = (c) => `https://explorer.hiro.so/txid/${c}?chain=mainnet`, j = (c, h = "", m = "") => {
    const p = document.createElement(c);
    return h && (p.textContent = h), m && (p.className = m), p;
  }, bt = (c, h, m = "") => {
    const p = j("button", c, m);
    return p.type = "button", p.onclick = h, p;
  }, Vn = (c, h) => {
    const m = j("a", c);
    return m.href = h, m.target = "_blank", m.rel = "noopener", m;
  }, vi = 6, Sa = 20;
  let xs = !1, _r = !1;
  const _o = (c) => {
    const h = Math.round((Date.now() - c) / 6e4);
    return h < 1 ? "just now" : h < 60 ? `${h} min ago` : h < 1440 ? `${Math.round(h / 60)} h ago` : `${Math.round(h / 1440)} ${Math.round(h / 1440) === 1 ? "day" : "days"} ago`;
  };
  tl(() => {
    _r && vt(l.snapshot());
  });
  let ts = null, Ai = location.hash === "#give";
  Ai && history.replaceState(null, "", location.pathname + location.search);
  let ks = !1;
  const wc = DN((c) => pN({ address: c, network: "mainnet" }), () => vt(l.snapshot())), Po = (c) => wc.get(c), ns = bM(navigator.userAgent), Ei = (c, h) => {
    const m = navigator.userAgent, p = xM(m), K = `${location.origin}${location.pathname}${h ? `#gift=${h}` : ""}`, we = [j("p", `You are in ${c}'s built-in browser, where passkeys often do not work. Open this page in ${p} to make your ${w.on ? "player" : "listening wallet"}${h ? w.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Be = j("div", "", "ppp-open-row"), Oe = SM(K, m);
    if (Oe) {
      const pt = j("a", `Open in ${p}`, "primary ppp-open-in");
      pt.href = Oe, pt.dataset.homeAction = "radio:open-in-browser", Be.append(pt);
    }
    return Be.append(Kr("copy-page-link", "Copy link", () => K, Oe ? "" : "primary", () => vt(l.snapshot()))), we.push(Be, j("p", `If that does not open ${p}, use ${c}'s menu (••• or ⋮) and choose "Open in ${p === "your browser" ? "browser" : p}", or paste the copied link there.`, "ppp-mute")), we;
  }, St = (c) => Po(c) ?? Mo(c), no = (c) => c.slice(0, 2).map(St).join(" and ") + (c.length > 2 ? ` and ${c.length - 2} more` : ""), vs = /* @__PURE__ */ new Map();
  let ho = !1;
  const jr = (c) => !c || /^(?:Inscription )?#\d+$/.test(c.trim()), po = () => {
    ho || (ho = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((c) => c.ok ? c.json() : null).then((c) => {
      for (const h of Array.isArray(c == null ? void 0 : c.tracks) ? c.tracks : []) {
        const m = Number(h == null ? void 0 : h.id);
        Number.isSafeInteger(m) && vs.set(m, { title: typeof h.title == "string" ? h.title : void 0, artist: typeof h.artist == "string" ? h.artist : void 0 });
      }
      vt(l.snapshot());
    }).catch(() => {
      ho = !1;
    }));
  }, hr = (c, h) => {
    const m = vs.get(c), p = Xm(c, [m == null ? void 0 : m.title, h == null ? void 0 : h.title].find((we) => !jr(we)) || ""), K = zm(c, (m == null ? void 0 : m.artist) || (h == null ? void 0 : h.artist) || "");
    return { title: p, artist: K };
  }, rs = (c) => {
    const { title: h, artist: m } = hr(c.song, c);
    return h ? `“${h}”${m ? ` — ${m}` : ""}` : `Song #${c.song}${m ? ` — ${m}` : ""}`;
  }, As = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, bc = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Sc(c) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(c.step) ? ["", ""] : c.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : c.step === "over" ? ["TOO MUCH", "bad"] : c.step === "locked" ? ["LOCKED", "mute"] : c.step === "intro" || c.step === "link" ? ["", ""] : c.step === "fund" ? c.depositPending ? ["ON ITS WAY", "warn"] : c.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : c.payingOn && c.session && c.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function ar(c, h, m = "", p) {
    const K = j("dt", c), we = j("dd", h, m);
    return p && we.append(" ", p), [K, we];
  }
  const vr = document.getElementById("ppp-top"), wn = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, pr = () => {
    var h;
    const c = window.XtrataRadioConnectStacks;
    c ? c() : (h = document.getElementById("radio-wallet-connect")) == null || h.click();
  }, $i = () => {
    var h, m;
    const c = l.snapshot();
    if (c.step === "connect" || c.step === "wrong-wallet") {
      pr();
      return;
    }
    if (c.step === "elsewhere" && ((h = c.gate) != null && h.radioUrl)) {
      location.href = c.gate.radioUrl;
      return;
    }
    if (c.step === "locked" && !c.armed && !c.busy && l.unlock(), c.step === "ready" && ((m = c.giftStop) == null ? void 0 : m.reason) === "off" && !c.busy && l.switchOn(), c.step === "fund" && c.solo && !c.depositPending && !c.busy) {
      I();
      return;
    }
    wn();
  };
  vr && (vr.onclick = $i);
  const go = (c, h, m, p = "") => c.standIn && !c.mainConnected ? bt(`Connect ${St(c.standIn)} to add STX`, pr, p) : bt(h, m, p), Ii = (c) => {
    l.useLinked(c).then(() => wn());
  };
  let yo = null;
  const os = () => {
    const c = xw(l.snapshot(), St);
    return c.length ? yo || (yo = new Promise((h) => {
      var Lt;
      const m = j("dialog", "", "ppp-connect");
      m.setAttribute("aria-labelledby", "ppp-connect-title");
      let p = null;
      const K = (At) => {
        p = At, m.close();
      };
      m.addEventListener("close", () => {
        m.remove(), yo = null, h(p);
      }), m.addEventListener("click", (At) => {
        At.target === m && K(null);
      });
      const we = (At, Tt, rt, Kt, wt = !1) => {
        const Mn = j("button", "", "ppp-connect__opt " + rt);
        return Mn.type = "button", Mn.disabled = wt, Mn.onclick = Kt, Mn.append(j("b", At), j("span", Tt)), Mn;
      }, Be = j("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Be.id = "ppp-connect-title";
      const Oe = c.map((At) => we(At.label, At.detail, "is-music", () => {
        if (K("music"), At.action === "linked" && At.main) {
          Ii(At.main);
          return;
        }
        const Tt = xw(l.snapshot(), St).find((rt) => rt.action !== "linked");
        (Tt == null ? void 0 : Tt.action) === "create" ? l.create() : (Tt == null ? void 0 : Tt.action) === "unlock" && l.unlock(), wn();
      }, !!At.disabled)), pt = we("Xverse or Leather", "If you already use one.", "is-stacks", () => K("stacks")), en = bt("Cancel", () => K(null), "quiet ppp-connect__cancel");
      m.append(Be, ...Oe, pt, en), document.body.appendChild(m), m.showModal(), (Lt = Oe.find((At) => !At.disabled)) == null || Lt.focus();
    }), yo) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = os;
  const Bn = document.getElementById("playerId");
  let Ci = 0, mo = "";
  Bn && (Bn.onclick = async () => {
    const c = Bn.dataset.address;
    if (!c) return;
    const h = await Kh(c);
    Ci = Date.now(), Bn.classList.toggle("is-copied", h), Bn.querySelector(".who-t").textContent = h ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - Ci >= 1400 && (Bn.classList.remove("is-copied"), mo = "", xa(l.snapshot()));
    }, 1500);
  });
  function xa(c) {
    if (!Bn) return;
    const h = mw(c);
    if (Bn.hidden = !h, !h) {
      delete Bn.dataset.address, mo = "";
      return;
    }
    if (Date.now() - Ci < 1400) return;
    const m = Po(h), p = m ? lM(m) : cM(h);
    if (p + h === mo) return;
    mo = p + h, Bn.dataset.address = h, Bn.classList.toggle("is-name", !!m), Bn.querySelector(".who-t").textContent = p;
    const K = `Your player${m ? ` · ${m}` : ""} · ${h}. Tap to copy the address.`;
    Bn.title = K, Bn.setAttribute("aria-label", K);
  }
  function Es(c) {
    if (xa(c), !vr) return;
    const h = (K, we, Be) => {
      vr.hidden = !1, vr.className = "ppp-top" + (we ? " is-" + we : ""), vr.replaceChildren(j("span", "", "dot"), document.createTextNode(K)), vr.title = Be;
    }, m = (K) => {
      h("", "on", "Every play counts for the song’s owner");
      const we = j("span");
      we.append(`${K.toLocaleString()} plays`, j("span", " left", "ppp-top-left")), vr.append(we);
    }, p = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0;
    switch (c.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        vr.hidden = !0;
        return;
      case "elsewhere":
        return h("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        vr.hidden = !0;
        return;
      case "intro":
        return h("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return h(`Connect ${St(c.linked)}`, "warn", `This device's listening wallet belongs to ${St(c.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return h("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return h("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return c.depositPending ? h("Plays on their way", "quiet", "Plays start by themselves when they land") : h(c.entries.some((K) => K.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return c.phrase ? h("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : h("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return h("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return c.payingOn && p > 0 && !c.giftStop ? m(p) : h("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const er = document.getElementById("pppNudge"), ss = document.getElementById("onair");
  (O0 = er == null ? void 0 : er.querySelector("button")) == null || O0.addEventListener("click", () => $i());
  const x = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, N = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, y = document.getElementById("claimCard");
  let L = !1, q = 0, Y = 0;
  function _e(c) {
    if (!y) return;
    const h = (c.step === "intro" || c.step === "connect" || c.step === "elsewhere") && !c.gift;
    h && !L && (L = !0, f("/radio/giveaway/players").then((p) => {
      (p == null ? void 0 : p.state) !== "open" || typeof p.free != "number" || typeof p.total != "number" || p.free <= 0 || (q = p.free, Y = p.total, _e(l.snapshot()));
    }).catch(() => {
    })), y.hidden = !(h && q > 0);
    const m = y.querySelector(".claim-n");
    m && q > 0 && (m.textContent = `${q.toLocaleString()} of ${Y.toLocaleString()} left`);
  }
  const xe = document.getElementById("youStatus");
  function Je(c) {
    if (!xe || c.step === "loading") return;
    const h = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0, m = c.step === "ready" && c.payingOn && h > 0 && !c.giftStop, p = c.step === "intro" || c.step === "connect" || c.step === "elsewhere";
    xe.dataset.on = m ? "1" : "0";
    const K = xe.querySelector("b"), we = xe.querySelector(".you-status__t > span");
    !K || !we || (K.textContent = m ? "Connected to Xtrata Music" : p ? "No player connected" : "Your player is not connected", we.textContent = m ? "Every play goes to the artist, and your likes are saved." : p ? "Connect a player to play songs and pay the artists you listen to." : c.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function tt(c) {
    if (c.step === "loading") return;
    const h = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0, m = c.step === "ready" && c.payingOn && h > 0 && !c.giftStop, p = c.step === "fund" && c.depositPending, K = c.step === "elsewhere" && !t, we = m || p || K ? "" : x[c.step] ?? "", Be = m ? "on" : K ? "free" : we ? "off" : "";
    Be ? document.documentElement.dataset.ppp = Be : delete document.documentElement.dataset.ppp, ss && (ss.hidden = !Be || Be === "free", ss.querySelector(".onair-sub").textContent = m ? `${h.toLocaleString()} plays left` : "Plays off"), er && (er.hidden = Be !== "off" && Be !== "free", er.classList.toggle("is-free", Be === "free"), Be === "free" ? (er.querySelector(".nudge-t").textContent = "You’re on the free player", er.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", er.querySelector("button").textContent = "Get a player") : Be === "off" && (er.querySelector(".nudge-t").textContent = we, er.querySelector(".nudge-s").textContent = $(c) && c.step === "intro" ? LM : "Until then you hear the first 30 seconds of each song.", er.querySelector("button").textContent = N[c.step] ?? "Start"));
  }
  let yt = "";
  function mt(c) {
    var we;
    let h = e.querySelector(".ppp-move");
    if (!h) {
      const Be = e.querySelector(".ppp-wallets");
      if (!Be) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-move", h.append(j("summary", "⇄ Move to another player"), j("div", "", "ppp-move-body")), (e.querySelector(".ppp-compile") ?? e.querySelector(".ppp-umbrella:not(.ppp-compile)") ?? Be).after(h);
    }
    h.ontoggle ?? (h.ontoggle = () => vt(l.snapshot()));
    const m = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !m, !m) return;
    const p = h.querySelector(".ppp-move-body"), K = He.body(h.open);
    p.contains(document.activeElement) && ((we = document.activeElement) == null ? void 0 : we.tagName) === "INPUT" || p.replaceChildren(...K ?? []);
  }
  function $n(c) {
    let h = e.querySelector(".ppp-umbrella:not(.ppp-compile)");
    if (!h) {
      const Oe = e.querySelector(".ppp-wallets");
      if (!Oe) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-umbrella", h.append(j("summary", "👥 Your wallets"), j("div", "", "ppp-umbrella-body")), Oe.after(h);
    }
    ze.walking() && (h.open = !0), h.ontoggle ?? (h.ontoggle = () => vt(l.snapshot()));
    const m = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !m, !m) return;
    const p = h.querySelector(".ppp-umbrella-body"), K = ze.body(h.open), we = ze.summary();
    h.querySelector("summary").textContent = "👥 Your wallets" + (we ? " · " + we : "");
    const Be = document.activeElement;
    Be && p.contains(Be) && Be.tagName === "INPUT" && Be.type === "text" || p.replaceChildren(...K ?? []);
  }
  function Kn(c) {
    let h = e.querySelector(".ppp-compile");
    if (!h) {
      const Be = e.querySelector(".ppp-umbrella:not(.ppp-compile)");
      if (!Be) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-umbrella ppp-compile", h.append(j("summary", "♫ Make an album from your wallets"), j("div", "", "ppp-umbrella-body")), Be.after(h);
    }
    h.ontoggle ?? (h.ontoggle = () => vt(l.snapshot())), C.walking() && (h.open = !0);
    const m = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !m, !m) return;
    const p = h.querySelector(".ppp-umbrella-body"), K = C.body(h.open), we = document.activeElement;
    we && p.contains(we) && we.tagName === "INPUT" && we.type === "text" || p.replaceChildren(...K ?? []);
  }
  function wo(c) {
    const h = j("div", "", "ppp-pick");
    c.funderMultiple && c.returnToKind === "funder" && h.append(j("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), c.returnToKind === "funder" && h.append(j("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const m = j("input");
    m.type = "text", m.placeholder = "SP… address to send returns to", m.autocomplete = "off", m.spellcheck = !1, m.setAttribute("aria-label", "Address to return funds to"), m.value = yt, m.oninput = () => {
      yt = m.value;
    };
    const p = bt(c.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      l.setReturnAddress(m.value), yt = "";
    }, "tiny");
    return h.append(m, " ", p), c.returnToKind === "chosen" && h.append(" ", bt("Back to the funder", () => l.clearReturnAddress(), "tiny")), h;
  }
  const Li = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function cr() {
    const c = j("p", Li + " ", "ppp-mute");
    return c.append(Vn("Xverse", "https://www.xverse.app/download"), " · ", Vn("Leather", "https://leather.io/install-extension")), c;
  }
  let Ho = "";
  const ka = (c) => {
    const h = document.documentElement, m = c.solo && !c.main ? c.listening ? Mo(c.listening) : "new" : "", p = Cm() ? "1" : "", K = c.standIn && !c.mainConnected ? St(c.standIn) : "";
    `${m}|${p}|${K}` !== Ho && (Ho = `${m}|${p}|${K}`, m ? h.dataset.pppSolo = m : delete h.dataset.pppSolo, K ? h.dataset.pppAs = K : delete h.dataset.pppAs, p ? h.dataset.pppWalletInstalled = p : delete h.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const c of [1500, 4e3, 9e3]) setTimeout(() => vt(l.snapshot()), c);
  function bo(c, h = "") {
    const m = j("div", "", "ppp-topup"), p = $s(c);
    m.append(j("span", "Add plays from My player: ", "ppp-mute"));
    for (const K of wu) {
      const we = bt(`+${K.toLocaleString()}`, () => void l.topUpAlbum(K), h);
      we.disabled = p === void 0 || p < K || c.depositPending || !!c.busy, m.append(we);
    }
    return p !== void 0 && p < wu[0] && m.append(j("p", "My player needs plays first (switch to My player above).", "ppp-mute")), m;
  }
  const $s = (c) => {
    var p;
    const h = (p = c.likeFunds) == null ? void 0 : p.balance;
    if (h === void 0 || !c.playCost) return;
    const m = h - Tn - 6000n;
    return m > 0n ? Number(m / c.playCost) : 0;
  };
  function W2(c) {
    const h = c.likeFunds;
    if (!h || !h.album || !h.low && !h.pending) return [];
    if (h.low || (jt = !1), h.low && !jt) return [];
    const m = j("div", "", "ppp-pick ppp-lowbox");
    if (!h.low) {
      if (!h.txid) return [];
      const K = j("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return h.txid && K.append(Vn("View", Mr(h.txid))), m.append(K), [m];
    }
    m.append(j("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), m.append(j("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), m.append(j("p", h.address, "ppp-addr-full"));
    const p = j("div", "", "ppp-open-row");
    if (p.append(Kr("copy-likes-address", "Copy address", () => h.address, "primary", () => vt(l.snapshot()))), h.main && !c.solo) {
      const K = hs - (h.balance ?? 0n);
      K > 0n && p.append(go(c, `Pay ${ao(K)} STX from my wallet`, () => void l.topUpLikes(), "primary"));
    }
    return m.append(p), m.append(j("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [m];
  }
  const Cd = (c) => {
    const h = j("div", "", "ppp-wait");
    h.dataset.since = String(c.since), h.dataset.grace = String(c.graceMs), h.setAttribute("role", "progressbar"), h.setAttribute("aria-label", "Your plays are arriving");
    const m = j("p", "", "ppp-wait-t"), p = j("div", "", "ppp-wait-track");
    return p.append(j("div", "", "ppp-wait-fill")), h.append(m, p), $0(h), h;
  };
  function $0(c) {
    const h = Number(c.dataset.since), m = Number(c.dataset.grace) || 6e4, p = Math.max(0, Date.now() - h), K = c.querySelector(".ppp-wait-fill"), we = c.querySelector(".ppp-wait-t");
    if (p < m) {
      const Be = Math.ceil((m - p) / 1e3);
      K.style.width = Math.max(4, Math.min(95, p / m * 100)).toFixed(0) + "%", we.textContent = `Loading your plays · ${Be}s`, c.classList.remove("is-long"), c.setAttribute("aria-valuenow", String(Math.round(p / m * 100)));
    } else
      K.style.width = "", we.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", c.classList.add("is-long"), c.removeAttribute("aria-valuenow");
  }
  let I0 = 0;
  setInterval(() => {
    const c = document.querySelectorAll(".ppp-wait");
    if (!c.length) {
      I0 = 0;
      return;
    }
    c.forEach($0), ++I0 % 10 === 0 && vt(l.snapshot());
  }, 1e3);
  let Ld = null;
  function J2(c) {
    if (c.step === "loading" && Ld !== null) return;
    const m = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(c.step) || !!c.busy || c.armed || !!F.pendingCode() && !["ready", "fund", "over"].includes(c.step);
    m !== Ld && (Ld = m, m ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function vt(c) {
    var X0, G0, q0, Y0, K0, W0, J0, Z0, Q0, eg, tg, ng, rg, og, sg, ig, ag;
    if (le.sync(), We && ["ready", "fund", "over"].includes(c.step) && !c.busy) {
      const ve = We;
      We = null, c.root === ve.root && c.slot !== ve.slot && l.openAlbum(ve.slot);
    }
    const h = F.inProgress(c), m = wa(c), p = h && c.step === "fund" ? { ...c, depositPending: !0 } : m !== null ? { ...c, depositPending: !0, arrival: { since: m, graceMs: Gu } } : c, K = p.error === qu;
    if (Pe(), G(c), ye(c), mn = qn(c), Bo(c, p), J2(p), ka(p), !h && F.inProgress(c)) return;
    if (Es(p), re == null || re.render(mw(p)), Ft(), tt(p), _e(p), Je(p), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(p.step), n.textContent = p.step === "loading" || !p.gate ? w.on ? TM : "Checking your listening wallet…" : w.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = p.step === "off", e.hidden) {
      Le(p, !1);
      return;
    }
    const [we, Be] = Sc(p), Oe = s(".ppp-state");
    Oe.textContent = we, Oe.className = "ppp-state" + (Be ? " ppp-state--" + Be : ""), Oe.hidden = !we;
    const pt = !!p.busy || p.armed, en = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(p.step) && (pt || !["intro", "loading"].includes(p.step));
    o.hidden = !en, o.classList.toggle("ppp-frame--rest", !pt && !ks);
    const Lt = p.busy && i.test(p.busy) ? p.busy : "";
    o.classList.toggle("ppp-frame--ask", !!Lt), Lt && Lt !== a && requestAnimationFrame(() => u(!1)), a = Lt;
    const At = s(".ppp-frame-label");
    At.hidden = !0;
    const Tt = ET(p) ?? ts;
    ts = Tt;
    const rt = "xtrata.radio.ppp.heard.v1", Kt = (() => {
      try {
        return localStorage.getItem(rt) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Kt && p.entries.some((ve) => ve.kind === "play"))
      try {
        localStorage.setItem(rt, "1");
      } catch {
      }
    const wt = Kt || p.slot > 0 && ((((X0 = p.likeFunds) == null ? void 0 : X0.balance) ?? 0n) > 0n || X.count() > 1), Mn = $(p), ct = !Mn && IT({ ...p, heard: wt }, Tt);
    s(".ppp-badge").hidden = !ct;
    const Wt = s(".ppp-steps"), _n = s(".ppp-stage");
    Wt.hidden = _n.hidden = !ct, Tt && ct && (Wt.replaceChildren(...Gh(p.solo).map((ve, Re) => {
      const Et = j("li", "", Re < Tt.at ? "done" : Re === Tt.at ? Tt.blocked ? "now blocked" : "now" : "");
      return Et.append(j("span", Re < Tt.at ? "✓" : String(Re + 1), "n"), ve), Re === Tt.at && Et.setAttribute("aria-current", "step"), Et;
    })), _n.textContent = Tt.caption, _n.className = "ppp-stage " + (Tt.at >= Gh(p.solo).length ? "ppp-ok" : Tt.blocked ? "ppp-bad" : "ppp-cyan"));
    const ro = s(".ppp-facts"), Wn = [];
    p.main && ((G0 = p.gate) != null && G0.here) && !p.solo && Wn.push(...ar("Your wallet", St(p.main), "ppp-addr-short"));
    const is = () => {
      if (!p.listening) return;
      const ve = Kr("copy-listening", "Copy", () => p.listening || "", "tiny", () => vt(l.snapshot()));
      Wn.push(...ar(p.slot > 0 ? "Album wallet" : p.linked ? "My player (technical)" : "My player wallet", Mo(p.listening), "ppp-addr-short", ve));
    };
    if (p.linked || is(), p.listening && p.step !== "intro") {
      const ve = (() => {
        try {
          return ze.chosenMain();
        } catch {
          return;
        }
      })();
      if (p.linked && ve && ve !== p.linked)
        Wn.push(...ar("Credited to", `${St(ve)} · plays, likes and awards (your main name)`, "ppp-ok")), Wn.push(...ar("Returns go to", `${St(p.linked)} · your linked wallet`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), is();
      else if (p.linked)
        Wn.push(...ar("Credited to", `${St(p.linked)} · plays, likes and returns`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), is();
      else if (p.solo) {
        p.creditedTo && Wn.push(...ar("Credited to", `${St(p.creditedTo)} · plays and likes`, "ppp-ok"));
        const Re = p.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : p.returnTo ? `${St(p.returnTo)} · ${p.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : p.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        Wn.push(...ar("Returns go to", p.gift ? Re : p.returnTo && !Po(p.returnTo) ? Re.replace(Mo(p.returnTo), p.returnTo) : Re, p.returnTo && !p.gift ? "ppp-addr-full" : "ppp-mute"));
      } else Wn.push(...ar("Linked to", "not linked yet", "ppp-warn"));
    }
    if (p.linkedListening.length && ((q0 = p.gate) != null && q0.here)) {
      const ve = p.linkedListening.map((Re) => Mo(Re) + (Re === p.listening ? " (this one)" : "")).join(", ");
      Wn.push(...ar(p.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", ve, "ppp-addr-short"));
    }
    if (p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step)) {
      const ve = p.step === "fund" && p.depositPending ? "ppp-mute" : p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      Wn.push(...ar("Balance", `${ao(p.balance)} STX · about ${p.playsLeft.toLocaleString()} plays`, ve));
    }
    const tr = p.entries.find((ve) => ve.kind === "play");
    tr && po(), tr && Wn.push(...ar("Last paid song", `${rs(tr)} → ${St(tr.recipient)}`, As[tr.status] || "")), ro.replaceChildren(...Wn), ro.hidden = !Wn.length;
    const ut = [], nn = [], an = [], Jn = [], U0 = Gn(BigInt(((Y0 = p.gate) == null ? void 0 : Y0.limits.playFee) ?? "300")), D0 = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${ao(zu)} STX to the song holder, plus a ${ao(U0 - zu)} STX network fee.`, F0 = !!p.busy;
    switch (p.step) {
      case "elsewhere": {
        if (ut.push(j("p", "Pay artists as you listen.")), (K0 = p.gate) != null && K0.radioUrl) {
          const Re = j("p");
          Re.append(Vn("Open the pay-per-play radio →", p.gate.radioUrl)), ut.push(Re);
        }
        nn.push(j("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (p.linked) {
          const Re = [p.linked, ...p.others];
          ut.push(j("p", Re.length > 1 ? `This device has listening wallets for ${no(Re)}.` : `This device has a listening wallet for ${St(p.linked)}.`)), nn.push(j("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Re.slice(0, 3).forEach((Et, pn) => an.push(bt(`Open ${St(Et)}`, () => Ii(Et), pn === 0 ? "primary" : "")));
        } else
          ut.push(j("p", "Connect your wallet to pay artists as you listen.")), nn.push(j("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        ut.push(j("p", `This device's listening wallet belongs to ${St(p.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), nn.push(j("p", `You are connected as ${St(p.main)}. Switch to the linked wallet to continue listening.`)), nn.push(j("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), an.push(bt("Switch wallet", pr, "primary"));
        break;
      case "not-invited":
        ut.push(j("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        ut.push(j("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        ut.push(j("p", "Every play counts for the song’s owner, on-chain.")), nn.push(j("p", D0)), nn.push(j("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), nn.push(j("p", p.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !p.solo && p.main && p.others.length ? (ut.push(j("p", `This device already has a listening wallet for ${no(p.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), nn.push(j("p", `Otherwise, set up a new listening wallet for ${St(p.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !p.solo && p.main && nn.push(j("p", `This is the listening wallet for ${St(p.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), p.solo && nn.push(j("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const ve = F.liveGift();
        an.push(bt(ve ? "Claim my gift · no wallet needed" : p.solo ? "Start listening · no wallet needed" : p.others.length && p.main ? `Set up for ${St(p.main)}` : "Start listening", () => void l.create(T.claiming() ? { another: !0 } : void 0), "primary")), !ve && !p.solo && p.main && p.others.length && an.push(bt("Switch wallet", pr)), !ve && p.solo && an.push(bt("I have a Stacks wallet", pr)), an.push(bt("I already have a listening wallet", () => void l.unlock(!0))), ve && an.push(bt("Not now", () => F.setAside(), "quiet"));
        break;
      case "locked":
        p.armed || (ut.push(j("p", "Locked.", "ppp-mute")), an.push(bt("Unlock", () => void l.unlock(), "primary"))), p.standIn ? Jn.push(bt("Use a different listening wallet", () => void os().then((Re) => {
          Re === "stacks" && pr();
        }), "quiet")) : Jn.push(bt("Use a different listening wallet", () => void l.unlock(!0), "quiet"));
        break;
      case "link":
        ut.push(j("p", `Link to ${St(p.main)} · free`)), nn.push(j("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), nn.push(j("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), an.push(bt(p.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void l.link(), "primary"));
        break;
      case "loading":
        ut.push(j("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (p.depositPending ? p.arrival && ut.push(Cd(p.arrival)) : ba(p) ? ut.push(j("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (W0 = p.gift) != null && W0.player ? ut.push(j("p", "Out of plays · add more to keep listening", "ppp-bad")) : p.entries.length ? ut.push(j("p", "No plays left · add plays to keep counting", "ppp-bad")) : ut.push(j("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / U0)).toLocaleString()} plays`)), p.entries.length && nn.push(j("p", "Playback is paused until your top-up confirms.")), p.payingOn && !p.entries.length && nn.push(j("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), h ? nn.push(j("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : p.depositPending ? nn.push(j("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : p.solo ? (nn.push(j("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), nn.push(j("p", p.listening || "", "ppp-addr-full")), p.listening && !p.depositPending && an.push(Kr("copy-address", "Copy my address", () => p.listening || "", "primary", () => vt(l.snapshot())))) : nn.push(j("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), p.depositPending && p.depositTxid) {
          const Re = j("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Re.append(Vn("View", Mr(p.depositTxid))), ut.push(Re);
        } else p.allowance > 0n && !p.solo && !p.depositPending && an.push(go(p, `Deposit ${ao(p.allowance)} STX from my wallet`, () => void l.deposit(), "primary"));
        break;
      }
      case "over":
        p.phrase ? (ut.push(j("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), ut.push(j("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), an.push(bt("Back up my player · 24 words", () => void l.backup(), "primary"))) : (ut.push(j("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), ut.push(j("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), p.solo && !p.returnTo && (ut.push(j("p", p.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), ut.push(wo(p))), (!p.solo || p.returnTo) && an.push(bt("Return excess", () => void l.returnFunds("excess"), p.phrase ? "" : "primary"), bt("Return all", () => void l.returnFunds("all")));
        break;
      case "ready":
        if (p.payingOn && p.session && p.session.playsLeft > 0 && ((J0 = p.giftStop) == null ? void 0 : J0.reason) !== "off") {
          const Re = Math.min(p.session.playsLeft, p.playsLeft);
          ut.push(j("p", `${Re.toLocaleString()} plays left`, "ppp-ok")), nn.push(j("p", D0 + " The heart likes or unlikes from this wallet for 0.0003 STX.")), an.push(bt("Switch off", () => void l.switchOff()));
        } else
          ut.push(j("p", "Switch on music support to listen.", "ppp-mute")), an.push(bt("Switch plays on", () => void l.switchOn(), "primary"));
        p.queued && ut.push(j("p", p.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${p.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), p.balanceState === "low" && ut.push(j("p", "Running low on plays", "ppp-warn")), p.aboveTarget && ut.push(j("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), p.depositPending ? ut.push(j("p", "Plays on their way…", "ppp-warn")) : p.allowance > 0n && p.balanceState !== "ok" && !p.solo && an.push(go(p, `Top up ${ao(p.allowance)} STX`, () => void l.deposit()));
        break;
    }
    if (p.solo && p.listening && !p.depositPending) {
      const ve = p.step === "fund", Re = p.step === "ready" && (p.balanceState === "low" || !!p.gift && p.giftPlays <= 20);
      ve ? an.unshift(bt("Add plays", () => I(), "primary")) : Re ? an.push(bt("Add plays", () => I(), "primary")) : p.step === "ready" && Jn.push(bt("Add plays", () => I(), "quiet"));
    }
    if (p.solo && p.walletCannotSolo && nn.push(j("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), p.solo && ["fund", "ready"].includes(p.step) && ((p.balance ?? 0n) > 0n && p.slot === 0 && nn.push(wo(p)), nn.push(cr()), p.slot === 0 && p.step === "ready" && p.entries.some((ve) => ve.kind === "play" && ve.status === "confirmed"))) {
      const ve = j("p", "New to Stacks? ", "ppp-mute");
      ve.append(Vn("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), ut.push(ve);
    }
    if (p.walletOutdated && nn.push(j("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), p.stuck && (ut.push(j("p", p.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${p.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), an.push(bt("Clear stuck payments", () => void l.clearStuck()))), ["ready", "fund"].includes(p.step) && (p.returnTo || p.gift) && (p.balance ?? 0n) > 0n && Jn.push(bt(p.linked ? "Return all to my wallet" : p.gift ? "Return what is left…" : `Return all to ${St(p.returnTo)}`, () => void l.returnFunds("all"), "quiet")), p.slot > 0 && ((Z0 = p.gift) != null && Z0.player) && ["ready", "fund"].includes(p.step) && p.giftPlays > 20 && Jn.push(bo(p, "quiet")), p.phrase && ["ready", "fund", "over"].includes(p.step) && Jn.push(bt(p.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void l.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(p.step) && Jn.push(bt("Lock", () => void l.lock(), "quiet")), en && !pt && Jn.push(bt(ks ? "Hide listening wallet box" : "Show listening wallet box", () => {
      ks = !ks, vt(l.snapshot());
    }, "quiet")), [...an, ...Jn].forEach((ve) => ve.disabled = F0), F0 && (an.length = 0), !Mn && p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step) && !(p.step === "fund" && p.depositPending && p.balance === 0n) && !((Q0 = p.gift) != null && Q0.player)) {
      const ve = p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad", Re = ut.at(0);
      p.step === "ready" && Re ? Re.append(j("span", ` · ${kn(p.balance)} STX`, ve)) : ut.push(j("p", `Balance ${kn(p.balance)} STX`, ve));
    }
    if (Mn) {
      for (const Et of [...an, ...Jn]) {
        const pn = EM[Et.textContent ?? ""];
        pn && (Et.textContent = pn);
      }
      for (let Et = ut.length - 1; Et >= 0; Et--) vw(ut[Et].textContent) && nn.unshift(...ut.splice(Et, 1));
      for (let Et = an.length - 1; Et >= 0; Et--) vw(an[Et].textContent) && Jn.unshift(...an.splice(Et, 1));
      const ve = p.entries.some((Et) => Et.kind === "play"), Re = CM(p.step, { played: ve, arriving: p.depositPending });
      Re.length && ut.length && Re.shift(), ut.push(...Re.map((Et) => j("p", Et, "ppp-mute")));
    }
    if ((eg = p.gift) != null && eg.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(p.step)) {
      const ve = j("p", "", "ppp-gift");
      ve.append(`💿 Album · ${p.gift.player.title}`), p.gift.player.subtitle && ve.append(" · ", p.gift.player.subtitle);
      const Re = ["ready", "fund", "over"].includes(p.step) && p.balance !== void 0 ? p.giftPlays === 0 && p.depositPending ? j("span", " · plays on their way", "ppp-warn") : j("span", p.giftPlays === 0 ? " · no plays left" : ` · ${p.giftPlays.toLocaleString()} ${p.giftPlays === 1 ? "play" : "plays"} left`, p.giftPlays === 0 ? "ppp-bad" : p.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Re && ve.append(Re);
      const Et = (tg = ut.at(0)) == null ? void 0 : tg.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (p.step === "ready" && Et && /STX/.test(Et.textContent ?? "") && Et.remove(), ut.unshift(ve), p.giftPlays <= 20 && ["ready", "fund"].includes(p.step) && !p.depositPending)
        if (p.slot > 0)
          ut.splice(1, 0, j("p", p.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), bo(p, "primary"));
        else {
          const pn = j("p", p.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          pn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), pn.append(Vn("Xverse", "https://www.xverse.app/download"), " and ", Vn("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), ut.splice(1, 0, pn);
        }
    }
    if (p.gift && !p.linked && ["fund", "ready", "over"].includes(p.step) && p.returnPlan.state === "ready") {
      const ve = p.returnPlan, Re = j("div", "", "ppp-pick");
      Re.append(j("p", ve.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const Et = j("ul", "", "ppp-gift-list");
      ve.steps.forEach((pn, vc) => {
        const Ns = pn.kind === "gift" ? "the unused gift" : pn.kind === "deposit" ? "what was added to it" : "the rest", Pr = j("li");
        Pr.append(j("span", `${vc + 1}. ${ao(BigInt(pn.send))} STX · ${Ns}`, "t"), j("span", pn.to ? ` → ${St(pn.to)}` : " → choose an address below", pn.to ? "ppp-mute" : "ppp-warn")), Et.append(Pr);
      }), Re.append(Et), ve.kept && Re.append(j("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), ve.steps.some((pn) => !pn.to) && Re.append(wo(p)), Re.append(bt(ve.steps.length > 1 ? `Confirm part 1 of ${ve.steps.length}` : "Confirm and return", () => void l.returnFunds("all"), "primary")), ut.push(Re);
    }
    const Cs = Z2(p), as = W ? Cs : null, va = fe(p, !!as), sx = va === "gift" || va === "arriving" || va === "new", Bd = as ? null : T.lines(c), Md = Bd && !T.claiming() ? Bd : [...Bd ?? [], ...F.banner(c, { bare: !!as || va === "gift" || va === "arriving" })], pl = ns && (F.pendingCode() || ["intro", "locked", "unsupported"].includes(p.step)) ? Ei(ns, F.pendingCode()) : [];
    as || (ut.unshift(...Md), ut.push(...W2(p)), ut.unshift(...pl)), p.solo && p.creditedTo && p.listening && !["intro", "off", "elsewhere", "loading"].includes(p.step) && ut.unshift(j("p", `This is ${St(p.creditedTo)}'s listening wallet. Plays and likes count for ${St(p.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...ut);
    const _d = document.querySelector(".ppp-switch");
    if (_d) {
      const ve = X.latest(), Re = p.slot > 0, Et = ["fund", "ready", "over"].includes(p.step) && (Re || !!ve);
      if (_d.hidden = !Et, Et) {
        const pn = (Pr, yl, ml, Dd) => {
          const Ia = bt("", Dd, "ppp-tab");
          return Ia.setAttribute("aria-pressed", String(ml)), Ia.append(j("span", Pr, "tt"), j("span", yl === void 0 ? "…" : `${to(yl).toLocaleString()} plays`, "ts")), Ia.disabled = !!p.busy, Ia;
        }, vc = Re ? ((rg = (ng = p.gift) == null ? void 0 : ng.player) == null ? void 0 : rg.title) ?? "Album" : ve.title, Ns = bt("View all albums" + (X.count() > 1 ? ` (${X.count()})` : ""), () => {
          if (hl()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Pr = document.querySelector(".ppp-shelf");
          Pr && (Pr.hidden = !1, Pr.open = !Pr.open, Ns.setAttribute("aria-expanded", String(Pr.open)), Pr.open && requestAnimationFrame(() => Pr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        Ns.setAttribute("aria-expanded", String(!!((og = document.querySelector(".ppp-shelf")) != null && og.open))), _d.replaceChildren(
          pn("🎧 My player", Re ? (sg = p.likeFunds) == null ? void 0 : sg.balance : p.balance, !Re, () => {
            Re && l.openAlbum(0);
          }),
          pn("💿 " + vc, Re ? p.balance : void 0, Re, () => {
            !Re && ve && l.openAlbum(ve.slot);
          }),
          Ns
        );
      }
    }
    const Ls = X.render(p), Aa = document.querySelector(".ppp-shelf"), Ea = hl() ? document.getElementById("shelfBox") : null;
    if (Ea)
      X.count() > 6 ? Ea.dataset.many = "1" : delete Ea.dataset.many, Ls ? Ea.firstChild !== Ls && Ea.replaceChildren(Ls) : Ea.replaceChildren(), Aa && (Aa.hidden = !0), M(!!Ls);
    else if (Aa) {
      Aa.hidden = !Ls;
      const ve = Aa.querySelector("summary");
      ve && (ve.textContent = X.count() > 0 ? `♪ My albums (${X.count()})` : "♪ My albums");
      const Re = Aa.querySelector(".ppp-shelf-body");
      Ls && Re && !Re.contains(Ls) && Re.replaceChildren(Ls);
    }
    const kc = F.renderFold(c);
    if (s(".ppp-gifts").hidden = !kc, kc && !s(".ppp-gift-body").contains(kc) && s(".ppp-gift-body").replaceChildren(kc), kc && Ai) {
      Ai = !1;
      const ve = s(".ppp-gifts");
      ve.open = !0, requestAnimationFrame(() => ve.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Ts = document.querySelector("#ppp .ppp-featured"), gl = hl() ? document.getElementById("rackBox") : null, Ti = p.step === "ready" ? Te.render() : null;
    gl ? (Ti ? gl.firstChild !== Ti && gl.replaceChildren(Ti) : gl.replaceChildren(), Ts && (Ts.hidden = !0, Ts.firstChild && Ts.replaceChildren())) : Ts && (Ts.hidden = !Ti, Ti && Ts.firstChild !== Ti && Ts.replaceChildren(Ti));
    const Pd = document.querySelector("#ppp .ppp-release-in-slot");
    if (Pd) {
      const ve = ["off", "elsewhere", "unsupported"].includes(p.step) ? [] : le.banner();
      Pd.hidden = !ve.length, Pd.replaceChildren(...ve);
    }
    const $a = document.querySelector("#ppp .ppp-release");
    if ($a) {
      const ve = ["off", "elsewhere", "unsupported"].includes(p.step) ? null : le.fold();
      if ($a.hidden = !ve, ve) {
        const Re = document.activeElement instanceof HTMLElement && $a.contains(document.activeElement) ? document.activeElement : null, Et = ((ig = $a.querySelector(".ppp-release-songs")) == null ? void 0 : ig.scrollTop) ?? 0;
        (ag = $a.querySelector(".ppp-release-body")) == null || ag.replaceChildren(...ve);
        const pn = $a.querySelector(".ppp-release-songs");
        pn && Et && (pn.scrollTop = Et), Re && Re.isConnected && document.activeElement !== Re && Re.focus({ preventScroll: !0 });
      }
    }
    rx(p);
    const Hd = document.querySelector("#ppp .ppp-yours");
    if (Hd) {
      const ve = p.solo && !!p.listening && p.slot === 0 && ["fund", "ready"].includes(p.step);
      Hd.hidden = !ve;
      const Re = Hd.querySelector(".ppp-yours-body");
      if (ve && Re && Re.getAttribute("data-for") !== p.listening) {
        Re.setAttribute("data-for", p.listening);
        const Et = (Dd, ...Ia) => {
          const cg = j("details", "", "ppp-yours-item");
          return cg.append(j("summary", Dd), ...Ia), cg;
        }, pn = j("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        pn.append(j("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const vc = j("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), Ns = j("p");
        Ns.append(Vn("Find a name at BNS One →", "https://bns.one"));
        const Pr = j("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), yl = j("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), ml = j("p");
        ml.append(Vn("See the giveaway →", "https://xtrata.xyz/giveaway")), Re.replaceChildren(
          Et("Give your player a name", pn, vc, j("p", p.listening, "ppp-addr-full"), Kr("copy-yours-address", "Copy my player’s code", () => l.snapshot().listening || "", "tiny", () => vt(l.snapshot())), Ns),
          Et("Link it to a wallet you already have", Pr),
          Et("Bring a friend in", yl, ml)
        );
      }
    }
    s(".ppp-body").replaceChildren(...nn), s(".ppp-actions").replaceChildren(...an), s(".ppp-actions2").replaceChildren(...Jn);
    const Od = p.busy || p.message || "", j0 = s(".ppp-msg"), Ud = Od && ut.some((ve) => (ve.textContent ?? "").startsWith(Od.replace(/[.✓\s]+$/, ""))) ? "" : Od, R0 = !Ud && !p.error ? p.notice : K && !Ud ? p.error : "";
    j0.textContent = Ud || R0, j0.classList.toggle("is-warn", !!R0), s(".ppp-err").textContent = K ? "" : p.error;
    const ix = p.entries.filter((ve) => ve.kind === "play");
    s(".ppp-recent").hidden = !p.entries.length, s(".ppp-recent-list").replaceChildren(...ix.slice(0, 5).map((ve) => {
      const Re = j("li"), Et = ve.status === "confirmed" ? "ok" : ve.status === "failed" ? "bad" : "warn";
      return Re.append(j("span", "", "d " + Et), j("span", rs(ve), "t"), j("span", Yn(ve.created), "ppp-mute")), ve.txid && Re.append(Vn("tx", Mr(ve.txid))), Re;
    })), nx(p), s(".ppp-wallets").hidden = !(ro.childElementCount || Jn.length), $n(p), Kn(p), mt(p), s(".ppp-more").hidden = !nn.length;
    const z0 = s(".ppp-history");
    z0.hidden = !p.entries.length, p.entries.length && po(), z0.replaceChildren(j("summary", `All activity (${p.entries.length})`), ...p.entries.slice(0, 20).map((ve) => {
      const Re = j("div", "", "ppp-row"), Et = ve.kind === "play" ? [j("span", rs(ve), "ppp-song"), j("span", ` · ${ao(BigInt(ve.amount))} STX to ${St(ve.recipient)}`, "ppp-mute")] : ve.kind === "like" ? [j("span", `${ve.liked ? "♥ Liked" : "Unliked"} ${rs(ve)}`, "ppp-song"), j("span", ` · for ${p.linked ? St(p.linked) : "this listening wallet"}`, "ppp-mute")] : [j("span", `Returned ${ao(BigInt(ve.amount))} STX`, "ppp-song"), j("span", ` to ${St(ve.recipient)}`, "ppp-mute")];
      return Re.append(
        j("span", bc[ve.status] || ve.status, "ppp-status " + (As[ve.status] || "")),
        ...Et,
        j("span", ` · ${new Date(ve.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), ve.txid && Re.append(Vn("tx ↗", Mr(ve.txid))), Re;
    })), J == null || J.render(as ? Td(p, as, [...pl, ...Md]) : null), Le(p, !!as, sx ? [...pl, ...Md] : pl, va), tx(p, !!as || !!(Ue != null && Ue.showing())), ox(p, as), be.isOpen() && be.refresh(), B0();
    const V0 = (Cs == null ? void 0 : Cs.mode) === "open" ? null : ce(p);
    se == null || se.render((Cs == null ? void 0 : Cs.mode) === "open" ? Td(p, Cs, []) : V0 ? { ...Td(p, { mode: "open", player: V0 }, []), plays: p.balance === void 0 ? null : p.playsLeft } : null);
  }
  function hl() {
    const c = document.documentElement;
    return c.hasAttribute("data-skin") && !c.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Z2(c) {
    var p;
    if (["off", "elsewhere", "not-invited"].includes(c.step)) return null;
    if (c.slot > 0 && ((p = c.gift) != null && p.player) && ["fund", "ready", "over", "link", "loading"].includes(c.step))
      return c.root && pe({ root: c.root, slot: c.slot, player: c.gift.player }), { mode: "open", player: c.gift.player };
    const h = F.incomingAlbum();
    if (h) return { mode: "arrive", player: h.player, from: h.from, offered: h.plays };
    const m = ue();
    return m && (c.step === "locked" || We && c.step === "loading") ? { mode: "locked", player: m.player } : null;
  }
  const Q2 = (c, h, m, p, K) => `/awards/${c.id}#${new URLSearchParams({ n: String(h), a: m, ...K ? { b: K } : {}, p: String(p), s: $w(vm, h, m) })}`;
  function ex(c) {
    const h = c.award;
    return !h || !["ready", "fund", "over", "link"].includes(c.step) ? null : h.claimTx ? Ne ? "making" : null : h.state === "claimed" ? Ne && h.inscription !== void 0 ? "yours" : null : h.state !== "ready" || Ze || c.step === "link" && Ie !== "have" ? null : Ie === "making" || Ie === "yours" ? "ready" : Ie;
  }
  function tx(c, h) {
    if (!P) return;
    const m = c.award, p = m != null && m.cls && Wl(m.cls) ? Vi(m.cls) : null, K = c.slot === 0 ? c.listening : c.root, we = h || !m || !p || !K || m.number === void 0 ? null : ex(c);
    if (!we || !m || !p || !K) {
      P.render(null, h);
      return;
    }
    we === "have" && c.linked && !qt && (qt = !0, l.awardRefresh());
    const Be = typeof m.name == "string" && m.name ? m.name : null, Oe = [];
    c.error && Oe.push(j("p", c.error, "ppp-warn"));
    const pt = (en) => {
      Ie = en, en === "name" && (Ne = !0), vt(l.snapshot());
    };
    P.render({
      screen: we,
      tier: p,
      number: m.number,
      need: m.need ?? 0,
      player: K,
      name: m.name,
      inscription: m.inscription,
      art: we === "yours" && m.inscription !== void 0 ? `/i/${m.inscription}` : Q2(p, m.number, K, m.need ?? 0, Be),
      claimLink: m.claimTx ? Mr(m.claimTx) : void 0,
      status: Oe,
      asking: !!c.busy || c.armed,
      busy: !!c.busy,
      main: c.main ? St(c.main) : null,
      canLink: c.step === "link",
      linked: !!c.linked,
      copyAddress: () => Kr("award-player-address", "Copy my player’s address", () => K, "tiny", () => vt(l.snapshot())),
      go: pt,
      claim: (en) => {
        Ne = !0, l.claimAward(en);
      },
      refresh: () => void l.awardRefresh(),
      connect: () => {
        var en;
        return (en = document.getElementById("radio-wallet-connect")) == null ? void 0 : en.click();
      },
      link: () => void l.link(),
      later: () => {
        Ze = !0;
        try {
          localStorage.setItem(de, String(Date.now()));
        } catch {
        }
        vt(l.snapshot());
      },
      done: () => {
        Ne = !1, Ie = "ready", vt(l.snapshot());
      }
    }, h);
  }
  function nx(c) {
    const h = document.querySelector("#ppp .ppp-paid");
    if (!h) return;
    const m = document.documentElement, p = c.entries.filter((Oe) => Oe.kind === "play" && !["failed", "cancelled"].includes(Oe.status)), K = m.hasAttribute("data-skin") && !m.hasAttribute("data-view") && p.length > 0;
    if (_r = K, h.hidden = !K, !K) {
      h.replaceChildren();
      return;
    }
    po();
    const we = j("ol");
    for (const Oe of p.slice(0, xs ? Sa : vi)) {
      const { title: pt, artist: en } = hr(Oe.song, Oe), Lt = pt || `Song #${Oe.song}`, At = j("li", "", "ppp-paid__row"), Tt = j("span", "", "ppp-paid__art"), rt = Ao(String(Oe.song));
      if (rt) {
        const wt = document.createElement("img");
        wt.src = rt, wt.alt = "", wt.decoding = "async", Tt.append(wt);
      } else
        Tt.textContent = "♪", Tt.setAttribute("aria-hidden", "true");
      const Kt = j("span", "", "ppp-paid__t");
      if (Kt.append(j("b", Lt), j("span", [en, _o(Oe.created)].filter(Boolean).join(" · "))), At.append(Tt, Kt), Oe.status === "confirmed" && Oe.txid) {
        const wt = Vn("Receipt", Mr(Oe.txid));
        wt.className = "ppp-paid__r", wt.setAttribute("aria-label", `Receipt for ${Lt}`), At.append(wt);
      } else At.append(j("span", Oe.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      we.append(At);
    }
    const Be = [j("h4", "Who you have paid"), we];
    if (p.length > vi) {
      const Oe = bt(xs ? "Show fewer" : `Show more (${Math.min(p.length, Sa) - vi})`, () => {
        xs = !xs, vt(l.snapshot());
      }, "ppp-paid__more");
      Be.push(Oe);
    }
    Be.push(j("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), h.replaceChildren(...Be);
  }
  let C0 = !1;
  function rx(c) {
    var Tt;
    const h = document.querySelector("#ppp .ppp-award");
    if (!h) return;
    const m = c.award, p = c.slot === 0 ? c.listening : c.root, K = m != null && m.cls && Wl(m.cls) ? Vi(m.cls) : null, we = !!m && !!K && !!p && ["ready", "fund", "over"].includes(c.step) && !(m.state === "unavailable" && m.number === void 0);
    if (h.hidden = !we, !we || !m || !K || !p) {
      h.replaceChildren();
      return;
    }
    const Be = JSON.stringify([m, p, !!c.busy]);
    if (h.getAttribute("data-sig") === Be) return;
    h.setAttribute("data-sig", Be);
    const Oe = (rt) => {
      const Kt = j("p", "", "ppp-award__h");
      return Kt.append(j("b", `${K.mark} Music Hero award`), j("span", rt)), Kt;
    }, pt = `No. ${String(m.number ?? 0).padStart(4, "0")}`, en = (rt) => {
      const Kt = j("div", "", "ppp-award__art"), wt = document.createElement("iframe");
      return wt.src = rt, wt.title = `${K.name} record`, wt.setAttribute("sandbox", "allow-scripts"), wt.setAttribute("loading", "lazy"), Kt.append(wt), Kt;
    }, Lt = [];
    let At = null;
    if (m.state === "claimed") {
      At = j("details", "", "ppp-award__fold"), At.open = C0, At.ontoggle = () => {
        C0 = At.open;
      };
      const rt = j("summary");
      if (rt.append(Oe(`${K.name} record · ${pt}`)), At.append(rt), m.inscription !== void 0 && Lt.push(en(`/i/${m.inscription}`)), Lt.push(j("p", m.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : m.holds === null || m.holds === void 0 ? `Yours: Xtrata inscription #${m.inscription}.` : `Yours for good: Xtrata inscription #${m.inscription}. It gives your player its ${K.name} colours.`, m.holds === !1 ? "ppp-mute" : "ppp-ok")), m.inscription !== void 0) {
        const Kt = j("p");
        Kt.append(Vn("Open it full screen ↗", `/i/${m.inscription}`)), Lt.push(Kt);
      }
      if (m.sendTx) {
        const Kt = j("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Kt.append(Vn("View", Mr(m.sendTx))), Lt.push(Kt);
      } else if (m.holds === !0 && m.inscription !== void 0) {
        const Kt = j("details", "", "ppp-award__send"), wt = document.createElement("input");
        wt.type = "text", wt.placeholder = "SP… address to send it to", wt.autocomplete = "off", wt.spellcheck = !1, wt.setAttribute("aria-label", "Address to send your record to");
        const Mn = bt("Send my record…", () => void l.sendAward(wt.value), "");
        Mn.disabled = !!c.busy, Kt.append(
          j("summary", "Send this record to someone"),
          j("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          wt,
          Mn
        ), Lt.push(Kt);
      }
    } else if (m.claimTx) {
      Lt.push(Oe(`${K.name} record · ${pt}`));
      const rt = j("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      rt.append(Vn("View", Mr(m.claimTx))), Lt.push(rt);
    } else if (m.state === "ready") {
      Lt.push(Oe(`${K.name} record · ${pt}`));
      const rt = typeof m.name == "string" && m.name ? m.name : null, Kt = new URLSearchParams({ n: String(m.number), a: p, ...rt ? { b: rt } : {}, p: String(m.need), s: $w(vm, m.number, p) });
      Lt.push(en(`/awards/${K.id}#${Kt}`)), Lt.push(j("p", `Your ${K.name} record is ready. You have paid artists for ${(Tt = m.need) == null ? void 0 : Tt.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const wt = j("div", "", "ppp-award__row");
      rt ? (Lt.push(j("p", `Its plaque will carry ${rt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), wt.append(bt("Claim my record", () => {
        Ne = !0, l.claimAward("auto");
      }, "primary"), bt("Use my address only", () => {
        Ne = !0, l.claimAward("none");
      }, "quiet"))) : m.name === null ? (Lt.push(j("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), wt.append(bt("Claim my record", () => {
        Ne = !0, l.claimAward("none");
      }, "primary"), bt("Check for a name again", () => void l.awardRefresh(), "quiet"))) : (Lt.push(j("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), wt.append(bt("Check for a name again", () => void l.awardRefresh(), "primary"), bt("Claim with my address only", () => void l.claimAward("none"), "quiet"))), wt.querySelectorAll("button").forEach((Mn) => {
        Mn.disabled = !!c.busy;
      }), Lt.push(wt, j("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (m.state === "earning" && m.have !== void 0 && m.need) {
      Lt.push(Oe(`${m.have.toLocaleString()} of ${m.need.toLocaleString()} paid plays`));
      const rt = j("div", "", "ppp-award__bar"), Kt = document.createElement("i");
      Kt.style.width = `${Math.min(100, Math.round(m.have / m.need * 100))}%`, rt.append(Kt);
      const wt = m.need - m.have;
      Lt.push(rt, j("p", `${wt.toLocaleString()} more ${wt === 1 ? "play" : "plays"} and your ${K.name} record is yours to claim.`, "ppp-mute"));
    } else
      Lt.push(Oe(`${K.name} record · ${pt}`)), Lt.push(j("p", m.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : m.state === "class-full" || m.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    At ? (At.append(...Lt), h.replaceChildren(At)) : h.replaceChildren(...Lt);
  }
  function ox(c, h) {
    var Oe;
    const m = document.querySelector(".ppp-skin");
    if (!m) return;
    if (!h && (P != null && P.showing()) && ((Oe = c.award) != null && Oe.cls) && Wl(c.award.cls) && (c.busy || c.armed)) {
      const pt = Vi(c.award.cls), en = j("span", "", "ppp-skin__t");
      en.append(j("b", `${pt.name} record · No. ${String(c.award.number ?? 0).padStart(4, "0")}`), j("span", "Xtrata Music Hero")), m.hidden = !1, m.replaceChildren(j("span", pt.mark, "ppp-skin__art ppp-skin__art--none"), en);
      return;
    }
    const p = !!h && (!!c.busy || c.armed);
    if (m.hidden = !p, !p || !h) {
      m.replaceChildren();
      return;
    }
    const K = Oa(h.player.cover), we = K ? j("img", "", "ppp-skin__art") : j("span", "♪", "ppp-skin__art ppp-skin__art--none");
    K && (we.src = K, we.alt = "");
    const Be = j("span", "", "ppp-skin__t");
    Be.append(j("b", h.player.title), j("span", h.mode === "arrive" && h.from ? `A gift from ${h.from}` : h.player.subtitle || "Your album")), m.replaceChildren(we, Be);
  }
  function Td(c, h, m) {
    var pt, en, Lt, At, Tt;
    const p = !!c.busy || c.armed, K = [...m];
    c.depositPending && c.arrival && K.push(Cd(c.arrival)), c.error ? K.push(j("p", c.error, c.error === qu ? "ppp-warn" : "ppp-bad")) : c.message && !p ? K.push(j("p", c.message, "ppp-cyan")) : c.notice && K.push(j("p", c.notice, "ppp-warn")), h.mode === "open" && jt && ((pt = c.likeFunds) != null && pt.album) && c.likeFunds.low && !c.likeFunds.pending && K.push(j("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let we = "Kept on this device with Face ID or your passkey. No app or account needed.", Be = null, Oe = null;
    if (h.mode === "locked")
      Be = { label: "Continue listening", run: () => {
        We = ue(), l.unlock();
      } }, Oe = { label: "Use a different passkey", run: () => {
        We = null, l.unlock(!0);
      } };
    else if (h.mode === "arrive")
      if (c.step === "intro" && cu(Ct) && Ct.album === h.player.id) {
        const rt = window.XtrataRadio, Kt = Ur(h.player)[0], wt = Ct.phase === "playing";
        Be = { label: wt && !!((Lt = (en = rt == null ? void 0 : rt.getState) == null ? void 0 : en.call(rt)) != null && Lt.playing) ? "Pause" : wt ? "Carry on" : "Play the first song", run: () => {
          var ct, Wt;
          wt ? (ct = rt == null ? void 0 : rt.playPause) == null || ct.call(rt) : Kt && ((Wt = rt == null ? void 0 : rt.playToken) == null || Wt.call(rt, Kt.id));
        } }, Oe = { label: "Make my player and hear it all", run: () => void l.create() }, we = "The first song is free. Nothing to set up yet.";
      } else if (c.step === "intro") {
        const rt = Ct.phase === "done" && Ct.album === h.player.id;
        rt && !K.length && K.push(j("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Be = { label: rt ? "Keep listening" : "Open album", run: () => void l.create() }, Oe = { label: "I've used Xtrata Music here before", run: () => void l.unlock(!0) };
      } else c.step === "locked" ? (Be = { label: "Open album", run: () => void l.unlock() }, Oe = { label: "Use a different passkey", run: () => void l.unlock(!0) }) : c.step === "unsupported" ? K.push(j("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : K.length || K.push(j("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: h.mode,
      player: h.player,
      from: h.from,
      offered: h.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: h.mode === "arrive" && c.step === "intro" ? 1 : void 0,
      plays: h.mode === "open" ? c.balance === void 0 ? null : c.giftPlays : void 0,
      playsComing: c.depositPending,
      status: K,
      primary: Be,
      secondary: Oe,
      hint: Be ? we : void 0,
      asking: p,
      busy: !!c.busy,
      myPlays: $s(c),
      topUps: wu,
      canMake: !!((Tt = (At = c.gate) == null ? void 0 : At.gifts) != null && Tt.admin)
    };
  }
  const Is = document.getElementById("findBox"), L0 = document.getElementById("findBody"), xc = Is && L0 ? GM(L0, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((c) => c.ok ? c.json() : Promise.reject(new Error("catalogue unavailable"))).then((c) => RM(c == null ? void 0 : c.tracks, (h, m) => ({ title: Xm(h, jr(m.title) ? "" : m.title), artist: zm(h, m.artist || "") }))),
    play: (c) => {
      var h, m;
      (m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c);
    },
    current: () => {
      var h, m, p, K;
      const c = Number((K = (p = (m = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : m.call(h)) == null ? void 0 : p.nowPlaying) == null ? void 0 : K.tokenId);
      return Number.isSafeInteger(c) ? c : null;
    },
    locked: () => {
      var c;
      return !!((c = l.snapshot().albumLock) != null && c.locked);
    },
    explicit: (c) => {
      var h, m;
      return !!((m = (h = window.XtrataRadio) == null ? void 0 : h.isExplicit) != null && m.call(h, c));
    },
    liked: (c) => N0().has(c),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => E(0)
  }) : null;
  Is == null || Is.addEventListener("toggle", () => {
    Is.open && (xc == null || xc.load());
  });
  let T0 = "";
  const N0 = () => {
    var h, m, p;
    const c = (p = (m = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : m.call(h)) == null ? void 0 : p.likes;
    return new Set(Array.isArray(c) ? c.map((K) => Number(K == null ? void 0 : K.tokenId)).filter(Number.isSafeInteger) : []);
  }, B0 = () => {
    var h, m, p, K, we;
    if (!xc || !(Is != null && Is.open)) return;
    const c = `${!!((h = l.snapshot().albumLock) != null && h.locked)}|${((we = (K = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m)) == null ? void 0 : K.nowPlaying) == null ? void 0 : we.tokenId) ?? ""}|${[...N0()].sort((Be, Oe) => Be - Oe).join(",")}`;
    c !== T0 && (T0 = c, xc.refresh());
  }, Nd = /* @__PURE__ */ new Map();
  let M0 = !1, _0 = "";
  const P0 = () => {
    const c = window.XtrataRadio;
    return c != null && c.subscribe ? (c.subscribe((h) => {
      const m = h == null ? void 0 : h.nowPlaying;
      m && Number.isSafeInteger(Number(m.tokenId)) && Nd.set(Number(m.tokenId), { title: m.title || void 0, artist: m.artist || void 0 });
      const p = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(h != null && h.playing)}`;
      if (p !== _0 && (_0 = p, Te.render(), Ft()), B0(), oe) {
        const K = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(h != null && h.playing)}`;
        K !== Se && (Se = K, vt(l.snapshot()));
      }
      if (cu(Ct)) {
        const K = !!(h != null && h.playing);
        hn({ kind: "now", track: m && m.tokenId != null ? String(m.tokenId) : null, playing: K, at: Date.now() }), K !== M0 && (M0 = K, vt(l.snapshot()));
      }
    }), !0) : !1;
  };
  if (!P0()) {
    const c = setInterval(() => {
      P0() && clearInterval(c);
    }, 500);
    setTimeout(() => clearInterval(c), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (c) => {
    const h = c.detail;
    if (cu(Ct) && hn({ kind: "listened", at: Date.now() }), h && Number.isSafeInteger(h.song) && typeof h.id == "string" && /^[0-9a-f]{32}$/.test(h.id)) {
      po();
      const m = hr(h.song, Nd.get(h.song));
      l.onListened({ song: h.song, id: h.id, title: m.title || void 0, artist: m.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void l.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || l.refresh();
  }), setInterval(() => {
    !document.hidden && (t || l.snapshot().step !== "off") && l.refresh();
  }, 15e3), l.refresh();
}
const o_ = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", s_ = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, i_ = () => s_() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, a_ = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, c_ = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', K2 = class {
  constructor(e) {
    B5(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && ZE(e), this.callback(ld(e));
  }
  handleCloseModal() {
    this.cancelCallback();
  }
  // todo: nice to have:
  // getComment(provider: WebBTCProvider, browser: string, isMobile?: string) {
  //   if (!provider) return null;
  //   const hasExtension = this.getBrowserUrl(provider);
  //   const hasMobile = this.getMobileUrl(provider);
  //   if (isMobile && hasExtension && !hasMobile) return 'Extension Only';
  //   if (!isMobile && !hasExtension && hasMobile) return 'Mobile Only';
  //   if (!isMobile && !browser) return 'Current browser not supported';
  //   return null;
  // }
  getBrowserUrl(e) {
    var t;
    return (t = e.chromeWebStoreUrl) !== null && t !== void 0 ? t : e.mozillaAddOnsUrl;
  }
  getMobileUrl(e) {
    var t;
    return (t = e.iOSAppStoreUrl) !== null && t !== void 0 ? t : e.googlePlayStoreUrl;
  }
  getInstallUrl(e, t, n) {
    var r, s, o, i, a, u, d, f, l, g;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (u = (a = e.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(e)) !== null && u !== void 0 ? u : e.webUrl : n === "Android" ? (f = (d = e.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(e)) !== null && f !== void 0 ? f : e.webUrl : (g = (l = this.getBrowserUrl(e)) !== null && l !== void 0 ? l : e.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(e);
  }
  render() {
    const e = i_(), t = a_(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return Nt("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, Nt("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), Nt("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, Nt("div", { class: "flex flex-col space-y-[10px]" }, Nt("div", { class: "flex items-center" }, Nt("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), Nt("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, Nt("span", { class: "sr-only" }, "Close popup"), Nt("img", { src: o_ }))), r ? Nt("p", null, "Select the wallet you want to connect to.") : Nt("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && Nt("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && Nt("div", { class: "mt-6" }, Nt("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), Nt("ul", { class: "space-y-3" }, this.installedProviders.map((o) => Nt("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Nt("div", { class: "aspect-square basis-9 overflow-hidden" }, Nt("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Nt("div", { class: "flex-1" }, Nt("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Nt("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), Nt("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && Nt("div", { class: "mt-6" }, r ? Nt("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : Nt("div", { class: "mb-5 flex justify-between" }, Nt("p", { class: "text-sm font-medium" }, "Recommended wallets"), Nt("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, Nt("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, Nt("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), Nt("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), Nt("p", null, "What is a wallet? ", Nt("span", { class: "align-text-bottom text-[9px]" }, "↗")))), Nt("ul", { class: "space-y-3" }, n.map((o) => Nt("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Nt("div", { class: "aspect-square basis-9 overflow-hidden" }, Nt("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Nt("div", { class: "flex-1" }, Nt("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Nt("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && Nt("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return h5(this);
  }
};
K2.style = c_;
const l_ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: K2
}, Symbol.toStringTag, { value: "Module" }));
