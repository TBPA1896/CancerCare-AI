import { Lightbulb } from "lucide-react";

interface InsightBoxProps {
  title?: string;
  children: React.ReactNode;
}

const InsightBox = ({ title = "AI Insight", children }: InsightBoxProps) => {
  return (
    <div className="insight-box">
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb className="w-4 h-4 text-accent" />
        <span className="text-xs font-semibold uppercase tracking-wider text-accent">{title}</span>
      </div>
      <div className="text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
};

export default InsightBox;
