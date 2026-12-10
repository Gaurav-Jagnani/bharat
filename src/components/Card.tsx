import { Button } from "./ui/button";
export function Card({ className = "", to = "", children }) {
  return (
    <div
      onClick={() => window.open(to, "_blank")}
      className={`${className} cursor-pointer rounded-lg border shadow-md`}
    >
      {to && (
        <img
          className="object-topd h-36 w-full object-cover"
          src={`/thumbnails/${to.replace(/\/$/, "").replaceAll(/[\/:]/g, "_")}.png`}
        />
      )}
      {/* <iframe src={to} loading="lazy" /> */}
      <div className="p-2 text-sm">{children}</div>
    </div>
  );
}
