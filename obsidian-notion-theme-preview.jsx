import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  FileText,
  Search,
  Moon,
  Sun,
  GitBranch,
  X,
  Plus,
  Folder,
  Link2,
  Tag,
  List,
  Check,
} from "lucide-react";

const css = `
.obs{
  --font-ui: Inter, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-mono: "SF Mono", SFMono-Regular, ui-monospace, Menlo, Consolas, "Courier New", monospace;
  --bg: #ffffff;
  --bg-side: #f7f7f5;
  --bg-hover: rgba(55,53,47,.06);
  --bg-select: rgba(55,53,47,.09);
  --text: #37352f;
  --text-muted: #91908c;
  --border: rgba(55,53,47,.09);
  --code-bg: rgba(135,131,120,.15);
  --code-text: #eb5757;
  --codeblock-bg: #f7f6f3;
  --callout-pink: #f9eaf1;
  --callout-cream: #faf3e0;
  --accent: #b0467f;
  --link: #2f6fab;
  --tab-active: #ffffff;
  --radius: 6px;
  --table-border: rgba(55,53,47,.16);
  --table-head: #f7f6f3;
  --table-hover: rgba(55,53,47,.03);
  --mark: rgba(255,212,102,.45);
  font-family: var(--font-ui);
  color: var(--text);
  background: var(--bg);
}
.obs[data-theme="dark"]{
  --bg: #191919;
  --bg-side: #202020;
  --bg-hover: rgba(255,255,255,.055);
  --bg-select: rgba(255,255,255,.09);
  --text: #e6e6e4;
  --text-muted: #7d7d7b;
  --border: rgba(255,255,255,.09);
  --code-bg: rgba(255,255,255,.1);
  --code-text: #ff8f8f;
  --codeblock-bg: #202020;
  --callout-pink: #3a2631;
  --callout-cream: #38332a;
  --accent: #e08ab8;
  --link: #6aa9e0;
  --tab-active: #191919;
  --table-border: rgba(255,255,255,.14);
  --table-head: #202020;
  --table-hover: rgba(255,255,255,.03);
  --mark: rgba(255,200,60,.25);
}
.obs *{box-sizing:border-box}
.obs .win{position:relative;display:flex;height:720px;border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--bg)}

/* ribbon */
.obs .ribbon{width:44px;background:var(--bg-side);border-right:1px solid var(--border);display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 0}
.obs .ribbon button{all:unset;width:30px;height:30px;display:grid;place-items:center;border-radius:var(--radius);color:var(--text-muted);cursor:pointer}
.obs .ribbon button:hover{background:var(--bg-hover);color:var(--text)}

/* sidebar */
.obs .side{width:250px;background:var(--bg-side);border-right:1px solid var(--border);display:flex;flex-direction:column;padding:10px 8px;overflow:auto}
.obs .search{display:flex;align-items:center;gap:8px;padding:6px 10px;margin-bottom:10px;border-radius:var(--radius);color:var(--text-muted);font-size:13.5px;background:var(--bg-hover)}
.obs .tree-row{display:flex;align-items:center;gap:6px;height:28px;padding:0 8px;border-radius:var(--radius);font-size:14px;color:var(--text);opacity:.82;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.obs .tree-row:hover{background:var(--bg-hover);opacity:1}
.obs .tree-row.active{background:var(--bg-select);opacity:1;font-weight:500}
.obs .tree-row svg{flex:none;color:var(--text-muted)}
.obs .tree-row span{overflow:hidden;text-overflow:ellipsis}

/* main */
.obs .main{flex:1;min-width:0;display:flex;flex-direction:column;background:var(--bg)}
.obs .tabs{display:flex;align-items:center;gap:2px;height:40px;padding:0 8px;background:var(--bg-side);border-bottom:1px solid var(--border)}
.obs .tab{display:flex;align-items:center;gap:8px;height:28px;padding:0 10px;border-radius:var(--radius);font-size:13px;color:var(--text-muted);max-width:190px;cursor:pointer}
.obs .tab span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.obs .tab:hover{background:var(--bg-hover)}
.obs .tab.active{background:var(--tab-active);color:var(--text);box-shadow:0 0 0 1px var(--border)}
.obs .crumbs{display:flex;align-items:center;gap:6px;height:36px;padding:0 20px;font-size:13px;color:var(--text-muted)}
.obs .crumbs b{font-weight:500;color:var(--text)}
.obs .scroll{flex:1;overflow:auto;padding:36px 48px 80px}
.obs .page{margin:0 auto;max-width:var(--content-w,720px);font-size:var(--base-size,16px);line-height:var(--lh,1.65)}

/* typography */
.obs .page h1{font-size:2.5em;line-height:1.15;font-weight:700;letter-spacing:-.02em;margin:0 0 .6em}
.obs .page h2{font-size:1.5em;line-height:1.3;font-weight:600;letter-spacing:-.01em;margin:var(--h-above,1.6em) 0 var(--h-below,.35em)}
.obs .page p{margin:0 0 .6em}
.obs .page code{font-family:var(--font-mono);font-size:.85em;background:var(--code-bg);color:var(--code-text);padding:.15em .4em;border-radius:4px}
.obs .page pre{background:var(--codeblock-bg);border-radius:var(--radius);padding:16px 20px;overflow:auto;margin:.8em 0;font-size:.85em;line-height:1.6;border:1px solid var(--border)}
.obs .page pre code{background:none;color:var(--text);padding:0;font-size:1em}
.obs .page ol{margin:.4em 0 .6em;padding-left:1.4em}
.obs .page ol li::marker{color:var(--accent)}
.obs .page a{color:var(--link);text-decoration:underline;text-underline-offset:2px;text-decoration-color:rgba(47,111,171,.4)}

/* callouts */
.obs .callouts{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:0 0 1.4em}
.obs .callout{border-radius:10px;padding:16px 18px;display:flex;gap:12px;font-size:.95em;line-height:1.55}
.obs .callout.pink{background:var(--callout-pink)}
.obs .callout.cream{background:var(--callout-cream)}
.obs .callout .ico{font-size:1.2em;line-height:1.4}
.obs .callout strong{display:block;font-weight:600;margin-bottom:.35em}
.obs .callout ul{margin:0;padding:0;list-style:none}
.obs .callout li{margin:0 0 .35em}

/* right panel */
.obs .right{width:240px;background:var(--bg-side);border-left:1px solid var(--border);padding:10px 12px;display:flex;flex-direction:column;gap:12px;font-size:13px}
.obs .right .icons{display:flex;gap:2px}
.obs .right .icons button{all:unset;width:28px;height:28px;display:grid;place-items:center;border-radius:var(--radius);color:var(--text-muted);cursor:pointer}
.obs .right .icons button:hover{background:var(--bg-hover);color:var(--text)}
.obs .right .icons button.on{background:var(--bg-select);color:var(--text)}
.obs .right .input{display:flex;align-items:center;justify-content:space-between;padding:7px 10px;border-radius:var(--radius);border:1px solid var(--border);background:var(--bg);color:var(--text)}
.obs .right .row{display:flex;justify-content:space-between;color:var(--text-muted);padding:4px 6px;border-radius:var(--radius)}
.obs .right .row:hover{background:var(--bg-hover)}

/* properties */
.obs .props{margin:0 0 1.4em;font-size:.85em;line-height:1.4}
.obs .prop{display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:var(--radius)}
.obs .prop:hover{background:var(--bg-hover)}
.obs .prop .k{width:130px;flex:none;color:var(--text-muted)}
.obs .chip{display:inline-block;padding:1px 8px;margin-right:4px;border-radius:4px;background:var(--code-bg);font-size:.95em}

/* lists */
.obs .page ul{list-style:none;padding-left:1.4em;margin:.3em 0 .6em}
.obs .page ul li{position:relative;margin:.15em 0}
.obs .page ul li::before{content:"•";position:absolute;left:-1.1em;color:var(--text-muted)}
.obs .page ul ul li::before{content:"◦"}
.obs .page ul ul ul li::before{content:"▪"}
.obs .page ul ul{margin:.15em 0}

/* tasks */
.obs .task{display:flex;align-items:flex-start;gap:8px;margin:.2em 0}
.obs .task .box{width:16px;height:16px;flex:none;margin-top:.32em;border:1.5px solid var(--text-muted);border-radius:4px;display:grid;place-items:center;color:#fff}
.obs .task .box.on{background:var(--accent);border-color:var(--accent)}
.obs .task.done span{color:var(--text-muted);text-decoration:line-through}

/* inline bits */
.obs .page strong{font-weight:600}
.obs .page mark{background:var(--mark);color:inherit;padding:0 .2em;border-radius:3px}
.obs .page kbd{font-family:var(--font-mono);font-size:.8em;padding:.1em .45em;border:1px solid var(--border);border-bottom-width:2px;background:var(--bg-side);border-radius:4px}
.obs .page blockquote{margin:.8em 0;padding:.1em 0 .1em 14px;border-left:3px solid var(--table-border);color:var(--text-muted)}
.obs .page hr{border:0;border-top:1px solid var(--border);margin:1.6em 0}

/* tables */
.obs .tablewrap{overflow-x:auto;margin:.8em 0}
.obs .page table{border-collapse:collapse;width:100%;font-size:.95em;line-height:1.5}
.obs .page th,.obs .page td{border:1px solid var(--table-border);padding:7px 10px;vertical-align:top;text-align:left}
.obs .page th{background:var(--table-head);font-weight:600}
.obs .page tbody tr:hover td{background:var(--table-hover)}
.obs .page td.c,.obs .page th.c{text-align:center}
.obs .page td.r,.obs .page th.r{text-align:right}
.obs .page table.wide{width:max-content;min-width:100%}
.obs .page table.wide th,.obs .page table.wide td{white-space:nowrap}
.obs .page table.db th,.obs .page table.db td{border-left:0;border-right:0;border-top:0}
.obs .page table.db th{background:transparent;color:var(--text-muted);font-size:13px;font-weight:500}
.obs .page .h3like{font-size:1.15em;font-weight:600;margin:1.2em 0 .3em}

/* command palette */
.obs .pal-bg{position:absolute;inset:0;z-index:10;background:rgba(0,0,0,.22);display:flex;justify-content:center;padding-top:70px}
.obs .pal{width:560px;max-width:92%;height:fit-content;background:var(--bg);border:1px solid var(--border);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.08),0 24px 60px rgba(0,0,0,.12);overflow:hidden}
.obs[data-theme="dark"] .pal{box-shadow:0 8px 24px rgba(0,0,0,.4)}
.obs .pal-in{padding:14px 18px;font-size:16px;border-bottom:1px solid var(--border);color:var(--text)}
.obs .pal-in i{color:var(--text-faint,#b5b4b0);font-style:normal}
.obs .pal-list{padding:6px}
.obs .pal-row{display:flex;align-items:center;justify-content:space-between;height:36px;padding:0 12px;border-radius:var(--radius);font-size:14px}
.obs .pal-row.sel{background:var(--bg-select)}
.obs .pal-row kbd{font-family:var(--font-mono);font-size:.78em;padding:.1em .45em;border:1px solid var(--border);border-radius:4px;background:var(--bg-side);color:var(--text-muted)}

/* status bar */
.obs .status{display:flex;justify-content:flex-end;gap:14px;padding:5px 14px;font-size:12px;color:var(--text-muted);border-top:1px solid var(--border);background:var(--bg)}

/* controls */
.ctrl{display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin-bottom:14px;font-family:Inter,-apple-system,"Segoe UI",sans-serif;font-size:13px}
.ctrl label{display:flex;align-items:center;gap:8px}
.ctrl input[type=range]{width:110px}
.ctrl button{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:6px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;cursor:pointer;font:inherit}
`;

const tree = [
  { name: "Draft", depth: 0, folder: true, open: true },
  { name: "Create private repo", depth: 1 },
  { name: "Database", depth: 1 },
  { name: "Delete history of the git", depth: 1 },
  { name: "Examples", depth: 0, folder: true, open: true },
  { name: "github", depth: 1, folder: true, open: true },
  { name: "A CI workflow for a Node project", depth: 2, active: true },
  { name: "A deployment with environment approvals", depth: 2 },
  { name: "A matrix build across versions", depth: 2 },
  { name: "A reusable workflow called from two repos", depth: 2 },
  { name: "Caching dependencies and measuring", depth: 2 },
  { name: "Choosing a version number for a release", depth: 2 },
  { name: "Choosing merge, squash or rebase", depth: 2 },
  { name: "Configuring Dependabot with groups", depth: 2 },
  { name: "Least-privilege permissions", depth: 2 },
  { name: "Listing stale pull requests with gh", depth: 2 },
  { name: "pcb", depth: 1, folder: true, open: false },
];

export default function ObsidianNotionPreview() {
  const [dark, setDark] = useState(false);
  const [dbTable, setDbTable] = useState(false);
  const [palette, setPalette] = useState(false);
  const [width, setWidth] = useState(720);
  const [size, setSize] = useState(16);
  const [lh, setLh] = useState(1.65);
  const [hAbove, setHAbove] = useState(1.6);
  const [hBelow, setHBelow] = useState(0.35);

  const vars = {
    "--content-w": `${width}px`,
    "--base-size": `${size}px`,
    "--lh": lh,
    "--h-above": `${hAbove}em`,
    "--h-below": `${hBelow}em`,
  };

  return (
    <div style={{ padding: 16, background: dark ? "#0d0d0d" : "#ececea", minHeight: "100vh", color: dark ? "#eee" : "#222" }}>
      <style>{css}</style>

      <div className="ctrl">
        <button onClick={() => setDark(!dark)}>
          {dark ? <Sun size={14} /> : <Moon size={14} />} {dark ? "Light" : "Dark"} mode
        </button>
        <button onClick={() => setDbTable(!dbTable)}>Table style: {dbTable ? "Database" : "Simple"}</button>
        <button onClick={() => setPalette(!palette)}>{palette ? "Close" : "Open"} command palette</button>
        <label>
          Content width {width}px
          <input type="range" min="560" max="960" step="20" value={width} onChange={(e) => setWidth(+e.target.value)} />
        </label>
        <label>
          Font size {size}px
          <input type="range" min="14" max="19" step="1" value={size} onChange={(e) => setSize(+e.target.value)} />
        </label>
        <label>
          Line height {lh}
          <input type="range" min="1.4" max="1.9" step="0.05" value={lh} onChange={(e) => setLh(+e.target.value)} />
        </label>
        <label>
          Space above headings {hAbove}em
          <input type="range" min="0.8" max="2.4" step="0.1" value={hAbove} onChange={(e) => setHAbove(+e.target.value)} />
        </label>
        <label>
          Heading to body {hBelow}em
          <input type="range" min="0.1" max="0.9" step="0.05" value={hBelow} onChange={(e) => setHBelow(+e.target.value)} />
        </label>
      </div>

      <div className="obs" data-theme={dark ? "dark" : "light"} style={vars}>
        <div className="win">
          {palette && (
            <div className="pal-bg" onClick={() => setPalette(false)}>
              <div className="pal" onClick={(e) => e.stopPropagation()}>
                <div className="pal-in">Open <i>a note, or type a command…</i></div>
                <div className="pal-list">
                  <div className="pal-row sel"><span>Git: Commit all changes</span><kbd>⌘ ⇧ G</kbd></div>
                  <div className="pal-row"><span>Create new note</span><kbd>⌘ N</kbd></div>
                  <div className="pal-row"><span>Toggle reading view</span><kbd>⌘ E</kbd></div>
                  <div className="pal-row"><span>Open quick switcher</span><kbd>⌘ O</kbd></div>
                  <div className="pal-row"><span>Insert table</span></div>
                </div>
              </div>
            </div>
          )}

          {/* ribbon */}
          <div className="ribbon">
            <button title="Files"><Folder size={16} /></button>
            <button title="Search"><Search size={16} /></button>
            <button title="Links"><Link2 size={16} /></button>
            <button title="Tags"><Tag size={16} /></button>
          </div>

          {/* sidebar */}
          <aside className="side">
            <div className="search"><Search size={14} /> Search</div>
            {tree.map((n, i) => (
              <div
                key={i}
                className={"tree-row" + (n.active ? " active" : "")}
                style={{ paddingLeft: 8 + n.depth * 16 }}
              >
                {n.folder ? (
                  n.open ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                ) : (
                  <FileText size={14} />
                )}
                <span>{n.name}</span>
              </div>
            ))}
          </aside>

          {/* main */}
          <div className="main">
            <div className="tabs">
              <div className="tab active"><span>A CI workflow for a Node project</span><X size={12} /></div>
              <div className="tab"><span>Branches in practice</span></div>
              <div className="tab"><span>Creating and cloning a repository</span></div>
              <div className="tab" style={{ padding: "0 6px" }}><Plus size={14} /></div>
            </div>
            <div className="crumbs">
              Examples <ChevronRight size={12} /> github <ChevronRight size={12} /> <b>A CI workflow for a Node project</b>
            </div>

            <div className="scroll">
              <div className="page">
                <h1>A CI workflow for a Node project</h1>

                <div className="props">
                  <div className="prop"><span className="k">tags</span><span><span className="chip">github</span><span className="chip">ci</span><span className="chip">node</span></span></div>
                  <div className="prop"><span className="k">created</span><span>6 Nov 2026</span></div>
                  <div className="prop"><span className="k">status</span><span><span className="chip">draft</span></span></div>
                </div>

                <div className="callouts">
                  <div className="callout pink">
                    <div className="ico">🌸</div>
                    <div>
                      <strong>Keep the setup small.</strong>
                      One workflow, one job, and a lock file you can trust. Add more only when you need it.
                    </div>
                  </div>
                  <div className="callout cream">
                    <div className="ico">☀️</div>
                    <div>
                      <strong>Your CI rhythm</strong>
                      <ul>
                        <li>📅 Run on every pull request.</li>
                        <li>🧪 Lint first, then test.</li>
                        <li>🌿 Keep the Node version pinned.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <h2>Problem</h2>
                <p>
                  Write a first workflow that installs dependencies, lints and tests a small Node project on every
                  pull request to <code>main</code>.
                </p>

                <h2>Given</h2>
                <p>
                  The project has <code>package.json</code> with <code>lint</code> and <code>test</code> scripts and a
                  lock file. Node 20 is the supported version.
                </p>

                <h2>Solution</h2>
                <ol>
                  <li>Create <code>.github/workflows/ci.yml</code>:</li>
                </ol>
                <pre><code>{`name: CI
on:
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test`}</code></pre>
                <p>
                  Open a pull request and check the <a href="#">Actions</a> tab to see the run.
                </p>

                <hr />

                <h2>Checklist</h2>
                <ul>
                  <li>Pin the Node version
                    <ul>
                      <li>Use <code>setup-node</code>
                        <ul><li>Enable <code>cache: npm</code></li></ul>
                      </li>
                    </ul>
                  </li>
                  <li>Run <mark>lint before tests</mark></li>
                </ul>
                <div className="task done"><div className="box on"><Check size={11} strokeWidth={3} /></div><span>Create the workflow file</span></div>
                <div className="task done"><div className="box on"><Check size={11} strokeWidth={3} /></div><span>Add the lint step</span></div>
                <div className="task"><div className="box" /><span>Protect <code>main</code> with required checks</span></div>
                <blockquote>Keep workflows small. Press <kbd>⌘</kbd> <kbd>K</kbd> to jump to any note.</blockquote>

                <h2>Tables</h2>
                <p>Switch between the simple and database look with the button above.</p>
                <div className="tablewrap">
                  <table className={dbTable ? "db" : ""}>
                    <thead>
                      <tr><th>Step</th><th className="c">Tool</th><th className="r">Time</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>Install</td><td className="c"><code>npm ci</code></td><td className="r">42s</td></tr>
                      <tr><td><strong>Lint</strong></td><td className="c"><a href="#">ESLint</a></td><td className="r">8s</td></tr>
                      <tr><td><mark>Test</mark></td><td className="c"><code>npm test</code></td><td className="r">1m 12s</td></tr>
                      <tr><td>Deploy</td><td className="c">GitHub Actions</td><td className="r">30s</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className="h3like">A wide table scrolls inside its own container</div>
                <div className="tablewrap">
                  <table className={"wide" + (dbTable ? " db" : "")}>
                    <thead>
                      <tr>
                        <th>Job</th><th>Node 18</th><th>Node 20</th><th>Node 22</th><th>Ubuntu</th><th>macOS</th><th>Windows</th><th>Cache</th><th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>build</td><td>pass</td><td>pass</td><td>pass</td><td>yes</td><td>yes</td><td>yes</td><td>npm</td><td>Fastest on Ubuntu</td></tr>
                      <tr><td>test</td><td>pass</td><td>pass</td><td>fail</td><td>yes</td><td>yes</td><td>no</td><td>npm</td><td>Investigate Node 22</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="status">
              <span>3 backlinks</span>
              <span>174 words</span>
              <span>1,122 characters</span>
              <span>Git: no changes to commit</span>
            </div>
          </div>

          {/* right panel */}
          <aside className="right">
            <div className="icons">
              <button><Link2 size={15} /></button>
              <button><Tag size={15} /></button>
              <button><List size={15} /></button>
              <button className="on"><GitBranch size={15} /></button>
            </div>
            <div className="input">vault backup: {"{{date}}"} <X size={13} /></div>
            <div>
              <div className="row"><span>Staged changes</span><span>0</span></div>
              <div className="row"><span>Changes</span><span>0</span></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
