import { cn } from "@/lib/utils";

export const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn("max-w-5xl mx-auto px-4 md:py-3 relative z-10", className)}
    >
      {children}
    </div>
  );
};
