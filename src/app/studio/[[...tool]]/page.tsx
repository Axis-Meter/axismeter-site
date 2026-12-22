import { Studio } from "./Studio";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return (
    <div className="fixed inset-0 z-[100] bg-white">
      <Studio />
    </div>
  );
}
