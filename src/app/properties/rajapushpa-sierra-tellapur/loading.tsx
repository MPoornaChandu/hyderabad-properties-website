import { DetailSkeleton } from "@/components/StateBlocks";

export default function PropertyDetailLoading() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <DetailSkeleton />
    </section>
  );
}
