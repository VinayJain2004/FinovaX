import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useThemeStore } from '../store/themeStore';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code,
  Layers3,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Users,
  WalletCards,
  Zap,
  HelpCircle
} from 'lucide-react';

const MOCK_TICKERS = [
  { symbol: "RELIANCE", price: "2950.40", change: "+1.2%" },
  { symbol: "TCS", price: "4120.15", change: "-0.4%" },
  { symbol: "HDFCBANK", price: "1480.90", change: "+2.1%" },
  { symbol: "INFY", price: "1650.00", change: "+0.8%" },
  { symbol: "ICICIBANK", price: "1050.25", change: "+1.5%" },
  { symbol: "SBI", price: "760.30", change: "-1.1%" },
  { symbol: "BAJFINANCE", price: "7200.50", change: "+3.4%" },
  { symbol: "ITC", price: "430.75", change: "+0.2%" },
];

const TOP_GAINERS = [
  { symbol: "RELIANCE", price: "2950.40", change: "+4.2%" },
  { symbol: "BAJFINANCE", price: "7200.50", change: "+3.4%" },
  { symbol: "HDFCBANK", price: "1480.90", change: "+2.1%" },
];

const TOP_LOSERS = [
  { symbol: "SBI", price: "760.30", change: "-2.1%" },
  { symbol: "TCS", price: "4120.15", change: "-1.4%" },
  { symbol: "ITC", price: "430.75", change: "-0.8%" },
];

const STRATEGY_CARDS = [
  { title: "Momentum Pulse", meta: "Intraday scanner", value: "+18.4%", desc: "Finds stocks with volume expansion, breakout candles, and clean risk windows.", icon: <Radar size={26} className="text-emerald-500" /> },
  { title: "Risk Guard", meta: "Portfolio defense", value: "0.71 beta", desc: "Flags concentration, correlation spikes, and drawdown pressure before trades go live.", icon: <ShieldCheck size={26} className="text-blue-500" /> },
  { title: "AI Thesis Builder", meta: "Research copilot", value: "4 signals", desc: "Turns market data, news context, and price action into a short trade thesis.", icon: <BrainCircuit size={26} className="text-purple-500" /> },
  { title: "Backtest Lab", meta: "Strategy replay", value: "5Y tested", desc: "Replay entries, exits, stops, and allocation ideas against historical candles.", icon: <BarChart3 size={26} className="text-amber-500" /> },
];

const TESTIMONIALS = [
  { name: "Aarav Mehta", role: "Student trader", quote: "FinovaX made paper trading feel serious. I can test a thesis, ask the AI what I missed, and improve without risking capital.", rating: 5 },
  { name: "Nisha Rao", role: "Swing trader", quote: "The analytics view helped me see where my portfolio was overloaded. The advisor summaries are crisp and actually useful.", rating: 5 },
  { name: "Kabir Sethi", role: "Finance club lead", quote: "We use it for simulated trading sessions because the interface is fast, clean, and built around learning from every decision.", rating: 5 },
  { name: "Meera Iyer", role: "Market learner", quote: "I like how the dashboard brings watchlists, risk, and AI chat into one place. It feels less intimidating than most trading tools.", rating: 5 },
];

const CREATORS = [
  { name: "Vinay Jain", role: "Creator & Product Engineer", focus: "Trading flows, AI advisor experience, and product direction.", initials: "VJ", accent: "from-emerald-400 to-blue-500" },
  { name: "Shivam Upadhyay", role: "Creator & Full-Stack Engineer", focus: "Market data, backend systems, portfolio logic, and platform reliability.", initials: "SU", accent: "from-purple-400 to-emerald-500" },
];

const PLAYBOOK_STEPS = [
  { title: "Scan", desc: "Spot movers, losers, and unusual momentum in one pass.", icon: <Radar size={22} /> },
  { title: "Research", desc: "Ask the AI assistant for context, risk, and possible setups.", icon: <MessageSquare size={22} /> },
  { title: "Backtest", desc: "Replay the idea before committing it to your simulator.", icon: <Activity size={22} /> },
  { title: "Track", desc: "Watch portfolio health, P&L, and exposure evolve live.", icon: <Target size={22} /> },
];

export default function LandingPage() {
  const { initTheme } = useThemeStore();

  useEffect(() => { initTheme(); }, [initTheme]);

  // Framer Motion variants
  const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
  const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };

  return (
    <div className="min-h-screen bg-bg-dark text-text-primary overflow-hidden font-sans">
      
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-bg-dark/80 backdrop-blur-md border-b border-bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary/20 flex items-center justify-center rounded-xl border border-primary/50">
                 <Bot className="text-primary" size={24}/>
              </div>
              <span className="font-black text-2xl tracking-tighter">FinovaX</span>
            </div>
            
            <div className="flex items-center space-x-6">
              <Link to="/login" className="font-bold text-sm tracking-widest uppercase hover:text-primary transition hidden sm:block">Sign In</Link>
              <Link to="/register" className="bg-primary text-bg-dark border border-primary px-6 py-2.5 rounded-xl font-bold tracking-widest uppercase hover:bg-transparent hover:text-primary transition shadow-xl shadow-primary/20">Get Started</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Scrolling Ticker (Below Nav) */}
      <div className="pt-20 bg-bg-dark border-b border-bg-surface overflow-hidden whitespace-nowrap flex relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-bg-dark to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-bg-dark to-transparent z-10 pointer-events-none"></div>
        <div className="flex w-max animate-marquee space-x-12 py-3 px-6 hover:[animation-play-state:paused]">
          {[...MOCK_TICKERS, ...MOCK_TICKERS, ...MOCK_TICKERS].map((tick, i) => (
            <div key={i} className="inline-flex items-center space-x-3 font-mono text-sm tracking-wide">
              <span className="font-extrabold text-text-primary">{tick.symbol}</span>
              <span className="text-text-muted">₹{tick.price}</span>
              <span className={tick.change.startsWith('+') ? 'text-green-500 font-bold' : 'text-red-500 font-bold'}>{tick.change}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative pt-8 pb-20 lg:pt-12 lg:pb-32">
        {/* Abstract Background Shapes */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] mix-blend-screen opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl mx-auto">
            <motion.div variants={fadeIn} className="inline-flex items-center space-x-2 bg-bg-card border border-bg-surface px-4 py-2 rounded-full mb-8 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Gemini 3.1 Powered Trading</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-6xl lg:text-8xl font-black mb-8 tracking-tighter leading-tight">
              Smarter Trading, <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Supercharged by AI.</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl lg:text-2xl text-text-muted mb-12 font-medium leading-relaxed max-w-3xl mx-auto">
              FinovaX is the ultimate fintech platform. Execute trades, visualize analytics, and get personalized portfolio advice from our cutting-edge AI Agent in real-time.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/register" className="w-full sm:w-auto bg-primary text-bg-dark text-lg px-10 py-5 rounded-2xl font-black tracking-widest uppercase hover:scale-105 transition transform shadow-2xl shadow-primary/30 flex items-center justify-center group">
                Begin Journey <ArrowRight size={20} className="ml-3 group-hover:translate-x-2 transition" />
              </Link>
              <Link to="/login" className="w-full sm:w-auto bg-bg-card border border-bg-surface text-lg px-10 py-5 rounded-2xl font-bold tracking-widest uppercase hover:bg-bg-surface transition transform flex items-center justify-center">
                Access Dashboard
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Top Gainers & Losers */}
      <div className="py-12 bg-bg-dark relative z-10 border-t border-bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-bg-card border border-bg-surface p-6 rounded-3xl shadow-xl hover:shadow-2xl transition">
              <h3 className="text-xl font-black mb-4 flex items-center text-text-primary"><TrendingUp className="mr-2 text-green-500" /> Top Gainers</h3>
              <div className="space-y-4">
                {TOP_GAINERS.map((stock, i) => (
                  <div key={i} className="flex justify-between items-center p-3 hover:bg-bg-surface rounded-xl transition cursor-pointer">
                    <span className="font-bold text-text-primary">{stock.symbol}</span>
                    <div className="text-right">
                      <div className="text-text-primary font-medium">₹{stock.price}</div>
                      <div className="text-green-500 font-bold flex items-center justify-end text-sm"><ArrowUpRight size={14} className="mr-1"/>{stock.change}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-bg-card border border-bg-surface p-6 rounded-3xl shadow-xl hover:shadow-2xl transition">
              <h3 className="text-xl font-black mb-4 flex items-center text-text-primary"><TrendingUp className="mr-2 text-red-500 transform rotate-180" /> Top Losers</h3>
              <div className="space-y-4">
                {TOP_LOSERS.map((stock, i) => (
                  <div key={i} className="flex justify-between items-center p-3 hover:bg-bg-surface rounded-xl transition cursor-pointer">
                    <span className="font-bold text-text-primary">{stock.symbol}</span>
                    <div className="text-right">
                      <div className="text-text-primary font-medium">₹{stock.price}</div>
                      <div className="text-red-500 font-bold flex items-center justify-end text-sm"><ArrowDownRight size={14} className="mr-1"/>{stock.change}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 bg-bg-card/50 border-t border-bg-surface relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-20">
            <h2 className="text-4xl font-black tracking-tight mb-4 text-text-primary">Next-Generation Capabilities</h2>
            <p className="text-text-muted text-lg font-medium">Everything you need to master the markets, built elegantly.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Bot size={36} className="text-primary"/>, title: "AI Portfolio Advisor", desc: "Get real-time health scores and actionable insights generated dynamically for your active holdings." },
              { icon: <TrendingUp size={36} className="text-blue-500"/>, title: "Advanced Analytics", desc: "Treemaps, CAGR metrics, Sharpe Ratios, and Volatility tracking visualized via beautiful interactive Recharts." },
              { icon: <Zap size={36} className="text-amber-500"/>, title: "Lightning Execution", desc: "Instant simulated order placements integrated closely with live Finnhub market feeds and candlestick history." },
              { icon: <MessageSquare size={36} className="text-purple-500"/>, title: "AI Assistant Chatbot", desc: "Have a conversation with your trading data. Ask finovaX for immediate insights and stock queries." },
              { icon: <Activity size={36} className="text-emerald-500"/>, title: "Hassle Free Trading", desc: "A clean, modern interface focused entirely on making your stock market journey as simple as possible." },
              { icon: <WalletCards size={36} className="text-rose-500"/>, title: "Portfolio Simulator", desc: "Build positions, manage cash, and review transaction history with a realistic paper-trading wallet." }
            ].map((feature, idx) => (
              <motion.div key={idx} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} whileHover={{ y: -10 }} className="bg-bg-dark border border-bg-surface p-10 rounded-3xl shadow-xl flex flex-col items-start group transition">
                <div className="bg-bg-card p-4 rounded-2xl border border-bg-surface mb-6 group-hover:scale-110 transition shrink-0 shadow-lg">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-3">{feature.title}</h3>
                <p className="text-text-muted leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Strategy Carousel */}
      <div className="py-24 bg-bg-dark border-t border-bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
            <div>
              <h2 className="text-4xl font-black tracking-tight mb-4 text-text-primary">Strategy Signals in Motion</h2>
              <p className="text-text-muted text-lg font-medium max-w-2xl">A richer market layer that turns raw prices into scan-ready ideas, risk checks, and AI-assisted trade plans.</p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { value: "12K+", label: "simulated orders" },
                { value: "38ms", label: "UI updates" },
                { value: "24/7", label: "AI guidance" }
              ].map((stat, idx) => (
                <motion.div key={idx} variants={fadeIn} className="bg-bg-card border border-bg-surface px-5 py-4 rounded-2xl shadow-lg">
                  <div className="text-2xl font-black text-primary">{stat.value}</div>
                  <div className="text-[11px] uppercase tracking-widest text-text-muted font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-bg-dark to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-bg-dark to-transparent z-10 pointer-events-none"></div>
            <div className="flex w-max gap-6 animate-carousel hover:[animation-play-state:paused]">
              {[...STRATEGY_CARDS, ...STRATEGY_CARDS].map((item, idx) => (
                <motion.div
                  key={`${item.title}-${idx}`}
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="w-[310px] sm:w-[380px] bg-bg-card border border-bg-surface p-7 rounded-3xl shadow-xl"
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className="p-3 rounded-2xl bg-bg-dark border border-bg-surface shadow-sm">{item.icon}</div>
                    <span className="font-mono text-sm font-black text-primary">{item.value}</span>
                  </div>
                  <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-2">{item.meta}</div>
                  <h3 className="text-2xl font-black text-text-primary mb-3">{item.title}</h3>
                  <p className="text-text-muted font-medium leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live Playbook */}
      <div className="py-24 bg-bg-card/40 border-t border-bg-surface relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
              <motion.h2 variants={fadeIn} className="text-4xl font-black tracking-tight mb-5 text-text-primary">One Trading Loop, Less Noise</motion.h2>
              <motion.p variants={fadeIn} className="text-text-muted text-lg font-medium leading-relaxed mb-8">
                FinovaX connects market discovery, AI research, backtesting, and portfolio tracking into a single workflow so every decision has context.
              </motion.p>
              <motion.div variants={fadeIn} className="grid grid-cols-2 gap-4">
                {[
                  { label: "Risk checks", value: "Built in" },
                  { label: "Paper wallet", value: "Ready" },
                  { label: "AI chat", value: "Contextual" },
                  { label: "Analytics", value: "Visual" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-bg-dark border border-bg-surface rounded-2xl p-5 shadow-lg">
                    <div className="text-xl font-black text-text-primary">{item.value}</div>
                    <div className="text-xs uppercase tracking-widest text-text-muted font-bold mt-1">{item.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={staggerContainer} className="relative">
              <div className="absolute inset-y-8 left-8 w-1 bg-gradient-to-b from-primary via-blue-500 to-purple-500 rounded-full hidden sm:block"></div>
              <div className="space-y-5">
                {PLAYBOOK_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.title}
                    variants={fadeIn}
                    whileHover={{ x: 8 }}
                    className="relative bg-bg-dark border border-bg-surface rounded-3xl p-6 sm:pl-24 shadow-xl"
                  >
                    <div className="sm:absolute sm:left-4 sm:top-1/2 sm:-translate-y-1/2 w-14 h-14 rounded-2xl bg-primary text-bg-dark flex items-center justify-center shadow-lg shadow-primary/20 mb-4 sm:mb-0">
                      {step.icon}
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl font-black text-text-primary">{step.title}</h3>
                      <span className="font-mono text-xs font-black text-text-muted">0{idx + 1}</span>
                    </div>
                    <p className="text-text-muted font-medium mt-2">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="py-24 bg-bg-dark border-t border-bg-surface relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-16">
            <h2 className="text-4xl font-black tracking-tight mb-4 text-text-primary">Your Journey to Alpha</h2>
            <p className="text-text-muted text-lg font-medium">Start trading with FinovaX in three simple steps.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary/10 via-primary/50 to-primary/10 -translate-y-1/2 z-0"></div>
            {[
              { step: "01", title: "Create Account", desc: "Sign up in under 2 minutes. Secure, fast, and completely free." },
              { step: "02", title: "AI Analysis", desc: "Let finovaX scan the markets, backtest strategies, and build your portfolio." },
              { step: "03", title: "Execute & Profit", desc: "Place simulated trades instantly and track your performance in real-time." }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-bg-card border-2 border-primary rounded-2xl flex items-center justify-center text-2xl font-black text-primary shadow-xl mb-6 shadow-primary/20">
                  {item.step}
                </div>
                <h3 className="text-2xl font-black mb-3">{item.title}</h3>
                <p className="text-text-muted font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="py-24 bg-bg-card/30 border-t border-bg-surface relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-16">
            <h2 className="text-4xl font-black tracking-tight mb-4 text-text-primary">Powered by Modern Tech</h2>
            <p className="text-text-muted text-lg font-medium">FinovaX is built on a robust, high-performance architecture.</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "React + Vite", desc: "Lightning fast frontend rendering", icon: <Code size={24} className="text-blue-500" /> },
              { name: "Gemini 3.1", desc: "Advanced AI inference & analysis", icon: <Bot size={24} className="text-purple-500" /> },
              { name: "Express.js", desc: "High-throughput backend API", icon: <Zap size={24} className="text-amber-500" /> },
              { name: "WebSockets", desc: "Real-time bidirectional data flow", icon: <Activity size={24} className="text-emerald-500" /> }
            ].map((tech, idx) => (
              <motion.div key={idx} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-bg-dark border border-bg-surface p-6 rounded-3xl shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition">
                <div className="mb-4 p-3 bg-bg-card rounded-2xl border border-bg-surface">
                  {tech.icon}
                </div>
                <h4 className="font-bold text-text-primary mb-2">{tech.name}</h4>
                <p className="text-xs text-text-muted font-medium">{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust & Security Band */}
      <div className="py-24 bg-bg-dark border-t border-bg-surface relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 items-stretch">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="bg-bg-card border border-bg-surface rounded-3xl p-8 lg:p-10 shadow-xl">
              <motion.div variants={fadeIn} className="w-14 h-14 rounded-2xl bg-primary text-bg-dark flex items-center justify-center shadow-lg shadow-primary/20 mb-7">
                <ShieldCheck size={28} />
              </motion.div>
              <motion.h2 variants={fadeIn} className="text-4xl font-black tracking-tight mb-5 text-text-primary">Built for Safe Learning</motion.h2>
              <motion.p variants={fadeIn} className="text-text-muted text-lg font-medium leading-relaxed">
                Practice with realistic market workflows while keeping the experience focused on simulation, discipline, and measurable improvement.
              </motion.p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { icon: <CheckCircle2 size={24} className="text-emerald-500" />, title: "Paper-first trading", desc: "Practice execution without direct real-money exposure." },
                { icon: <Layers3 size={24} className="text-blue-500" />, title: "Layered analytics", desc: "Blend portfolio health, price action, and strategy history." },
                { icon: <Trophy size={24} className="text-amber-500" />, title: "Progress signals", desc: "Learn from wins, misses, streaks, and drawdowns." },
                { icon: <Sparkles size={24} className="text-purple-500" />, title: "AI summaries", desc: "Turn dense data into readable next-step guidance." }
              ].map((item, idx) => (
                <motion.div key={idx} variants={fadeIn} whileHover={{ y: -6 }} className="bg-bg-card border border-bg-surface rounded-3xl p-7 shadow-xl">
                  <div className="w-12 h-12 rounded-2xl bg-bg-dark border border-bg-surface flex items-center justify-center mb-5">{item.icon}</div>
                  <h3 className="text-xl font-black text-text-primary mb-2">{item.title}</h3>
                  <p className="text-text-muted font-medium leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Testimonials Carousel */}
      <div className="py-24 bg-bg-card/40 border-t border-bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-14">
            <h2 className="text-4xl font-black tracking-tight mb-4 text-text-primary">Loved by Market Learners</h2>
            <p className="text-text-muted text-lg font-medium max-w-2xl mx-auto">A more complete landing page needs proof. These testimonials show the product as practical, approachable, and useful.</p>
          </motion.div>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-bg-card to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-bg-card to-transparent z-10 pointer-events-none"></div>
            <div className="flex w-max gap-6 animate-carousel-slow hover:[animation-play-state:paused]">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
                <motion.div key={`${item.name}-${idx}`} whileHover={{ y: -8 }} className="w-[320px] sm:w-[430px] bg-bg-dark border border-bg-surface rounded-3xl p-8 shadow-xl">
                  <div className="flex items-center gap-1 text-amber-500 mb-6">
                    {Array.from({ length: item.rating }).map((_, starIdx) => <Star key={starIdx} size={18} fill="currentColor" />)}
                  </div>
                  <p className="text-text-primary text-lg font-bold leading-relaxed mb-8">"{item.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 text-primary flex items-center justify-center font-black">
                      {item.name.split(' ').map(part => part[0]).join('')}
                    </div>
                    <div>
                      <div className="font-black text-text-primary">{item.name}</div>
                      <div className="text-sm text-text-muted font-bold">{item.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Creators */}
      <div className="py-24 bg-bg-dark border-t border-bg-surface relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-bg-card border border-bg-surface shadow-lg mb-6">
              <Users className="text-primary" size={26} />
            </div>
            <h2 className="text-4xl font-black tracking-tight mb-4 text-text-primary">Meet the Creators</h2>
            <p className="text-text-muted text-lg font-medium max-w-2xl mx-auto">FinovaX is shaped by builders who care about making trading education feel powerful, modern, and accessible.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CREATORS.map((creator) => (
              <motion.div
                key={creator.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeIn}
                whileHover={{ y: -10 }}
                className="relative bg-bg-card border border-bg-surface rounded-3xl p-8 lg:p-10 shadow-xl overflow-hidden"
              >
                <div className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${creator.accent}`}></div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${creator.accent} text-white flex items-center justify-center text-3xl font-black shadow-2xl`}>
                    {creator.initials}
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-text-primary">{creator.name}</h3>
                    <p className="text-primary font-black mt-1">{creator.role}</p>
                  </div>
                </div>
                <p className="text-text-muted text-lg font-medium leading-relaxed mt-7">{creator.focus}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {["Product", "Engineering", "Fintech"].map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-xl bg-bg-dark border border-bg-surface text-xs font-black uppercase tracking-widest text-text-muted">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="py-24 bg-bg-dark border-t border-bg-surface relative">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-16">
            <h2 className="text-4xl font-black tracking-tight mb-4 text-text-primary">Frequently Asked Questions</h2>
            <p className="text-text-muted text-lg font-medium">Got questions? We've got answers.</p>
          </motion.div>
          <div className="space-y-4">
            {[
              { q: "Is FinovaX free to use?", a: "Yes! Our core platform is completely free, simulating trades with real-time market data." },
              { q: "How accurate is the AI Advisor?", a: "finovaX uses state-of-the-art models (Gemini 3.1) trained on vast financial data, providing highly logical insights, though it is not financial advice." },
              { q: "Can I trade with real money?", a: "Currently, FinovaX operates as a highly realistic paper-trading simulator to help you hone your strategies safely." }
            ].map((faq, idx) => (
              <motion.div key={idx} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-bg-card border border-bg-surface p-6 rounded-2xl shadow-md">
                <h4 className="text-lg font-bold text-text-primary flex items-center mb-2"><HelpCircle size={18} className="text-primary mr-3" /> {faq.q}</h4>
                <p className="text-text-muted font-medium ml-7">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="py-32 relative">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-[3rem] p-12 lg:p-20 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight mb-6 relative z-10">Ready to outsmart the market?</h2>
          <p className="text-text-muted text-xl mb-10 font-medium relative z-10 max-w-2xl mx-auto">Join the new era of fintech trading where artificial intelligence fuels your every alpha-generating decision.</p>
          <Link to="/register" className="inline-block bg-primary text-bg-dark text-lg px-12 py-5 rounded-2xl font-black tracking-widest uppercase hover:scale-105 transition transform shadow-2xl shadow-primary/30 relative z-10">
            Create Free Account
          </Link>
        </div>
      </div>

      {/* Footer System */}
      <footer className="bg-bg-card border-t border-bg-surface pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 mb-16">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-primary/20 flex items-center justify-center rounded-lg border border-primary/50">
                   <Zap className="text-primary" size={18}/>
                </div>
                <span className="font-black text-xl tracking-tighter">FinovaX</span>
              </div>
              <p className="text-text-muted text-sm font-medium leading-relaxed mb-6">
                Institutional-grade technology, bringing advanced quantitative analytics and machine learning directly to retail traders in India.
              </p>
            </div>
            
            <div>
              <h4 className="font-black text-text-primary tracking-widest uppercase text-xs mb-6">Platform</h4>
              <ul className="space-y-4">
                <li><Link to="/login" className="text-text-muted text-sm hover:text-primary transition font-medium">Terminal Edge</Link></li>
                <li><Link to="/login" className="text-text-muted text-sm hover:text-primary transition font-medium">Backtesting Engine</Link></li>
                <li><Link to="/login" className="text-text-muted text-sm hover:text-primary transition font-medium flex items-center">AI Advisor <span className="ml-2 bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded font-bold">NEW</span></Link></li>
                <li><a href="#" className="text-text-muted text-sm hover:text-primary transition font-medium">Market Feeds</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-text-primary tracking-widest uppercase text-xs mb-6">Resources</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-text-muted text-sm hover:text-primary transition font-medium">Documentation</a></li>
                <li><a href="#" className="text-text-muted text-sm hover:text-primary transition font-medium">API Endpoints</a></li>
                <li><a href="#" className="text-text-muted text-sm hover:text-primary transition font-medium">Server Status</a></li>
                <li><a href="#" className="text-text-muted text-sm hover:text-primary transition font-medium mt-4 flex items-center"><Activity size={14} className="mr-2 text-green-500"/> All systems functional</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-text-primary tracking-widest uppercase text-xs mb-6">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/about-us" className="text-text-muted text-sm hover:text-primary transition font-medium">About Us</Link></li>
                <li><Link to="/careers" className="text-text-muted text-sm hover:text-primary transition font-medium">Careers</Link></li>
                <li><Link to="/privacy-policy" className="text-text-muted text-sm hover:text-primary transition font-medium">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-text-muted text-sm hover:text-primary transition font-medium">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-bg-surface flex flex-col md:flex-row justify-center items-center">
            <p className="text-text-muted text-sm font-medium mb-4 md:mb-0">
              © {new Date().getFullYear()} FinovaX Trading Systems. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
