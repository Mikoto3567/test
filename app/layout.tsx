import type { Metadata } from "next";
import "./layout.css"; // External CSS-ээ энд import хийнэ

export const metadata: Metadata = {
  title: "Миний Next.js Дэлгүүр",
  description: "Компонент суурьтай вэб сайт",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn">
      <body>
        <div className="main-container">
          {/* Толгой хэсэг - Бүх хуудсанд харагдана */}
          <header>
            <div className="logo">
              <h2 style={{ margin: 0 }}>MyStore</h2>
            </div>
            <nav>
              <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
                <li>Нүүр</li>
                <li>Бүтээгдэхүүн</li>
                <li>Холбоо барих</li>
              </ul>
            </nav>
          </header>

          {/* Хуудас бүрийн агуулга энд орж ирнэ */}
          <main>{children}</main>

          {/* Хөл хэсэг */}
          <footer>
            <p>© 2026 Бүх эрх хуулиар хамгаалагдсан.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
