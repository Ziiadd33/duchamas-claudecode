interface SectionGradientProps {
  from: "dark" | "light";
  to: "dark" | "light";
  height?: "sm" | "md" | "lg";
}

const SectionGradient = ({ from, to, height = "md" }: SectionGradientProps) => {
  const heightClasses = {
    sm: "h-16 md:h-24",
    md: "h-24 md:h-32",
    lg: "h-32 md:h-40",
  };

  const gradientClasses = {
    "dark-light": "bg-gradient-to-b from-background to-white",
    "light-dark": "bg-gradient-to-b from-white to-background",
    "dark-dark": "bg-gradient-to-b from-background to-secondary",
    "light-light": "bg-gradient-to-b from-white to-gray-50",
  };

  const key = `${from}-${to}` as keyof typeof gradientClasses;

  return <div className={`${heightClasses[height]} ${gradientClasses[key]}`} />;
};

export default SectionGradient;
