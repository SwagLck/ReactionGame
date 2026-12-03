export default function Input({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="h-14 w-full rounded-xl border border-border-strong bg-tile px-4 text-text-primary
       placeholder:text-text-muted focus:border-border-focus focus:outline-none"
    />
  );
}