export function Input({
  type,
  placeholder,
  autoComplete
}: {
  type: string;
  placeholder: string;
  autoComplete: string;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      required
      autoComplete={autoComplete}
      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-purple-400/50 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
    />
  );
}
