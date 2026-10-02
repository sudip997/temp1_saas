import { cn } from "@/lib/utils";

export const BentoCard = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "border border-gray-200/80 dark:border-gray-800 rounded-xl",
        className,
      )}
    >
      {children}
    </div>
  );
};
