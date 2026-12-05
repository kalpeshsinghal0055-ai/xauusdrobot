import { m as motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 overflow-hidden"
      aria-label="XAUUSD Robot - Free Gold EA for MT5"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-gold-vault.webp"
          srcSet="/images/hero-gold-vault-828.webp 828w, /images/hero-gold-vault.webp 1680w"
          sizes="100vw"
          width={1680}
          height={720}
          alt="Gold vault background - XAUUSD algo trading"
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-3xl">
          {/* Live Badge */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald/30 bg-emerald/5 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
            <span className="text-emerald text-sm font-medium tracking-wider uppercase">
              AI Algo — Live Trading Active
            </span>
          </motion.div>

          {/* Main Heading - H1 for SEO */}
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] mb-6"
          >
            <span className="text-foreground">Free XAUUSD</span>
            <br />
            <span className="gold-shimmer">Gold Trading</span>
            <br />
            <span className="text-foreground/80">Robot for MT5</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg lg:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed"
          >
            <strong className="text-foreground">AI-powered XAUUSD Expert Advisor</strong> — a
            free gold trading bot for MetaTrader 4 & MT5. Download our algo completely{" "}
            <strong className="text-gold">free</strong> — just open a broker account via our
            affiliate link. No subscriptions. No hidden fees.{" "}
            <em>Pure algorithmic gold trading.</em>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="https://t.me/xauusdrobot_bot?start=ea"
              target="_blank"
              rel="noopener"
              className="group px-8 py-4 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-background font-bold text-base rounded transition-all duration-300 hover:shadow-xl hover:shadow-gold/25 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
            >
              <span>⚡</span> OPEN ACCOUNT &amp; GET THE ALGO
            </a>
            <a
              href="https://t.me/BBFxAi_Community"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-gradient-to-r from-gold via-gold-light to-gold text-background font-bold text-base rounded transition-all duration-300 hover:shadow-2xl hover:shadow-gold/50 hover:scale-[1.05] active:scale-[0.98] flex items-center gap-2 ring-2 ring-gold/60 ring-offset-2 ring-offset-background animate-pulse hover:animate-none"
            >
              <span>🚀</span> JOIN BBFXAI COMMUNITY
            </a>
            <a
              href="https://t.me/xauusdrobot_bot?start=support"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-gold/30 text-gold font-semibold text-base rounded hover:bg-gold/5 hover:border-gold/60 transition-all duration-300 flex items-center gap-2"
            >
              <span>💬</span> TALK TO US
            </a>
          </motion.div>

          {/* Verified records */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8"
          >
            <a
              href="/verified-results/"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-emerald/30 bg-emerald/5 text-sm text-emerald hover:bg-emerald/10 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald" />
              <span className="font-medium">Three live accounts, published in full</span>
              <span className="text-emerald/70">→</span>
            </a>
          </motion.div>

          {/* License key contact */}
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-5 text-sm text-muted-foreground"
          >
            Your license key is issued with the EA when your{" "}
            <a
              href="https://t.me/xauusdrobot_bot?start=ea"
              target="_blank"
              rel="noopener"
              className="text-gold font-semibold hover:underline"
            >
              request is approved
            </a>
            {" "}— or ask{" "}
            <a
              href="https://t.me/xauusdrobot_bot?start=support"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold font-semibold hover:underline"
            >
              @BBFx_Ai on Telegram
            </a>
          </motion.p>
          <p className="mt-3 text-xs text-muted-foreground/80 max-w-xl">
            The EA is free because we earn a commission from the partner broker. Trading gold
            with leverage carries a high risk of loss; past results do not guarantee future returns.
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-gold/30 flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-3 rounded-full bg-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
