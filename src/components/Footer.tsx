const LINK_GROUPS = [
  {
    title: "Shop",
    links: ["Phones", "Accessories", "Smart Watches", "Audio", "Gaming"],
  },
  {
    title: "Company",
    links: ["About", "Story", "Careers", "Press"],
  },
  {
    title: "Support",
    links: ["Contact", "Shipping", "Warranty", "FAQ"],
  },
];

const SOCIALS = ["Instagram", "X", "TikTok", "YouTube"];

export default function Footer() {
  return (
    <footer className="relative border-t" style={{ borderColor: "var(--hairline)" }}>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="font-display text-xl uppercase tracking-[0.28em] text-[var(--fg)]">
              Darlingtee Hub
            </span>
            <p className="mt-4 max-w-xs text-sm text-[var(--fg-muted)]">
              Premium phones, accessories, and gadgets — designed to feel as
              good as they perform.
            </p>
          </div>

          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <span className="font-mono text-xs uppercase tracking-widest2 text-[var(--gold)]">
                {group.title}
              </span>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="focus-ring text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--gold)]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-14 flex flex-col items-center justify-between gap-4 border-t pt-8 text-sm text-[var(--fg-muted)] md:flex-row"
          style={{ borderColor: "var(--hairline)" }}
        >
          <span>© {new Date().getFullYear()} Darlingtee Hub. All rights reserved.</span>
          <div className="flex gap-5">
            {SOCIALS.map((social) => (
              <a
                key={social}
                href="#"
                className="focus-ring transition-colors hover:text-[var(--gold)]"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
