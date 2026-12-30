/**
 * app.js — 純組裝渲染與輕量互動邏輯（Zero-Build Vanilla JS）
 * - 零 innerHTML / outerHTML / insertAdjacentHTML（嚴格防範 XSS）
 * - 外部連結強制驗證協定（https:/http:/mailto:）並加上 rel="noopener noreferrer"
 * - 單一 Editorial × 清大深紫風格，預設淺色模式，無 3D 與背景粒子負擔
 */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "pichi-nthu-theme-v2";
  const ALLOWED_PROTOCOLS = ["https:", "http:", "mailto:"];

  /* ==========================================================================
     Safe DOM Helpers
     ========================================================================== */

  function el(tag, props, children) {
    const node = document.createElement(tag);
    if (props && typeof props === "object") {
      Object.keys(props).forEach(function (key) {
        const val = props[key];
        if (val === undefined || val === null) return;
        if (key === "className") {
          node.className = val;
        } else if (key === "text") {
          node.textContent = String(val);
        } else if (key === "attrs" && typeof val === "object") {
          Object.keys(val).forEach(function (attrName) {
            if (val[attrName] !== undefined && val[attrName] !== null) {
              node.setAttribute(attrName, String(val[attrName]));
            }
          });
        } else if (key.indexOf("on") === 0 && typeof val === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (child) {
        if (child === null || child === undefined) return;
        if (typeof child === "string" || typeof child === "number") {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function isSafeHref(href) {
    if (typeof href !== "string" || !href.trim()) return false;
    if (href.charAt(0) === "#") return true;
    try {
      const parsed = new URL(href, window.location.href);
      return ALLOWED_PROTOCOLS.indexOf(parsed.protocol) !== -1;
    } catch (_) {
      return false;
    }
  }

  function createSafeLink(href, options, children) {
    const opts = options || {};
    const safeUrl = isSafeHref(href) ? href : "#";
    const isExternal = Boolean(opts.external) || /^https?:/i.test(safeUrl);
    const attrs = Object.assign({ href: safeUrl }, opts.attrs || {});
    if (isExternal && safeUrl !== "#") {
      attrs.target = "_blank";
      attrs.rel = "noopener noreferrer";
    }
    return el(
      "a",
      {
        className: opts.className || "",
        text: opts.text,
        attrs: attrs,
      },
      children
    );
  }

  function announce(message) {
    const live = document.getElementById("live-region");
    if (!live) return;
    live.textContent = "";
    window.setTimeout(function () {
      live.textContent = message;
    }, 30);
  }

  function buildSectionHead(cfg, headingId) {
    return el("div", { className: "section-head" }, [
      el("div", { className: "section-kicker", text: cfg.index + " / " + cfg.tag }),
      el("h2", { id: headingId, className: "section-title", text: cfg.title }),
      cfg.subtitle
        ? el("p", { className: "section-subtitle", text: cfg.subtitle })
        : null,
    ]);
  }

  /* ==========================================================================
     Theme Management (Default Dark)
     ========================================================================== */

  function getInitialTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // 略過受限環境
    }
    return "dark";
  }

  function applyTheme(theme, uiConfig, toggleBtn) {
    const safeTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", safeTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
    } catch (_) {
      // 略過
    }
    if (toggleBtn && uiConfig) {
      toggleBtn.textContent =
        safeTheme === "dark" ? uiConfig.toLight : uiConfig.toDark;
      toggleBtn.setAttribute("aria-pressed", String(safeTheme === "dark"));
    }
  }

  /* ==========================================================================
     Section Renderers
     ========================================================================== */

  function renderHeader(data) {
    const header = document.getElementById("site-header");
    const skipLink = document.getElementById("skip-link");
    if (skipLink) skipLink.textContent = data.ui.skipToContent;

    const brand = createSafeLink("#main-content", { className: "brand-link" }, [
      el("span", { className: "brand-name", text: data.profile.name }),
      el("span", { className: "brand-en", text: data.profile.englishName }),
    ]);

    const nav = el(
      "nav",
      {
        id: "site-nav",
        className: "site-nav",
        attrs: { "aria-label": data.ui.navLabel },
      },
      data.ui.navItems.map(function (item) {
        return createSafeLink("#" + item.id, {
          className: "nav-link",
          text: item.label,
        });
      })
    );

    const menuCfg = data.ui.menuToggle;
    let menuOpen = false;
    const menuBtn = el("button", {
      type: "button",
      className: "menu-toggle",
      text: menuCfg.openLabel + " ▾",
      attrs: {
        "aria-expanded": "false",
        "aria-controls": "site-nav",
        "aria-label": menuCfg.ariaLabel,
      },
    });

    function setMenuOpen(nextState) {
      menuOpen = Boolean(nextState);
      nav.classList.toggle("is-open", menuOpen);
      menuBtn.setAttribute("aria-expanded", String(menuOpen));
      menuBtn.textContent = menuOpen
        ? menuCfg.closeLabel + " ▴"
        : menuCfg.openLabel + " ▾";
    }

    menuBtn.addEventListener("click", function () {
      setMenuOpen(!menuOpen);
      announce(menuOpen ? "已展開章節目錄" : "已收合章節目錄");
    });

    nav.addEventListener("click", function (evt) {
      if (evt.target && evt.target.classList.contains("nav-link")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (evt) {
      if (evt.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });

    document.addEventListener("click", function (evt) {
      if (menuOpen && !header.contains(evt.target)) {
        setMenuOpen(false);
      }
    });

    const themeBtn = el("button", {
      type: "button",
      className: "theme-toggle",
      attrs: { "aria-label": data.ui.themeToggle.ariaLabel },
    });

    const currentTheme = getInitialTheme();
    applyTheme(currentTheme, data.ui.themeToggle, themeBtn);

    themeBtn.addEventListener("click", function () {
      const now = document.documentElement.getAttribute("data-theme");
      const next = now === "dark" ? "light" : "dark";
      applyTheme(next, data.ui.themeToggle, themeBtn);
      announce(next === "dark" ? "已切換為深色模式" : "已切換為淺色模式");
    });

    const actions = el("div", { className: "header-actions" }, [
      menuBtn,
      themeBtn,
    ]);

    header.appendChild(
      el("div", { className: "container header-inner" }, [brand, nav, actions])
    );
  }

  function renderHero(data) {
    const section = document.getElementById("hero");
    const p = data.profile;

    const intro = el("div", { className: "hero-intro" }, [
      el("div", { className: "hero-badge", text: p.badge }),
      el("div", { className: "hero-name-row" }, [
        el("h1", { className: "hero-name", text: p.name }),
        el("span", { className: "hero-en", text: p.englishName }),
      ]),
      el("p", { className: "hero-role", text: p.role }),
    ]);

    const photoNode =
      p.photo && p.photo.src
        ? el("figure", { className: "hero-photo-frame" }, [
            el("img", {
              className: "hero-photo",
              attrs: {
                src: p.photo.src,
                alt: p.photo.alt || p.name,
                width: p.photo.width,
                height: p.photo.height,
                loading: "eager",
                decoding: "async",
              },
            }),
          ])
        : null;

    const summary = el("p", { className: "hero-summary", text: p.summary });

    const copyBtn = el("button", {
      type: "button",
      className: "btn",
      text: data.ui.copyEmail.idle,
    });

    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(p.email)
          .then(function () {
            copyBtn.textContent = data.ui.copyEmail.copied;
            announce("已複製聯絡信箱");
            window.setTimeout(function () {
              copyBtn.textContent = data.ui.copyEmail.idle;
            }, 1800);
          })
          .catch(function () {
            copyBtn.textContent = data.ui.copyEmail.failed;
          });
      }
    });

    const metaCardClass = photoNode
      ? "hero-meta-card has-photo"
      : "hero-meta-card";

    const right = el("aside", { className: metaCardClass }, [
      el("div", { className: "meta-item" }, [
        el("span", { className: "meta-label", text: "EDUCATION" }),
        el("div", { className: "meta-value", text: p.affiliation }),
      ]),
      el("div", { className: "meta-item" }, [
        el("span", { className: "meta-label", text: "MENTORS" }),
        el("div", { className: "meta-value", text: p.mentors }),
      ]),
      el("div", { className: "meta-item" }, [
        el("span", { className: "meta-label", text: "CONTACT & LOCATION" }),
        el("div", { className: "meta-value meta-value-mono", text: p.email }),
        el("div", { className: "meta-value meta-loc", text: p.location }),
      ]),
      el("div", { className: "hero-actions" }, [
        createSafeLink(p.primaryCta.href, {
          className: "btn btn-primary",
          text: p.primaryCta.label + " ↗",
          external: true,
        }),
        el("div", { className: "hero-sub-actions" }, [
          createSafeLink("mailto:" + p.email, {
            className: "btn",
            text: "寄送信件",
            external: false,
          }),
          copyBtn,
        ]),
      ]),
    ]);

    section.appendChild(
      el("div", { className: "container" }, [
        el("div", { className: "hero-top-rule", attrs: { "aria-hidden": "true" } }),
        el("div", { className: "hero-grid" }, [intro, photoNode, summary, right]),
      ])
    );
  }

  function renderApplicationFocus(data) {
    const section = document.getElementById("application-focus");
    const af = data.applicationFocus;
    const tracks = el(
      "div",
      { className: "focus-tracks" },
      af.tracks.map(function (t) {
        return el("div", {}, [
          el("div", { className: "track-title", text: t.label }),
          el("p", { className: "track-text", text: t.content }),
        ]);
      })
    );

    section.appendChild(
      el("div", { className: "container" }, [
        el("div", { className: "focus-card" }, [
          el("div", { className: "focus-label", text: af.label }),
          el("p", { className: "focus-headline", text: af.headline }),
          tracks,
        ]),
      ])
    );
  }

  function renderHighlights(data) {
    const section = document.getElementById("highlights");
    const cfg = data.ui.sections.highlights;

    const grid = el(
      "div",
      { className: "highlights-grid" },
      data.highlights.map(function (item) {
        return el("article", { className: "highlight-card" }, [
          el("div", { className: "hl-code", text: "METRIC " + item.code }),
          el("div", { className: "hl-metric" }, [
            el("span", { className: "hl-value", text: item.value }),
            el("span", { className: "hl-unit", text: item.unit }),
          ]),
          el("h3", { className: "hl-title", text: item.title }),
          el("p", { className: "hl-detail", text: item.detail }),
        ]);
      })
    );

    section.appendChild(
      el("div", { className: "container" }, [
        buildSectionHead(cfg, "heading-highlights"),
        grid,
      ])
    );
  }

  function renderProgramFit(data) {
    const section = document.getElementById("program-fit");
    const cfg = data.ui.sections.programFit;

    const grid = el(
      "div",
      { className: "fit-grid" },
      data.programFit.map(function (item) {
        return el("article", { className: "fit-card" }, [
          el("div", { className: "fit-code", text: item.code }),
          el("h3", { className: "fit-title", text: item.title }),
          el("div", {}, [
            el("div", { className: "fit-block-label", text: cfg.needLabel }),
            el("p", { className: "fit-need", text: item.need }),
          ]),
          el("div", {}, [
            el("div", { className: "fit-block-label", text: cfg.matchLabel }),
            el(
              "ul",
              { className: "bullet-list" },
              item.evidences.map(function (ev) {
                return el("li", { text: ev });
              })
            ),
          ]),
        ]);
      })
    );

    section.appendChild(
      el("div", { className: "container" }, [
        buildSectionHead(cfg, "heading-program-fit"),
        grid,
      ])
    );
  }

  function renderCases(data) {
    const section = document.getElementById("cases");
    const cfg = data.ui.sections.cases;
    let activeKey = "performance";

    const hintNode = el("div", { className: "perspective-hint" });
    const listWrap = el("div", { className: "cases-stack" });
    const buttons = [];

    function updateCases() {
      const currentMeta = cfg.perspectives.find(function (p) {
        return p.key === activeKey;
      });
      hintNode.textContent = currentMeta ? currentMeta.hint : "";

      buttons.forEach(function (item) {
        item.btn.setAttribute("aria-pressed", String(item.key === activeKey));
      });

      while (listWrap.firstChild) {
        listWrap.removeChild(listWrap.firstChild);
      }

      data.caseStudies.forEach(function (cs) {
        const view = cs.perspectives[activeKey] || cs.perspectives.performance;
        const card = el("article", { className: "case-card" }, [
          el("div", { className: "case-head" }, [
            el("span", {
              className: "case-kicker",
              text: cs.code + " · " + cs.category,
            }),
            el("span", { className: "case-period", text: cs.period }),
          ]),
          el("h3", { className: "case-title", text: cs.title }),
          el(
            "div",
            { className: "tag-row" },
            view.tags.map(function (t) {
              return el("span", { className: "tag", text: t });
            })
          ),
          el("div", { className: "par-grid" }, [
            el("div", {}, [
              el("div", { className: "par-col-label", text: cfg.labels.problem }),
              el("p", { className: "par-text", text: view.problem }),
            ]),
            el("div", {}, [
              el("div", { className: "par-col-label", text: cfg.labels.action }),
              el(
                "ul",
                { className: "bullet-list" },
                view.actions.map(function (act) {
                  return el("li", { text: act });
                })
              ),
            ]),
            el("div", {}, [
              el("div", { className: "par-col-label", text: cfg.labels.result }),
              el("p", { className: "par-text", text: view.result }),
            ]),
          ]),
        ]);
        listWrap.appendChild(card);
      });
    }

    const controls = el("div", { className: "perspective-controls" }, [
      el("span", { className: "perspective-label", text: cfg.perspectiveLabel }),
    ]);

    cfg.perspectives.forEach(function (persp) {
      const btn = el("button", {
        type: "button",
        className: "tab-btn",
        text: persp.label,
        attrs: { "aria-pressed": String(persp.key === activeKey) },
      });
      btn.addEventListener("click", function () {
        if (activeKey === persp.key) return;
        activeKey = persp.key;
        updateCases();
        announce("已切換至" + persp.label + "視角");
      });
      buttons.push({ key: persp.key, btn: btn });
      controls.appendChild(btn);
    });

    const bar = el("div", { className: "perspective-bar" }, [controls, hintNode]);

    updateCases();

    section.appendChild(
      el("div", { className: "container" }, [
        buildSectionHead(cfg, "heading-cases"),
        bar,
        listWrap,
      ])
    );
  }

  function renderRepertoire(data) {
    const section = document.getElementById("repertoire");
    const cfg = data.ui.sections.repertoire;
    let activeTab = "solo";

    const tabList = el("div", {
      className: "rep-tabs",
      attrs: { role: "tablist", "aria-label": cfg.title },
    });
    const panel = el("div", {
      className: "rep-panel",
      attrs: { role: "tabpanel" },
    });
    const tabButtons = [];

    function renderPanel() {
      tabButtons.forEach(function (entry) {
        const isActive = entry.key === activeTab;
        entry.btn.setAttribute("aria-selected", String(isActive));
        entry.btn.setAttribute("tabindex", isActive ? "0" : "-1");
      });

      while (panel.firstChild) {
        panel.removeChild(panel.firstChild);
      }

      const groups = data.repertoire[activeTab] || [];
      groups.forEach(function (grp) {
        const list = el(
          "div",
          { className: "rep-list" },
          grp.items.map(function (item) {
            const enLine = el("div", { className: "rep-en" }, [
              el("span", { className: "rep-composer", text: item.composer + "：" }),
              el("span", {
                className: item.italicWork ? "rep-work-italic" : "",
                text: item.work,
              }),
            ]);
            return el("div", { className: "rep-item" }, [
              el("span", { className: "rep-no", text: item.no }),
              el("div", {}, [
                enLine,
                el("div", { className: "rep-zh", text: item.zh }),
              ]),
              item.part
                ? el("span", { className: "rep-part", text: item.part })
                : null,
            ]);
          })
        );

        panel.appendChild(
          el("div", { className: "rep-group" }, [
            el("div", { className: "rep-group-head", text: grp.period }),
            list,
          ])
        );
      });
    }

    cfg.tabs.forEach(function (tab, idx) {
      const btn = el(
        "button",
        {
          type: "button",
          className: "tab-btn",
          attrs: {
            role: "tab",
            "aria-selected": String(tab.key === activeTab),
          },
        },
        [
          tab.label,
          el("span", { className: "rep-tab-count", text: "(" + tab.count + ")" }),
        ]
      );

      btn.addEventListener("click", function () {
        activeTab = tab.key;
        renderPanel();
        announce("已切換至" + tab.label);
      });

      btn.addEventListener("keydown", function (evt) {
        if (evt.key === "ArrowRight" || evt.key === "ArrowLeft") {
          evt.preventDefault();
          const dir = evt.key === "ArrowRight" ? 1 : -1;
          const nextIdx = (idx + dir + cfg.tabs.length) % cfg.tabs.length;
          activeTab = cfg.tabs[nextIdx].key;
          renderPanel();
          tabButtons[nextIdx].btn.focus();
        }
      });

      tabButtons.push({ key: tab.key, btn: btn });
      tabList.appendChild(btn);
    });

    renderPanel();

    section.appendChild(
      el("div", { className: "container" }, [
        buildSectionHead(cfg, "heading-repertoire"),
        tabList,
        panel,
      ])
    );
  }

  function renderResearch(data) {
    const section = document.getElementById("research");
    const cfg = data.ui.sections.research;
    const rp = data.researchPlan;

    let refsOpen = false;
    const refList = el(
      "ul",
      { className: "ref-list", attrs: { hidden: "" } },
      rp.references.map(function (ref) {
        return el("li", { text: ref });
      })
    );

    const refToggle = el("button", {
      type: "button",
      className: "btn",
      text: cfg.toggleRefsOpen + "（" + rp.references.length + " 筆）",
      attrs: { "aria-expanded": "false" },
    });

    refToggle.addEventListener("click", function () {
      refsOpen = !refsOpen;
      if (refsOpen) {
        refList.removeAttribute("hidden");
        refToggle.textContent = cfg.toggleRefsClose;
      } else {
        refList.setAttribute("hidden", "");
        refToggle.textContent =
          cfg.toggleRefsOpen + "（" + rp.references.length + " 筆）";
      }
      refToggle.setAttribute("aria-expanded", String(refsOpen));
    });

    const scheduleRows = rp.schedule.map(function (row) {
      return el("tr", {}, [
        el("th", { attrs: { scope: "row" }, text: row.term }),
        el("td", { text: row.plan }),
      ]);
    });

    const shell = el("div", { className: "research-shell" }, [
      el("div", {}, [
        el("h3", { className: "research-title", text: rp.title }),
        el(
          "div",
          { className: "tag-row research-keywords" },
          rp.keywords.map(function (kw) {
            return el("span", { className: "tag tag-accent", text: kw });
          })
        ),
      ]),
      el("p", { className: "research-motivation", text: rp.motivation }),
      el("div", {}, [
        el("h4", { className: "research-subhead", text: cfg.questionsTitle }),
        el(
          "ol",
          { className: "research-q-list" },
          rp.questions.map(function (q, idx) {
            return el("li", { className: "research-q-item" }, [
              el("span", { className: "research-q-num", text: "0" + (idx + 1) }),
              el("span", { text: q }),
            ]);
          })
        ),
      ]),
      el("div", {}, [
        el("h4", { className: "research-subhead", text: cfg.methodsTitle }),
        el(
          "div",
          { className: "methods-grid" },
          rp.methods.map(function (m) {
            return el("div", { className: "method-card" }, [
              el("div", { className: "method-step", text: m.step }),
              el("div", { className: "method-title", text: m.title }),
              el("p", { className: "method-detail", text: m.detail }),
            ]);
          })
        ),
      ]),
      el("div", {}, [
        el("h4", { className: "research-subhead", text: cfg.outlineTitle }),
        el(
          "div",
          { className: "outline-flow" },
          rp.outline.map(function (ch) {
            return el("span", { className: "outline-pill", text: ch });
          })
        ),
      ]),
      el("div", {}, [
        el("h4", { className: "research-subhead", text: cfg.scheduleTitle }),
        el("table", { className: "schedule-table" }, [
          el("tbody", {}, scheduleRows),
        ]),
      ]),
      el("div", {}, [
        el("h4", { className: "research-subhead", text: cfg.referencesTitle }),
        refToggle,
        refList,
      ]),
    ]);

    section.appendChild(
      el("div", { className: "container" }, [
        buildSectionHead(cfg, "heading-research"),
        shell,
      ])
    );
  }

  function renderExperience(data) {
    const section = document.getElementById("experience");
    const cfg = data.ui.sections.experience;

    const recentExps = data.experiences.filter(function (e) {
      return e.tier === "recent";
    });
    const archiveExps = data.experiences.filter(function (e) {
      return e.tier === "archive";
    });

    const recentStack = el(
      "div",
      { className: "exp-stack" },
      recentExps.map(function (exp) {
        return el("article", { className: "exp-card" }, [
          el("div", { className: "exp-head" }, [
            el("span", { className: "tag tag-accent", text: exp.categoryLabel }),
            el("span", { className: "exp-period", text: exp.period }),
          ]),
          el("h3", { className: "exp-title", text: exp.title }),
          el("div", { className: "exp-org", text: exp.org + "｜" + exp.role }),
          el(
            "ul",
            { className: "bullet-list" },
            (exp.bullets || []).map(function (b) {
              return el("li", { text: b });
            })
          ),
        ]);
      })
    );

    let archiveOpen = false;
    const archiveList = el(
      "div",
      { className: "archive-list", attrs: { hidden: "" } },
      archiveExps.map(function (exp) {
        return el("article", { className: "archive-item" }, [
          el("div", { className: "exp-head" }, [
            el("span", { className: "tag", text: exp.categoryLabel }),
            el("span", { className: "exp-period", text: exp.period }),
          ]),
          el("h4", { className: "exp-title", text: exp.title }),
          el("p", { className: "archive-summary", text: exp.summary }),
          exp.href
            ? createSafeLink(exp.href, {
                className: "inline-link",
                text: cfg.linkText + " ↗",
                external: true,
              })
            : null,
        ]);
      })
    );

    const archiveToggle = el(
      "button",
      {
        type: "button",
        className: "archive-toggle",
        attrs: { "aria-expanded": "false" },
      },
      [
        el("span", {
          text: cfg.archiveToggleOpen + "（" + archiveExps.length + " 筆）",
        }),
        el("span", { text: "+" }),
      ]
    );

    archiveToggle.addEventListener("click", function () {
      archiveOpen = !archiveOpen;
      if (archiveOpen) {
        archiveList.removeAttribute("hidden");
        archiveToggle.firstChild.textContent = cfg.archiveToggleClose;
        archiveToggle.lastChild.textContent = "−";
      } else {
        archiveList.setAttribute("hidden", "");
        archiveToggle.firstChild.textContent =
          cfg.archiveToggleOpen + "（" + archiveExps.length + " 筆）";
        archiveToggle.lastChild.textContent = "+";
      }
      archiveToggle.setAttribute("aria-expanded", String(archiveOpen));
    });

    const leftCol = el("div", {}, [
      el("h3", { className: "sub-block-title", text: cfg.recentTitle }),
      recentStack,
      el("div", { className: "archive-box" }, [archiveToggle, archiveList]),
    ]);

    const eduCard = el("div", { className: "panel-card" }, [
      el("h3", { className: "sub-block-title", text: cfg.eduTitle }),
      el(
        "div",
        {},
        data.education.map(function (ed) {
          return el("div", { className: "edu-item" }, [
            el("div", { className: "exp-period", text: ed.period }),
            el("div", { className: "edu-school", text: ed.school }),
            el("div", { className: "edu-detail", text: ed.detail }),
          ]);
        })
      ),
    ]);

    const certCard = el("div", { className: "panel-card" }, [
      el("h3", { className: "sub-block-title", text: cfg.certTitle }),
      el(
        "div",
        {},
        data.certificates.map(function (c) {
          return el("div", { className: "cert-item" }, [
            el("div", { className: "exp-period", text: c.period }),
            el("div", { className: "cert-title", text: c.title }),
            el("div", { className: "cert-issuer", text: c.issuer }),
          ]);
        })
      ),
    ]);

    const awardsCard = el("div", { className: "panel-card" }, [
      el("h3", { className: "sub-block-title", text: cfg.awardsTitle }),
      el(
        "div",
        { className: "awards-list" },
        data.awards.map(function (aw) {
          return el("div", { className: "award-row" }, [
            el("span", { className: "award-year", text: aw.year }),
            el("span", { text: aw.event }),
            el("span", {
              className: aw.highlight
                ? "award-result is-highlight"
                : "award-result",
              text: aw.result,
            }),
          ]);
        })
      ),
    ]);

    const skillChildren = [
      el("h3", { className: "sub-block-title", text: cfg.skillsTitle }),
    ];
    data.skillGroups.forEach(function (grp) {
      skillChildren.push(
        el("div", {
          className: "skill-group-title",
          text: grp.code + " · " + grp.title,
        })
      );
      grp.items.forEach(function (sk) {
        skillChildren.push(
          el("div", { className: "skill-item" }, [
            el("div", { className: "skill-name", text: sk.name }),
            el("div", { className: "skill-proof", text: sk.proof }),
          ])
        );
      });
    });
    const skillsCard = el("div", { className: "panel-card" }, skillChildren);

    const rightCol = el("div", { className: "side-stack" }, [
      eduCard,
      awardsCard,
      certCard,
      skillsCard,
    ]);

    section.appendChild(
      el("div", { className: "container" }, [
        buildSectionHead(cfg, "heading-experience"),
        el("div", { className: "exp-layout" }, [leftCol, rightCol]),
      ])
    );
  }

  function renderVideos(data) {
    const section = document.getElementById("videos");
    const cfg = data.ui.sections.videos;
    const fv = data.featuredVideo;

    const featuredCard = fv
      ? el("div", { className: "featured-video-card" }, [
          el("div", {}, [
            el(
              "div",
              { className: "fv-meta" },
              [
                el("span", { className: "tag tag-accent", text: fv.badge }),
                el("span", { className: "tag", text: fv.year }),
              ].concat(
                fv.tags.map(function (tag) {
                  return el("span", { className: "tag", text: tag });
                })
              )
            ),
            el("h3", { className: "fv-title", text: fv.title }),
            el("p", { className: "fv-desc", text: fv.description }),
            el("div", { className: "fv-url", text: fv.shortUrl }),
          ]),
          el("div", { className: "fv-cta-wrap" }, [
            createSafeLink(fv.href, {
              className: "btn btn-primary",
              text: cfg.featuredCtaLabel + " ↗",
              external: true,
            }),
          ]),
        ])
      : null;

    const grid = el(
      "div",
      { className: "videos-grid" },
      data.videos.map(function (v) {
        return createSafeLink(
          v.href,
          { className: "video-card", external: true },
          [
            el("div", {}, [
              el("div", { className: "video-meta" }, [
                el("span", { text: v.year }),
                el("span", { text: v.type }),
              ]),
              el("h3", { className: "video-title", text: v.title }),
            ]),
            el("span", { className: "video-cta", text: cfg.watchLabel + " ↗" }),
          ]
        );
      })
    );

    section.appendChild(
      el("div", { className: "container" }, [
        buildSectionHead(cfg, "heading-videos"),
        featuredCard,
        grid,
      ])
    );
  }

  function renderFooter(data) {
    const footer = document.getElementById("site-footer");
    footer.appendChild(
      el("div", { className: "container footer-inner" }, [
        el("div", {}, [
          el("div", { text: data.ui.footer.note }),
          el("div", { className: "footer-copy", text: data.ui.footer.copyright }),
        ]),
        createSafeLink("#main-content", {
          className: "btn back-to-top",
          text: data.ui.footer.backToTop + " ↑",
        }),
      ])
    );
  }

  /* ==========================================================================
     Bootstrap
     ========================================================================== */

  function init() {
    const data = window.RESUME_DATA;
    if (!data) return;

    document.title = data.meta.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", data.meta.description);

    renderHeader(data);
    renderHero(data);
    renderApplicationFocus(data);
    renderHighlights(data);
    renderProgramFit(data);
    renderCases(data);
    renderRepertoire(data);
    renderResearch(data);
    renderExperience(data);
    renderVideos(data);
    renderFooter(data);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
