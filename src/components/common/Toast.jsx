import { useEffect } from "react";

export default function Toast({ msg, type, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`toast ${type}`}>
      {type === "success" ? "✅" : "❌"} {msg}
    </div>
  );
}