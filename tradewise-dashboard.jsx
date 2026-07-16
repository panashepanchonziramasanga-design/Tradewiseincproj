import React, { useState, useEffect, useRef } from 'react';
import { Power, ChevronDown, Plus, Check, Wifi, WifiOff, TrendingUp, TrendingDown, Activity, Shield, Settings, X } from 'lucide-react';

// ---- Mock data ----
const ACCOUNTS = [
  { id: 'acc1', name: 'FTMO Challenge', broker: 'FTMO', login: '5021834', balance: 100000, equity: 102340, currency: 'USD', server: 'FTMO-Server2' },
  { id: 'acc2', name: 'Live — Deriv', broker: 'Deriv', login: '90213847', balance: 5240.18, equity: 5198.62, currency: 'USD', server: 'Deriv-Server' },
  { id: 'acc3', name: 'Demo — Exness', broker: 'Exness', login: '70234891', balance: 10000, equity: 10412.55, currency: 'USD', server: 'Exness-Demo' },
];

const INSTRUMENTS = [
  { symbol: 'XAUUSD', name: 'Gold', price: 2412.85, change: 0.34, signal: 'BUY', confidence: 78, position: 'LONG', pnl: 184.20 },
  { symbol: 'US30', name: 'Dow Jones', price: 39842.10, change: -0.12, signal: 'HOLD', confidence: 52, position: 'FLAT', pnl: 0 },
  { symbol: 'SPX500', name: 'S&P 500', price: 5487.30, change: 0.41, signal: 'BUY', confidence: 84, position: 'LONG', pnl: 92.40 },
  { symbol: 'STEP200', name: 'Step Index 200', price: 8842.6, change: -0.08, signal: 'SELL', confidence: 61, position: 'FLAT', pnl: 0 },
];

const ACTIVITY = [
  { time: '14:32:08', text: 'Aggregator confirmed BUY on XAUUSD — 3/4 models agreed', type: 'signal' },
  { time: '14:31:55', text: 'Risk Analyzer approved 0.4 lot size, SL 18.2 pips', type: 'risk' },
  { time: '14:31:40', text: 'Position opened: XAUUSD LONG @ 2412.10', type: 'trade' },
  { time: '14:28:12', text: 'Model 2 flagged SPX500 — confidence 84%', type: 'signal' },
  { time: '14:15:03', text: 'Session filter: London/NY overlap active', type: 'system' },
  { time: '13:58:44', text: 'Daily loss limit check passed (-0.4% of 5% max)', type: 'risk' },
];

function fmt(n, d = 2) {
  return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
}

export default function TradeWiseDashboard() {
  const [accounts, setAccounts] = useState(ACCOUNTS);
  const [activeAccountId, setActiveAccountId] = useState('acc1');
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [addAccountOpen, setAddAccountOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [starting, setStarting] = useState(false);
  const [instruments, setInstruments] = useState(INSTRUMENTS);
  const [pulse, setPulse] = useState(false);
  const menuRef = useRef(null);

  const activeAccount = accounts.find(a => a.id === activeAccountId);

  useEffect(() => {
    function onClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setAccountMenuOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setInstruments(prev => prev.map(ins => ({
        ...ins,
        price: ins.price + (Math.random() - 0.5) * (ins.price * 0.0006),
      })));
      setPulse(true);
      setTimeout(() => setPulse(false), 400);
    }, 2200);
    return () => clearInterval(interval);
  }, [running]);

  function toggleEA() {
    if (running) {
      setRunning(false);
    } else {
      setStarting(true);
      setTimeout(() => {
        setStarting(false);
        setRunning(true);
      }, 900);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0E14',
      color: '#E4E8EE',
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      backgroundImage: 'radial-gradient(circle at 15% 0%, rgba(45,212,191,0.04) 0%, transparent 45%), radial-gradient(circle at 85% 100%, rgba(45,212,191,0.03) 0%, transparent 40%)',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; font-family: 'Inter', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: #232A36; border-radius: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        @keyframes livePulse { 0% { opacity: 1; } 50% { opacity: 0.4; } 100% { opacity: 1; } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes glowPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(45,212,191,0.35); } 50% { box-shadow: 0 0 0 8px rgba(45,212,191,0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        .live-dot { animation: livePulse 1.8s ease-in-out infinite; }
        .dropdown-anim { animation: slideDown 0.16s ease-out; }
        .run-glow { animation: glowPulse 2s ease-out infinite; }
        .spin { animation: spin 0.8s linear infinite; }
        button:focus-visible, [tabindex]:focus-visible { outline: 2px solid #2DD4BF; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .live-dot, .run-glow, .dropdown-anim, .spin { animation: none !important; }
        }
      `}</style>

      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 28px', borderBottom: '1px solid #1A2029',
        background: 'rgba(10,14,20,0.85)', backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 40, flexWrap: 'wrap', gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg, #2DD4BF, #14B8A6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 15, color: '#06140F',
            flexShrink: 0,
          }}>T</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.01em' }}>TradeWise<span style={{ color: '#2DD4BF' }}>AI</span></div>
            <div className="mono" style={{ fontSize: 10.5, color: '#5B6472', letterSpacing: '0.04em' }}>EXPERT ADVISOR · v1.0</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Account switcher */}
          <div ref={menuRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setAccountMenuOpen(o => !o)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, background: '#141922',
                border: '1px solid #232A36', borderRadius: 10, padding: '8px 12px',
                cursor: 'pointer', color: '#E4E8EE', minWidth: 200,
              }}
            >
              <div style={{
                width: 7, height: 7, borderRadius: '50%', background: '#2DD4BF', flexShrink: 0,
              }} className="live-dot" />
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>{activeAccount.name}</div>
                <div className="mono" style={{ fontSize: 10.5, color: '#5B6472' }}>#{activeAccount.login} · {activeAccount.broker}</div>
              </div>
              <ChevronDown size={15} color="#5B6472" style={{ transform: accountMenuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }} />
            </button>

            {accountMenuOpen && (
              <div className="dropdown-anim" style={{
                position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: 300,
                background: '#11151D', border: '1px solid #232A36', borderRadius: 12,
                boxShadow: '0 16px 40px rgba(0,0,0,0.5)', overflow: 'hidden', zIndex: 50,
              }}>
                <div style={{ padding: '10px 14px', fontSize: 10.5, color: '#5B6472', letterSpacing: '0.06em', fontWeight: 600 }}>
                  CONNECTED ACCOUNTS
                </div>
                {accounts.map(acc => (
                  <button
                    key={acc.id}
                    onClick={() => { setActiveAccountId(acc.id); setAccountMenuOpen(false); }}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 14px', background: acc.id === activeAccountId ? '#181E29' : 'transparent',
                      border: 'none', cursor: 'pointer', textAlign: 'left',
                      borderTop: '1px solid #1A2029',
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#E4E8EE' }}>{acc.name}</div>
                      <div className="mono" style={{ fontSize: 10.5, color: '#5B6472' }}>#{acc.login} · {acc.server}</div>
                    </div>
                    <div className="mono" style={{ fontSize: 12, color: '#9AA3B0', fontWeight: 600 }}>
                      ${fmt(acc.equity, 0)}
                    </div>
                    {acc.id === activeAccountId && <Check size={14} color="#2DD4BF" />}
                  </button>
                ))}
                <button
                  onClick={() => { setAddAccountOpen(true); setAccountMenuOpen(false); }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                    padding: '12px 14px', background: 'transparent', border: 'none',
                    borderTop: '1px solid #1A2029', cursor: 'pointer', color: '#2DD4BF', fontSize: 13, fontWeight: 600,
                  }}
                >
                  <Plus size={15} /> Add account
                </button>
              </div>
            )}
          </div>

          {/* Start/Stop */}
          <button
            onClick={toggleEA}
            disabled={starting}
            className={running ? 'run-glow' : ''}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px',
              borderRadius: 10, border: 'none', cursor: starting ? 'default' : 'pointer',
              fontWeight: 700, fontSize: 13.5, letterSpacing: '0.01em',
              background: running ? 'rgba(248,113,113,0.12)' : '#2DD4BF',
              color: running ? '#F87171' : '#06140F',
              border: running ? '1px solid rgba(248,113,113,0.3)' : 'none',
              transition: 'all 0.15s',
            }}
          >
            {starting ? (
              <div className="spin" style={{ width: 14, height: 14, border: '2px solid rgba(6,20,15,0.3)', borderTopColor: '#06140F', borderRadius: '50%' }} />
            ) : (
              <Power size={15} />
            )}
            {starting ? 'STARTING…' : running ? 'STOP EA' : 'START EA'}
          </button>
        </div>
      </header>

      <main style={{ padding: '24px 28px', maxWidth: 1320, margin: '0 auto' }}>

        {/* Status strip */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: '#11151D', border: '1px solid #1A2029', borderRadius: 12,
          padding: '14px 20px', marginBottom: 20, flexWrap: 'wrap', gap: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {running ? <Wifi size={16} color="#2DD4BF" /> : <WifiOff size={16} color="#5B6472" />}
            <span style={{ fontSize: 13.5, fontWeight: 600, color: running ? '#2DD4BF' : '#5B6472' }}>
              {running ? 'EA RUNNING' : 'EA STOPPED'}
            </span>
            <span className="mono" style={{ fontSize: 11.5, color: '#5B6472' }}>
              {running ? '· monitoring 4 instruments' : '· no active monitoring'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
            <Metric label="Balance" value={`$${fmt(activeAccount.balance, 2)}`} />
            <Metric label="Equity" value={`$${fmt(activeAccount.equity, 2)}`} accent />
            <Metric label="Open P/L" value={`+$${fmt(instruments.reduce((s, i) => s + i.pnl, 0), 2)}`} positive />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20 }}>
          {/* Instruments */}
          <div>
            <SectionLabel>Instruments</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
              {instruments.map(ins => (
                <InstrumentCard key={ins.symbol} ins={ins} pulse={pulse && running} />
              ))}
            </div>
          </div>

          {/* Activity log */}
          <div>
            <SectionLabel>Activity</SectionLabel>
            <div style={{
              background: '#11151D', border: '1px solid #1A2029', borderRadius: 12,
              padding: '8px 0', maxHeight: 480, overflowY: 'auto',
            }}>
              {ACTIVITY.map((a, i) => (
                <div key={i} style={{
                  padding: '10px 16px', borderBottom: i < ACTIVITY.length - 1 ? '1px solid #161B24' : 'none',
                  display: 'flex', gap: 10, alignItems: 'flex-start',
                }}>
                  <div style={{
                    width: 6, height: 6, borderRadius: '50%', marginTop: 5, flexShrink: 0,
                    background: a.type === 'trade' ? '#2DD4BF' : a.type === 'risk' ? '#FBBF24' : a.type === 'signal' ? '#818CF8' : '#5B6472',
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5, color: '#C7CDD6', lineHeight: 1.4 }}>{a.text}</div>
                    <div className="mono" style={{ fontSize: 10, color: '#475063', marginTop: 2 }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 14, background: '#11151D', border: '1px solid #1A2029', borderRadius: 12, padding: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Shield size={14} color="#FBBF24" />
                <span style={{ fontSize: 12.5, fontWeight: 600 }}>Risk status</span>
              </div>
              <RiskRow label="Daily loss" value="0.4% / 5.0%" pct={8} />
              <RiskRow label="Open exposure" value="2 / 4 instruments" pct={50} />
              <RiskRow label="Drawdown guard" value="Active" pct={100} ok />
            </div>
          </div>
        </div>
      </main>

      {addAccountOpen && (
        <AddAccountModal
          onClose={() => setAddAccountOpen(false)}
          onAdd={(acc) => {
            setAccounts(prev => [...prev, acc]);
            setActiveAccountId(acc.id);
            setAddAccountOpen(false);
          }}
        />
      )}
    </div>
  );
}

function Metric({ label, value, accent, positive }) {
  return (
    <div>
      <div style={{ fontSize: 10.5, color: '#5B6472', letterSpacing: '0.04em', marginBottom: 2 }}>{label.toUpperCase()}</div>
      <div className="mono" style={{ fontSize: 15, fontWeight: 700, color: positive ? '#34D399' : accent ? '#2DD4BF' : '#E4E8EE' }}>
        {value}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#5B6472', marginBottom: 10, paddingLeft: 2 }}>
      {children.toString().toUpperCase()}
    </div>
  );
}

function InstrumentCard({ ins, pulse }) {
  const signalColor = ins.signal === 'BUY' ? '#34D399' : ins.signal === 'SELL' ? '#F87171' : '#5B6472';
  const signalBg = ins.signal === 'BUY' ? 'rgba(52,211,153,0.1)' : ins.signal === 'SELL' ? 'rgba(248,113,113,0.1)' : 'rgba(91,100,114,0.1)';
  return (
    <div style={{
      background: '#11151D', border: '1px solid #1A2029', borderRadius: 12, padding: 16,
      transition: 'border-color 0.3s', borderColor: pulse ? '#2DD4BF33' : '#1A2029',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14.5 }}>{ins.symbol}</div>
          <div style={{ fontSize: 11, color: '#5B6472' }}>{ins.name}</div>
        </div>
        <div style={{
          fontSize: 10.5, fontWeight: 700, padding: '3px 8px', borderRadius: 6,
          color: signalColor, background: signalBg, letterSpacing: '0.03em',
        }}>
          {ins.signal} · {ins.confidence}%
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
        <span className="mono" style={{ fontSize: 19, fontWeight: 700 }}>{fmt(ins.price, ins.price > 1000 ? 2 : 2)}</span>
        <span className="mono" style={{
          fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 2,
          color: ins.change >= 0 ? '#34D399' : '#F87171',
        }}>
          {ins.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(ins.change)}%
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: '#5B6472' }}>
        <span>{ins.position === 'FLAT' ? 'No position' : ins.position}</span>
        {ins.position !== 'FLAT' && (
          <span className="mono" style={{ color: ins.pnl >= 0 ? '#34D399' : '#F87171', fontWeight: 600 }}>
            +${fmt(ins.pnl, 2)}
          </span>
        )}
      </div>
    </div>
  );
}

function RiskRow({ label, value, pct, ok }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
        <span style={{ color: '#9AA3B0' }}>{label}</span>
        <span className="mono" style={{ color: ok ? '#34D399' : '#C7CDD6', fontWeight: 600 }}>{value}</span>
      </div>
      <div style={{ height: 4, background: '#1A2029', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`, borderRadius: 2,
          background: ok ? '#34D399' : pct > 70 ? '#F87171' : '#2DD4BF',
        }} />
      </div>
    </div>
  );
}

function AddAccountModal({ onClose, onAdd }) {
  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [server, setServer] = useState('');
  const [password, setPassword] = useState('');

  const canSubmit = name && login && server && password;

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(6,9,14,0.7)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 20,
    }} onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        className="dropdown-anim"
        style={{
          background: '#11151D', border: '1px solid #232A36', borderRadius: 14,
          width: 380, maxWidth: '100%', padding: 22,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Add MT5 account</div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#5B6472' }}>
            <X size={18} />
          </button>
        </div>

        <Field label="Account label" value={name} onChange={setName} placeholder="e.g. Live — Pepperstone" />
        <Field label="Login ID" value={login} onChange={setLogin} placeholder="e.g. 50213847" mono />
        <Field label="Server" value={server} onChange={setServer} placeholder="e.g. Pepperstone-Live01" mono />
        <Field label="Password" value={password} onChange={setPassword} placeholder="••••••••" type="password" />

        <button
          disabled={!canSubmit}
          onClick={() => onAdd({
            id: 'acc' + Date.now(),
            name, login, server,
            broker: server.split('-')[0] || 'Broker',
            balance: 0, equity: 0, currency: 'USD',
          })}
          style={{
            width: '100%', marginTop: 8, padding: '11px 0', borderRadius: 9, border: 'none',
            background: canSubmit ? '#2DD4BF' : '#1A2029', color: canSubmit ? '#06140F' : '#5B6472',
            fontWeight: 700, fontSize: 13.5, cursor: canSubmit ? 'pointer' : 'default',
          }}
        >
          Connect account
        </button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, mono, type = 'text' }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 11, color: '#5B6472', marginBottom: 5 }}>{label}</div>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={mono ? 'mono' : ''}
        style={{
          width: '100%', background: '#0D1118', border: '1px solid #232A36', borderRadius: 8,
          padding: '9px 11px', color: '#E4E8EE', fontSize: 13, outline: 'none',
        }}
      />
    </div>
  );
}
