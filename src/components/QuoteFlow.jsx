import { useState } from 'react'
import SmartQuote from './SmartQuote'
import ConditionCheck from './ConditionCheck'

// Üks koht, kaks lihtsat teed: vali teenus või kirjelda seadme seisukorda.
// Mõlemad vormid jäävad DOM-i (peidetult), et tabi vahetus valikuid ei kaotaks.
const TABS = [
  { id: 'service', label: 'Valin teenuse', hint: 'Ekraan, aku, hooldus, paigaldus…' },
  { id: 'condition', label: 'Kirjeldan seisukorda', hint: 'Mõrad, vesi, aku, korpus…' },
]

function QuoteFlow() {
  const [tab, setTab] = useState('service')

  return (
    <section id="quote" className="nf-flow relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8">
          <div className="nf-eyebrow">PAKKUMINE</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Mis on katki?
          </h2>
          <p className="text-blue-200 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Vali üks kahest teest. Hinnang on kohe näha, lõpliku hinna kinnitame tasuta diagnostikal.
          </p>
        </div>

        <div className="nf-flow-tabs" role="tablist" aria-label="Pakkumise viis">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              aria-controls={`nf-panel-${item.id}`}
              onClick={() => setTab(item.id)}
              className={`nf-flow-tab ${tab === item.id ? 'active' : ''}`}
            >
              <span className="nf-flow-tab-label">{item.label}</span>
              <span className="nf-flow-tab-hint">{item.hint}</span>
            </button>
          ))}
        </div>

        <div id="nf-panel-service" role="tabpanel" hidden={tab !== 'service'}>
          <SmartQuote compact />
        </div>
        <div id="nf-panel-condition" role="tabpanel" hidden={tab !== 'condition'}>
          <ConditionCheck compact />
        </div>
      </div>

      <style>{`
        .nf-flow { padding: 56px 0 64px; }
        .nf-flow .nf-eyebrow {
          display: inline-block; color: #38bdf8; border: 1px solid rgba(56,189,248,.35);
          border-radius: 999px; padding: 4px 13px; font-size: 13px; font-weight: 800;
          letter-spacing: .12em; margin-bottom: 12px;
        }
        .nf-flow-tabs {
          display: grid; grid-template-columns: 1fr; gap: 10px; margin-bottom: 20px;
        }
        .nf-flow-tab {
          display: flex; flex-direction: column; align-items: flex-start; gap: 2px;
          background: rgba(15,23,42,.7); border: 1px solid rgba(255,255,255,.14);
          border-radius: 14px; padding: 12px 16px; color: #fff; cursor: pointer;
          text-align: left; transition: .2s;
        }
        .nf-flow-tab:hover { border-color: rgba(96,165,250,.55); }
        .nf-flow-tab.active {
          border-color: #60a5fa; background: rgba(59,130,246,.18);
          box-shadow: 0 12px 32px -18px rgba(59,130,246,.8);
        }
        .nf-flow-tab-label { font-size: 15px; font-weight: 800; }
        .nf-flow-tab-hint { font-size: 12px; color: rgba(219,234,254,.6); }
        @media (min-width: 640px) {
          .nf-flow-tabs { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 768px) {
          .nf-flow { padding: 72px 0 80px; }
        }
      `}</style>
    </section>
  )
}

export default QuoteFlow
