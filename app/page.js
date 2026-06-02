export default function Home() {
  const toys = [
    {
      id: 1,
      name: "Transformers Optimus Prime",
      price: "$75",
      image:
        "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600",
    },
    {
      id: 2,
      name: "LEGO Star Wars Set",
      price: "$120",
      image:
        "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600",
    },
    {
      id: 3,
      name: "Hot Wheels Collection",
      price: "$45",
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600",
    },
  ];

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Toys N Collectibles</h1>
      <p>Buy, sell, and trade toys and collectibles.</p>

      <button
        style={{
          background: "#000",
          color: "#fff",
          padding: "12px 20px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          marginBottom: "30px",
        }}
      >
        Add Listing
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {toys.map((toy) => (
          <div
            key={toy.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <img
              src={toy.image}
              alt={toy.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "15px" }}>
              <h3>{toy.name}</h3>
              <p>{toy.price}</p>

              <button
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#0070f3",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                }}
              >
                View Listing
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
