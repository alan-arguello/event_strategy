import {
  ArrowRight,
  Building2,
  CalendarDays,
  Mic2,
  Network,
  Play,
  Users,
  Video,
} from "lucide-react";
import { FinancialModel } from "@/components/financial-model";

const accessLevels = [
  {
    number: "01",
    name: "Summit",
    description: "Un día de conversaciones, casos y relaciones para entender qué está cambiando con IA.",
    audience: "Para líderes de SMBs, startups, scaleups, gobierno y corporativos.",
    includes: [
      "Un día de conversaciones y casos",
      "Acceso a speakers y participantes",
      "Alimentos y bebidas durante el Summit",
      "Transporte grupal San Francisco–Napa opcional",
    ],
  },
  {
    number: "02",
    name: "Executive Go & See",
    description: "Una experiencia independiente para observar compañías y casos en su contexto.",
    audience: "Exclusivo para corporate VPs, managers y C-levels. Máximo 20 lugares.",
    includes: [
      "Visitas y casos en grupos pequeños",
      "Dos noches de hospedaje",
      "Transporte durante la experiencia",
      "Acceso a un grupo ejecutivo curado",
    ],
  },
  {
    number: "03",
    name: "Summit + Go & See",
    description: "Ambas experiencias en una sola compra, a un precio menor que adquirirlas por separado.",
    audience: "Para founders, CEOs y líderes que quieren acompañamiento adicional. Máximo cinco lugares.",
    includes: [
      "Acceso completo a Summit y Go & See",
      "Dos noches de hospedaje y transporte",
      "Sesión privada con Torrenegra & Co",
      "Intros con speakers o aliados del ecosistema",
      "Una sesión personalizada de apoyo de 60 minutos",
    ],
  },
];

const pricing = [
  {
    date: "Hasta el 1 de agosto",
    note: "Preventa inicial",
    summit: "$899",
    goSee: "$5,000",
    full: "$5,750",
  },
  {
    date: "2 de agosto – 1 de septiembre",
    note: "Early bird",
    summit: "$1,099",
    goSee: "$6,250",
    full: "$7,150",
  },
  {
    date: "Desde el 2 de septiembre",
    note: "Sujeto a disponibilidad",
    summit: "$1,249",
    goSee: "$7,500",
    full: "$8,500",
  },
];

const potentialSpeakers = [
  ["Alexander Torrenegra", "Torre.ai"],
  ["Tania Zapata", "Bunny Inc."],
  ["Felipe Chávez", "Robot"],
  ["Freddy Vega", "Platzi"],
  ["Christian Van Der Henst", "Platzi"],
  ["Brian Requarth", "Latitud"],
  ["Victor Cardenas", "Slash"],
  ["Adeyemi Ajao", "Base10"],
  ["Micky Malka", "Ribbit Capital"],
  ["Mike Mac-Vicar", "Enter"],
  ["Cristóbal Valenzuela", "Runway"],
  ["Bismarck Lepe", "Wizeline"],
  ["Nacho", "BairesDev"],
];

const potentialAllies = ["OpenAI", "Anthropic", "ElevenLabs", "Vercel", "Replit"];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Torrenegra & Co, volver al inicio">
          Torrenegra & Co
        </a>
        <nav aria-label="Secciones del documento">
          <a href="#producto">Producto</a>
          <a href="#precios">Precios</a>
          <a href="#economia">P&amp;L</a>
          <a href="#media">Media</a>
          <a href="#invitados">Invitados</a>
          <a href="#siguientes-pasos">Siguientes pasos</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="context-line">Brief interno · julio de 2026</p>
            <h1>Media como distribución. Un evento como producto.</h1>
            <p className="hero-summary">
              Torrenegra &amp; Co operará como una compañía de medios. Por ahora, el único producto que monetizaremos
              será un evento que convierte audiencia en ingresos, relaciones y nuevo contenido.
            </p>
            <div className="hero-facts">
              <span>San Francisco y Napa</span>
              <span>Durante SF Tech Week</span>
              <span>50 lugares Summit</span>
              <span>25 lugares ejecutivos</span>
            </div>
          </div>
        </section>

        <section className="strategy-band" aria-label="Modelo de negocio">
          <p><strong>Media</strong> crea audiencia y autoridad.</p>
          <ArrowRight size={18} aria-hidden="true" />
          <p><strong>El evento</strong> monetiza esa atención y reúne a los compradores.</p>
          <ArrowRight size={18} aria-hidden="true" />
          <p><strong>El contenido</strong> extiende el evento y hace crecer el siguiente ciclo.</p>
        </section>

        <section className="content-section" id="producto">
          <div className="section-heading">
            <h2>Un evento, tres formas de entrar</h2>
            <p>
              Summit y Go &amp; See pueden comprarse por separado. El paquete combina ambos a un precio menor y añade
              acceso personalizado antes y después del evento.
            </p>
          </div>

          <div className="access-shell">
            {accessLevels.map((level) => (
              <article className="access-column" key={level.name}>
                <span className="access-number">{level.number}</span>
                <h3>{level.name}</h3>
                <p className="access-description">{level.description}</p>
                <p className="access-audience">{level.audience}</p>
                <ul>
                  {level.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className="event-structure">
            <div>
              <span>Compra independiente</span>
              <h3>Solo Summit</h3>
              <p>Un día de conversaciones, casos y relaciones durante SF Tech Week.</p>
            </div>
            <div className="event-arrow" aria-hidden="true">→</div>
            <div>
              <span>Compra independiente</span>
              <h3>Solo Go &amp; See</h3>
              <p>Experiencia limitada a 20 corporate VPs, managers y C-levels.</p>
            </div>
            <div className="event-arrow" aria-hidden="true">→</div>
            <div>
              <span>Paquete con descuento</span>
              <h3>Summit + Go &amp; See</h3>
              <p>Ambas experiencias, intros relevantes y una sesión personalizada. Máximo cinco lugares.</p>
            </div>
          </div>
        </section>

        <section className="content-section pricing-section" id="precios">
          <div className="section-heading compact-heading">
            <h2>El precio sube conforme se acerca el evento</h2>
            <p>La preventa premia la decisión temprana y ayuda a financiar la producción antes de octubre.</p>
          </div>

          <div className="pricing-table" role="table" aria-label="Precios por fecha y acceso">
            <div className="pricing-row pricing-header" role="row">
              <span role="columnheader">Fecha</span>
              <span role="columnheader">Summit</span>
              <span role="columnheader">Go &amp; See</span>
              <span role="columnheader">Summit + Go &amp; See</span>
            </div>
            {pricing.map((row) => (
              <div className="pricing-row" role="row" key={row.date}>
                <div role="cell"><strong>{row.date}</strong><small>{row.note}</small></div>
                <strong role="cell">{row.summit}</strong>
                <strong role="cell">{row.goSee}</strong>
                <strong role="cell">{row.full}</strong>
              </div>
            ))}
          </div>
          <p className="pricing-note">
            Precios de referencia por persona, antes de impuestos. Go &amp; See incluye dos noches de hospedaje y
            transporte. El paquete combinado cuesta menos que ambos accesos por separado e incluye intros y una sesión
            personalizada de una hora. No incluye vuelos.
          </p>
        </section>

        <section className="content-section" id="economia">
          <div className="section-heading">
            <h2>Cuatro escenarios y un simulador</h2>
            <p>
              El peor caso deja al menos USD 5K de caja. Los demás avanzan desde una venta prudente hasta agotar los 70
              boletos. Todos usan precios de preventa y parten de cero sponsors.
            </p>
          </div>
          <FinancialModel />
        </section>

        <section className="content-section media-section" id="media">
          <div className="section-heading">
            <h2>El evento produce contenido. El contenido vende el siguiente evento.</h2>
            <p>
              La distribución se concentra en YouTube y LinkedIn, amplificada por las redes de Torrenegra &amp; Co,
              Alexander, Alan, speakers, aliados e invitados.
            </p>
          </div>

          <div className="editorial-system">
            <div className="editorial-loop" aria-label="Flujo editorial">
              <div className="editorial-stage primary-stage">
                <Mic2 size={22} />
                <span>Fuente</span>
                <strong>Contenido largo</strong>
                <small>Conversaciones, entrevistas y casos.</small>
              </div>
              <ArrowRight className="editorial-arrow" aria-hidden="true" />
              <div className="editorial-stage">
                <div className="channel-icons"><Play size={22} /><Network size={22} /></div>
                <span>Distribución</span>
                <strong>YouTube + LinkedIn</strong>
                <small>Piezas largas, clips y posts derivados.</small>
              </div>
              <ArrowRight className="editorial-arrow" aria-hidden="true" />
              <div className="editorial-stage">
                <Users size={22} />
                <span>Resultado</span>
                <strong>Más audiencia</strong>
                <small>Más alcance para el evento y el portafolio.</small>
              </div>
            </div>

            <div className="editorial-operating-model">
              <div>
                <CalendarDays size={19} />
                <p><strong>Cadencia base</strong> Dos horas por semana con Alexander para producir contenido específico.</p>
              </div>
              <div>
                <Video size={19} />
                <p><strong>Alternativa intensiva</strong> Un sprint presencial de dos a cuatro semanas para producir y programar contenido.</p>
              </div>
              <div>
                <Building2 size={19} />
                <p><strong>Puente editorial</strong> Algunas piezas conectan el evento con Torre.ai, Bonnie Studio, Bonnie Creative y otras compañías de Emma Group.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section speaker-section" id="invitados">
          <div className="section-heading">
            <h2>Speakers y aliados que pueden elevar la convocatoria</h2>
            <p>Lista inicial de relaciones por explorar. Ninguna participación está confirmada todavía.</p>
          </div>

          <div className="speaker-grid">
            {potentialSpeakers.map(([name, company], index) => (
              <div className="speaker-row" key={name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{name}</strong>
                <small>{company}</small>
              </div>
            ))}
          </div>

          <div className="allies-block">
            <div>
              <strong>Aliados potenciales</strong>
              <p>Pueden aportar speakers, distribución y presencia de marca.</p>
            </div>
            <div className="ally-brand-list">
              {potentialAllies.map((ally) => <span key={ally}>{ally}</span>)}
            </div>
          </div>
        </section>

        <section className="content-section next-section" id="siguientes-pasos">
          <div className="section-heading">
            <h2>Lo siguiente es asegurar a quienes harán que el evento importe</h2>
            <p>Speakers y aliados de primer nivel son la prioridad. Después se cierra oferta, página y lanzamiento.</p>
          </div>

          <ol className="next-steps next-steps-wide">
            <li><span>01</span><div><strong>Confirmar speakers y aliados</strong><p>Priorizar nombres world class y organizaciones con capacidad real de convocatoria.</p></div></li>
            <li><span>02</span><div><strong>Cerrar la oferta</strong><p>Validar agenda, capacidad, precios, hospedaje y transporte de cada acceso.</p></div></li>
            <li><span>03</span><div><strong>Publicar y abrir preventa</strong><p>Lanzar la página, habilitar pagos y comenzar outreach a individuos y empresas.</p></div></li>
            <li><span>04</span><div><strong>Encender la operación editorial</strong><p>Producir desde formato largo y distribuir en YouTube, LinkedIn y las redes de aliados.</p></div></li>
          </ol>
        </section>
      </main>

      <footer>
        <span>Torrenegra &amp; Co</span>
        <span>Documento interno de trabajo · 2026</span>
      </footer>
    </>
  );
}
