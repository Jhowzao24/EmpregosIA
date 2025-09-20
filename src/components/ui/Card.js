// src/components/ui/card.js
export function Card({ children }) {
  return (
    <div style={{
      border: "1px solid #000",
      borderRadius: "12px",
      margin: "10px",
      padding: "10px",
      backgroundColor: "#f9f9f9"
    }}>
      {children}
    </div>
  );
}

export function CardContent({ children }) {
  return <div style={{ padding: "8px" }}>{children}</div>;
}
