import { StarBorder } from "@/components/ui/star-border";

type JoinChapterButtonProps = {
  readonly className?: string;
  readonly onClick?: () => void;
};

export function JoinChapterButton({
  className,
  onClick,
}: JoinChapterButtonProps) {
  return (
    <StarBorder
      href="/#contact"
      onClick={onClick}
      speed="4.2s"
      thickness={2.7}
      className={className}
    >
      JOIN CHAPTER
    </StarBorder>
  );
}
