import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  urduTitle?: string;
  urduSubtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({ title, subtitle, urduTitle, urduSubtitle, centered = false, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10", centered && "text-center", className)}>
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-1">
        {title}
      </h2>
      {urduTitle && (
        <p className="font-urdu text-2xl text-accent mb-3 leading-relaxed" dir="rtl">
          {urduTitle}
        </p>
      )}
      {subtitle && (
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed" style={centered ? { marginLeft: "auto", marginRight: "auto" } : undefined}>
          {subtitle}
        </p>
      )}
      {urduSubtitle && (
        <p className="font-urdu text-base text-muted-foreground max-w-2xl mt-1 leading-relaxed" dir="rtl" style={centered ? { marginLeft: "auto", marginRight: "auto" } : undefined}>
          {urduSubtitle}
        </p>
      )}
      <div className={cn(
        "h-1 w-20 bg-accent mt-4 rounded-full",
        centered && "mx-auto"
      )} />
    </div>
  );
}
