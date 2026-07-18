"use client";

import { useMemo, useState } from "react";

const prices = {
  summit: 899,
  goSee: 5000,
  bundle: 5750,
};

const costs = {
  eventOperations: 4000,
  siteReadiness: 2500,
  sfNapaTransportSmall: 2500,
  sfNapaTransportLarge: 4500,
  summitCateringPerPerson: 120,
  executiveHospitalityPerPerson: 1200,
  planningBufferRate: 0.3,
  contingencyRate: 0.25,
};

type TicketMix = {
  summit: number;
  goSee: number;
  bundle: number;
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const compactCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

function estimate(mix: TicketMix) {
  const revenue = mix.summit * prices.summit + mix.goSee * prices.goSee + mix.bundle * prices.bundle;
  const summitAttendees = mix.summit + mix.bundle;
  const executiveAttendees = mix.goSee + mix.bundle;
  const withBuffer = (value: number) => value * (1 + costs.planningBufferRate);
  const eventOperations = withBuffer(costs.eventOperations);
  const siteReadiness = withBuffer(costs.siteReadiness);
  const sfNapaTransport = summitAttendees === 0
    ? 0
    : withBuffer(summitAttendees <= 25 ? costs.sfNapaTransportSmall : costs.sfNapaTransportLarge);
  const cateringPerPerson = withBuffer(costs.summitCateringPerPerson);
  const executiveHospitalityPerPerson = withBuffer(costs.executiveHospitalityPerPerson);
  const catering = summitAttendees * cateringPerPerson;
  const executiveHospitality = executiveAttendees * executiveHospitalityPerPerson;
  const directCost =
    eventOperations + siteReadiness + sfNapaTransport + catering + executiveHospitality;
  const contingency = directCost * costs.contingencyRate;
  const totalCost = directCost + contingency;

  return {
    mix,
    revenue,
    totalCost,
    contribution: revenue - totalCost,
    tickets: mix.summit + mix.goSee + mix.bundle,
    summitAttendees,
    executiveAttendees,
    costLines: {
      eventOperations,
      siteReadiness,
      sfNapaTransport,
      catering,
      executiveHospitality,
      contingency,
      cateringPerPerson,
      executiveHospitalityPerPerson,
    },
  };
}

function findMinimumAcceptable() {
  for (let summit = 1; summit <= 45; summit += 1) {
    const scenario = estimate({ summit, goSee: 0, bundle: 0 });
    if (scenario.contribution >= 5000) return scenario;
  }
  return estimate({ summit: 45, goSee: 0, bundle: 0 });
}

const minimum = findMinimumAcceptable();
const medium = estimate({ summit: 15, goSee: 0, bundle: 3 });
const good = estimate({ summit: 25, goSee: 3, bundle: 3 });
const exceptional = estimate({ summit: 45, goSee: 20, bundle: 5 });

const scenarios = [
  {
    label: "Worst case",
    title: `${minimum.mix.summit} boletos Summit`,
    explanation: "El mínimo de boletos de entrada para dejar al menos USD 5K después de costos.",
    scenario: minimum,
  },
  {
    label: "Medium case",
    title: "15 Summit + 3 paquetes",
    explanation: "Una venta prudente: 18 personas en total y solo tres accesos ejecutivos combinados.",
    scenario: medium,
  },
  {
    label: "Good case",
    title: "25 Summit + 6 ejecutivos",
    explanation: "Más de la mitad del Summit, tres Go & See y tres paquetes combinados.",
    scenario: good,
  },
  {
    label: "Extremely good",
    title: "Todos los cupos vendidos",
    explanation: "45 Summit, 20 Go & See y cinco paquetes combinados: 70 personas en total.",
    scenario: exceptional,
  },
];

export function FinancialModel() {
  const [mix, setMix] = useState<TicketMix>({ summit: 15, goSee: 0, bundle: 3 });
  const model = useMemo(() => estimate(mix), [mix]);

  function updateTicket(type: keyof TicketMix, value: number) {
    setMix((current) => ({ ...current, [type]: value }));
  }

  return (
    <div className="scenario-shell">
      <div className="scenario-grid">
        {scenarios.map(({ label, title, explanation, scenario }) => (
          <article className="scenario-card" key={label}>
            <span className="scenario-label">{label}</span>
            <h3>{title}</h3>
            <strong className="scenario-metric">{compactCurrency.format(scenario.contribution)}</strong>
            <p className="scenario-metric-label">Caja después de costos</p>
            <p className="scenario-explanation">{explanation}</p>

            <dl className="scenario-finance">
              <div><dt>Personas aproximadas</dt><dd>{scenario.tickets}</dd></div>
              <div><dt>Ingresos</dt><dd>{currency.format(scenario.revenue)}</dd></div>
              <div><dt>Costos</dt><dd>{currency.format(scenario.totalCost)}</dd></div>
            </dl>
          </article>
        ))}
      </div>

      <div className="simulator-heading">
        <div>
          <h3>Simulador de venta</h3>
          <p>Mueve los boletos para ver cómo cambian ingresos, costos operativos y caja.</p>
          <small>Los costos incluyen 30% de buffer y 25% de contingencia. Se pueden buscar sponsors para cubrir costos fijos.</small>
        </div>
        <strong>{model.tickets} personas</strong>
      </div>

      <div className="simulator-layout">
        <div className="simulator-controls">
          <label className="ticket-slider" htmlFor="summit-tickets">
            <span><strong>Summit</strong><b>{mix.summit} / 45</b></span>
            <input
              id="summit-tickets"
              type="range"
              min="0"
              max="45"
              value={mix.summit}
              onChange={(event) => updateTicket("summit", Number(event.target.value))}
            />
            <small>{currency.format(prices.summit)} por persona</small>
          </label>

          <label className="ticket-slider" htmlFor="go-see-tickets">
            <span><strong>Go &amp; See</strong><b>{mix.goSee} / 20</b></span>
            <input
              id="go-see-tickets"
              type="range"
              min="0"
              max="20"
              value={mix.goSee}
              onChange={(event) => updateTicket("goSee", Number(event.target.value))}
            />
            <small>{currency.format(prices.goSee)} por persona</small>
          </label>

          <label className="ticket-slider" htmlFor="bundle-tickets">
            <span><strong>Summit + Go &amp; See</strong><b>{mix.bundle} / 5</b></span>
            <input
              id="bundle-tickets"
              type="range"
              min="0"
              max="5"
              value={mix.bundle}
              onChange={(event) => updateTicket("bundle", Number(event.target.value))}
            />
            <small>{currency.format(prices.bundle)} por persona; ahorra $149</small>
          </label>

          <div className="attendance-summary">
            <span>Asistentes al Summit <strong>{model.summitAttendees}</strong></span>
            <span>Asistentes ejecutivos <strong>{model.executiveAttendees}</strong></span>
          </div>
        </div>

        <div className="simulator-output">
          <div className="simulator-metrics">
            <div><span>Ingresos</span><strong>{currency.format(model.revenue)}</strong></div>
            <div><span>Costos</span><strong>{currency.format(model.totalCost)}</strong></div>
            <div className={model.contribution >= 0 ? "positive-output" : "negative-output"}>
              <span>Caja después de costos</span>
              <strong>{currency.format(model.contribution)}</strong>
            </div>
          </div>

          <div className="scenario-costs">
            <div className="scenario-costs-heading">
              <strong>Breakdown de costos</strong>
              <span>Supuestos de planeación</span>
            </div>
            <dl>
              <div><dt>Operación y personal del evento</dt><dd>{currency.format(model.costLines.eventOperations)}</dd></div>
              <div><dt>Seguro, limpieza y montaje ligero</dt><dd>{currency.format(model.costLines.siteReadiness)}</dd></div>
              <div><dt>Shuttle San Francisco–Napa</dt><dd>{currency.format(model.costLines.sfNapaTransport)}</dd></div>
              <div><dt>Catering · {model.summitAttendees} × {currency.format(model.costLines.cateringPerPerson)}</dt><dd>{currency.format(model.costLines.catering)}</dd></div>
              <div><dt>Hotel y transporte · {model.executiveAttendees} × {currency.format(model.costLines.executiveHospitalityPerPerson)}</dt><dd>{currency.format(model.costLines.executiveHospitality)}</dd></div>
              <div><dt>Contingencia · 25%</dt><dd>{currency.format(model.costLines.contingency)}</dd></div>
            </dl>
          </div>
        </div>
      </div>

      <p className="scenario-note-bottom">
        Cada supuesto operativo incluye 30% de buffer antes de aplicar 25% de contingencia. El venue es la casa de
        Alexander y no genera renta. El hotel contempla hasta dos noches para asistentes ejecutivos. No se incluyen
        salarios fijos, impuestos, vuelos ni ingresos de sponsors. Se pueden buscar sponsors para cubrir parte o la
        totalidad de los costos fijos del evento.
      </p>
    </div>
  );
}
