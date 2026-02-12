import { Children } from "react";

export default function Home() {
  const sampleProduct = {
    name: "Ухаалаг гар утас",
    price: "2,500,000",
    image: "https://via.placeholder.com/250",
  };

  return (
    <main style={{ padding: "50px" }}>
      <h1>Манай дэлгүүр</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Props дамжуулж буй хэсэг */}
        <div
          style={{ border: "1px solid #ccc", padding: "20px", width: "250px" }}
        >
          <img
            src={sampleProduct.image}
            alt={sampleProduct.name}
            style={{ width: "100%" }}
          />
          <h2>{sampleProduct.name}</h2>
          <p>Үнэ: {sampleProduct.price}₮</p>
        </div>
        {/* Та энд өөр бүтээгдэхүүнүүдийг нэмэх боломжтой */}
      </div>
    </main>
  );
}
