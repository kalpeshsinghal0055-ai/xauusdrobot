import { m as motion } from "framer-motion";
const stats = [
  { value: 2, suffix: "", label: "Platforms — MT4 & MT5" },
  { value: 24, suffix: "/5", label: "Auto Trading" },
  { value: 100, suffix: "%", label: "Free — All Algos" },
  { value: 0, suffix: "", label: "Subscription Fees" },
];

export default function StatsBar() {
  return (
    <section className="relative py-8 border-y border-gold/10 bg-card/50 backdrop-blur-sm">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-gold/10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center px-4"
            >
              <div className="font-serif text-3xl lg:text-4xl font-bold text-gold mb-1">
                <span className="tabular-nums">{stat.value.toLocaleString()}{stat.suffix}</span>
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
