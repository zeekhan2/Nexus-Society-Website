export default function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <img
      src="/Logo.png"
      alt="NEXUS SOCIETY"
      className={className}
    />
  );
}
