export default function SideFade({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-x-0 bg-linear-to-r from-background via-transparent to-background">
      {children}
    </div>
  );
}
