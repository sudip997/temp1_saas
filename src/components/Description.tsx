import { cn } from "@/lib/utils";

export const Description = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        "mt-4 text-base text-neutral-500 dark:text-neutral-400 max-w-md mx-auto",
        className,
      )}
    >
      {children}
    </p>
  );
};
