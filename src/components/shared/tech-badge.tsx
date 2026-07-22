import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TechBadgeProps = {
    label: string;
    className?: string;
};

export function TechBadge({ label, className }: TechBadgeProps) {
    return (
        <Badge
            variant="outline"
            className={cn(
                "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10",
                className
            )}
        >
            {label}
        </Badge>
    );
}