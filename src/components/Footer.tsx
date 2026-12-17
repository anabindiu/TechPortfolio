import { profile } from "../data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#efe6eb] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-[#4e4658] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>{profile.copyright}</p>
        <p>
          Built with <span className="font-semibold text-[#6f4df0]">code</span> and{" "}
          <span className="font-semibold text-[#b5683c]">coffee</span>.
        </p>
      </div>
    </footer>
  );
}
