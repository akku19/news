export default function AdSpace({ size }: { size: "small" | "medium" | "large" }) {
  const height = size === "large" ? "h-80" : size === "medium" ? "h-60" : "h-40";
  return (
    <div className={`bg-gray-200 border border-dashed border-gray-400 flex items-center justify-center ${height} rounded-lg`}>
      <span className="text-gray-500 text-sm">Ad Space ({size})</span>
    </div>
  );
}
