"use client";

import { useMemo, useState } from "react";

type Alert = {
  id: string;
  region: string;
  title: string;
  detail: string;
  confidence: number;
  severity: "critical" | "high" | "watch";
  sensors: string;
  position: { left: string; top: string };
};

const alerts: Alert[] = [
  {
    id: "PE-042",
    region: "North Ridge",
    title: "Zero-day drying pattern",
    detail: "Canopy moisture is falling 3.8× faster than the seasonal baseline.",
    confidence: 87,
    severity: "critical",
    sensors: "Thermal · multispectral · soil",
    position: { left: "68%", top: "31%" },
  },
  {
    id: "PE-039",
    region: "Transmission Corridor",
    title: "Equipment heat disagreement",
    detail: "Local thermal data conflicts with the latest infrastructure inspection.",
    confidence: 72,
    severity: "high",
    sensors: "Utility · drone · weather",
    position: { left: "43%", top: "58%" },
  },
  {
    id: "PE-036",
    region: "Peat Basin",
    title: "Subsurface heat persistence",
    detail: "Low-level heating has continued through two nighttime cooling cycles.",
    confidence: 64,
    severity: "watch",
    sensors: "Ground · radar · satellite",
    position: { left: "78%", top: "70%" },
  },
];

const protocol = [
  "Detect deviation",
  "Corroborate sensors",
  "Quarantine uncertainty",
  "Retask field assets",
  "Simulate consequences",
  "Human review",
];

export default function Home() {
  const [selectedId, setSelectedId] = useState(alerts[0].id);
  const [activeView, setActiveView] = useState<"intelligence" | "federation">("intelligence");
  const [protocolStep, setProtocolStep] = useState(2);
  const selected = useMemo(
    () => alerts.find((alert) => alert.id === selectedId) ?? alerts[0],
    [selectedId],
  );

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Planetary Sentinel home">
          <span className="brand-mark" aria-hidden="true">PS</span>
          <span>
            <strong>PLANETARY SENTINEL</strong>
            <small>Federated environmental intelligence</small>
          </span>
        </a>
        <nav className="view-switcher" aria-label="Dashboard view">
          <button className={activeView === "intelligence" ? "active" : ""} onClick={() => setActiveView("intelligence")}>Intelligence</button>
          <button className={activeView === "federation" ? "active" : ""} onClick={() => setActiveView("federation")}>Federation</button>
        </nav>
        <div className="network-status"><span /> Network operational</div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span>ZERO-DAY EARLY WARNING</span><b>LIVE PROTOTYPE</b></div>
          <h1>See the threat<br />before it has a name.</h1>
          <p>Federated AI detects emerging environmental risk across regions while sensitive raw data stays under local control.</p>
          <div className="hero-actions">
            <a href="#operations" className="primary-action">Open operations view <span>→</span></a>
            <a href="#architecture" className="text-action">Explore the federation</a>
          </div>
        </div>
        <div className="hero-metrics" aria-label="Network summary">
          <div><span>Regional nodes</span><strong>12</strong><small>11 synchronized</small></div>
          <div><span>Trusted sensors</span><strong>1,847</strong><small>96.4% confidence</small></div>
          <div><span>Active anomalies</span><strong className="amber">03</strong><small>1 needs review</small></div>
          <div><span>Raw data shared</span><strong>0%</strong><small>Sanitized artifacts only</small></div>
        </div>
      </section>

      {activeView === "intelligence" ? (
        <section className="operations" id="operations">
          <div className="section-heading">
            <div><span className="section-kicker">OPERATIONS / LIVE REGION</span><h2>Environmental risk picture</h2></div>
            <div className="timestamp">SIMULATION · 14:32:08 UTC</div>
          </div>

          <div className="operations-grid">
            <div className="map-panel">
              <div className="map-toolbar">
                <span>Pacific Northwest · Regional Node 04</span>
                <div><button className="selected">Risk</button><button>Fuel</button><button>Trust</button></div>
              </div>
              <div className="terrain-map" aria-label="Interactive simulated environmental risk map">
                <div className="topography topo-one" /><div className="topography topo-two" /><div className="risk-corridor" />
                <div className="map-label label-one">NORTH RIDGE</div><div className="map-label label-two">PEAT BASIN</div>
                {alerts.map((alert) => (
                  <button
                    key={alert.id}
                    className={`map-marker ${alert.severity} ${selectedId === alert.id ? "selected-marker" : ""}`}
                    style={alert.position}
                    onClick={() => setSelectedId(alert.id)}
                    aria-label={`${alert.region}: ${alert.title}`}
                  ><span /><b>{alert.confidence}</b></button>
                ))}
                <div className="map-legend"><span><i className="legend-dot critical-dot" /> Critical</span><span><i className="legend-dot high-dot" /> High</span><span><i className="legend-dot watch-dot" /> Watch</span></div>
              </div>
              <div className="map-footer">
                <span>Satellite pass 4m ago</span><span>Weather updated 38s ago</span><span>Digital twin drift +12.6%</span>
              </div>
            </div>

            <aside className="alert-panel">
              <div className="panel-label"><span>SELECTED ANOMALY</span><b className={selected.severity}>{selected.severity}</b></div>
              <div className="alert-id">{selected.id}</div>
              <h3>{selected.title}</h3>
              <p>{selected.detail}</p>
              <dl>
                <div><dt>Region</dt><dd>{selected.region}</dd></div>
                <div><dt>Confidence</dt><dd>{selected.confidence}%</dd></div>
                <div><dt>Detected by</dt><dd>{selected.sensors}</dd></div>
                <div><dt>Alternative</dt><dd>Calibration drift remains possible</dd></div>
              </dl>
              <div className="confidence-track"><span style={{ width: `${selected.confidence}%` }} /></div>
              <div className="recommended-action"><span>RECOMMENDED VERIFICATION</span><strong>Retask thermal drone D-17</strong><small>Human approval required before launch</small></div>
              <button className="review-button" onClick={() => setProtocolStep((step) => Math.min(step + 1, protocol.length - 1))}>Advance verification <span>→</span></button>
            </aside>
          </div>

          <div className="lower-grid">
            <div className="protocol-panel">
              <div className="mini-heading"><div><span>ZERO-DAY PROTOCOL</span><h3>Evidence before escalation</h3></div><b>Step {protocolStep + 1} of {protocol.length}</b></div>
              <div className="protocol-flow">
                {protocol.map((step, index) => <div key={step} className={index < protocolStep ? "done" : index === protocolStep ? "current" : ""}><i>{index < protocolStep ? "✓" : index + 1}</i><span>{step}</span></div>)}
              </div>
            </div>
            <div className="trust-panel">
              <div className="mini-heading"><div><span>SENSOR TRUST</span><h3>Independent corroboration</h3></div><b>Healthy</b></div>
              <div className="trust-row"><span>Satellite constellation</span><i><b style={{ width: "98%" }} /></i><strong>98</strong></div>
              <div className="trust-row"><span>Regional weather mesh</span><i><b style={{ width: "94%" }} /></i><strong>94</strong></div>
              <div className="trust-row"><span>Utility thermal feeds</span><i><b className="warning" style={{ width: "71%" }} /></i><strong>71</strong></div>
            </div>
          </div>
        </section>
      ) : (
        <section className="federation-view" id="architecture">
          <div className="section-heading"><div><span className="section-kicker">FEDERATED ARCHITECTURE</span><h2>Shared learning. Local control.</h2></div><div className="timestamp">12 NODES · 4 JURISDICTIONS</div></div>
          <div className="federation-stage">
            <div className="global-core"><span>GLOBAL COGNITION</span><strong>Consensus model</strong><small>Version 24.7</small></div>
            {[
              ["Indigenous lands", "Local imagery protected", "node-a"],
              ["State forestry", "Risk artifacts shared", "node-b"],
              ["Utility corridor", "Infrastructure redacted", "node-c"],
              ["Research network", "Model updates verified", "node-d"],
            ].map(([title, detail, cls]) => <div className={`regional-node ${cls}`} key={title}><i /><span>REGIONAL NODE</span><strong>{title}</strong><small>{detail}</small></div>)}
            <div className="exchange-line line-a" /><div className="exchange-line line-b" /><div className="exchange-line line-c" /><div className="exchange-line line-d" />
          </div>
          <div className="privacy-grid">
            <article><span>01</span><h3>Raw data stays local</h3><p>High-resolution imagery, infrastructure locations, personal information and proprietary models remain with their owners.</p></article>
            <article><span>02</span><h3>Updates earn trust</h3><p>Every model contribution is signed, scored, checked for poisoning and approved through versioned consensus.</p></article>
            <article><span>03</span><h3>Failure stays contained</h3><p>Compromised nodes can be isolated without shutting down the network or corrupting the global model.</p></article>
          </div>
        </section>
      )}

      <section className="principle-strip" id="architecture">
        <p>Planetary Sentinel never presents probability as fact.</p>
        <span>Every consequential action routes to qualified human authorities.</span>
      </section>

      <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">PS</span><strong>PLANETARY SENTINEL</strong></a><p>Hackathon prototype · Simulated operational data</p><p>Federated by design. Human governed.</p></footer>
    </main>
  );
}
