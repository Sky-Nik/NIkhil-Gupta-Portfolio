function WarehouseVisual() {
  return (
    <div className="project-art warehouse-art" aria-hidden="true">
      <div className="art-label">SINGLE SOURCE OF TRUTH</div>
      <div className="warehouse-grid">
        <div className="data-node">DIM
          <br />
          DATE
        </div>
        <div className="data-node central">
          FACT
          <br />
          SALES
        </div>
        <div className="data-node">DIM
          <br />
          CUSTOMER
        </div>
        <div className="data-node small">DIM STORE</div>
        <div className="data-node small">DIM PRODUCT</div>
        <div className="data-node small">DIM CURRENCY</div>
      </div>
      <div className="art-metric">
        <strong>50K+</strong>
        <span>records modelled</span>
      </div>
    </div>
  );
}

function MachineLearningVisual() {
  return (
    <div className="project-art ml-art" aria-hidden="true">
      <div className="art-label">PREDICTIVE DEMAND MODEL</div>
      <div className="ml-score">
        <span>R²</span>
        <strong>0.941</strong>
      </div>
      <div className="bar-chart">
        {[38, 52, 32, 76, 62, 90, 70, 96, 68, 82, 55, 73].map(
          (height, index) => (
            <i key={index} style={{ height: `${height}%` }} />
          ),
        )}
      </div>
      <div className="model-compare">
        <span>Linear regression</span>
        <span className="selected">Random forest</span>
      </div>
    </div>
  );
}

function PortfolioVisual() {
  return (
    <div className="project-art portfolio-art" aria-hidden="true">
      <div className="art-label">PORTFOLIO OPTIMISATION</div>
      <div className="model-compare">
        <span>LP</span>
        <span>ILP</span>
        <span>NLP</span>
      </div>
      <div className="art-metric">
        <strong>1.37%</strong>
        <span>LP-optimal monthly return</span>
      </div>
    </div>
  );
}

function SimulationVisual() {
  return (
    <div className="project-art simulation-art" aria-hidden="true">
      <div className="art-label">MONTE CARLO SIMULATION</div>
      <div className="bar-chart">
        {[68, 100].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className="model-compare">
        <span>$350/night</span>
        <span className="selected">$450/night</span>
      </div>
      <div className="art-metric">
        <strong>$14,442</strong>
        <span>mean daily profit @ $450</span>
      </div>
    </div>
  );
}

function NetworkVisual() {
  return (
    <div className="project-art network-art" aria-hidden="true">
      <div className="art-label">TRANSHIPMENT NETWORK</div>
      <div className="warehouse-grid">
        <div className="data-node">PLANT</div>
        <div className="data-node central">
          DC
          <br />
          HUB
        </div>
        <div className="data-node">PLANT</div>
        <div className="data-node small">RETAIL</div>
        <div className="data-node small">RETAIL</div>
        <div className="data-node small">RETAIL</div>
      </div>
      <div className="art-metric">
        <strong>$6,943</strong>
        <span>min weekly freight cost</span>
      </div>
    </div>
  );
}

function DashboardVisual() {
  return (
    <div className="project-art dashboard-art" aria-hidden="true">
      <div className="art-label">LIVE TABLEAU DASHBOARD</div>
      <span className="availability">
        <i /> Live
      </span>
      <div className="tag-row">
        {["Sales", "Customer behaviour", "Membership", "Financials"].map(
          (tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

const VISUALS = {
  warehouse: WarehouseVisual,
  ml: MachineLearningVisual,
  portfolio: PortfolioVisual,
  simulation: SimulationVisual,
  network: NetworkVisual,
  dashboard: DashboardVisual,
};

export default function ProjectVisual({ visual }) {
  const Visual = VISUALS[visual] || MachineLearningVisual;
  return <Visual />;
}
