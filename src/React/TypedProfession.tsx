import { useEffect, useState } from "react";

const professions = [
  "Software Developer",
  "Frontend Developer",
  "Web Developer",
  "UI Engineer",
];

const TypedProfession = () => {
  const [professionIndex, setProfessionIndex] = useState(0);
  const [text, setText] = useState(professions[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const profession = professions[professionIndex];
    const isComplete = text === profession;
    const isEmpty = text.length === 0;

    const delay = isComplete && !deleting ? 1500 : isEmpty && deleting ? 350 : deleting ? 55 : 100;
    const timeout = window.setTimeout(() => {
      if (isComplete && !deleting) {
        setDeleting(true);
      } else if (isEmpty && deleting) {
        setProfessionIndex((index) => (index + 1) % professions.length);
        setDeleting(false);
      } else if (deleting) {
        setText((current) => current.slice(0, -1));
      } else {
        setText(profession.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, professionIndex, text]);

  return (
    <p
      className="mt-3 md:mt-4 min-h-7 text-lg md:text-xl font-medium text-[var(--sec)]"
    >
      <span>{text}</span>
      <span className="ml-1 inline-block h-5 w-0.5 translate-y-0.5 bg-[var(--sec)] motion-safe:animate-pulse" aria-hidden="true" />
    </p>
  );
};

export default TypedProfession;
