export default function Card({ title, value }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl text-white">
      <h2 className="text-sm">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}