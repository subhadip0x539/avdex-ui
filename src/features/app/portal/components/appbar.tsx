import { Banner } from "./banner";

export function Appbar() {
  return (
    <header
      className="border-b px-4 min-h-16 flex items-center"
    >
      <div className="block md:hidden">
        <Banner />
      </div>
    </header >
  );
}
