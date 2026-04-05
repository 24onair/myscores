const items = [
  { label: "홈", active: true },
  { label: "탐색" },
  { label: "등록" },
  { label: "마이" },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="주요 이동">
      {items.map((item) => (
        <a key={item.label} href="#" className={item.active ? "active" : undefined}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
