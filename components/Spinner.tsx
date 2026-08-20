import { Sparkles } from "lucide-react";

interface SpinnerProps {
  text?: string;
}

export default function Spinner({
  text = "Loading...",
}: SpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="rounded-full bg-amber-100 p-5 shadow-lg">
        <Sparkles
          size={38}
          className="animate-spin text-amber-600"
        />
      </div>

      <p className="mt-5 text-lg font-medium text-gray-700">
        {text}
      </p>
    </div>
  );
}