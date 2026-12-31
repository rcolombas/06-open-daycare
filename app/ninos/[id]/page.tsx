import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChildProfile from "@/components/child-profile";
import { ChevronLeftIcon } from "@/components/icons";
import { getKid } from "@/components/kids-data";
import Sidebar from "@/components/sidebar";

export const metadata: Metadata = {
  title: "OpenDayCare · Mateo Fernández",
};

export function generateStaticParams() {
  return [{ id: "mateo" }];
}

export default async function KidProfilePage({ params }: PageProps<"/ninos/[id]">) {
  const { id } = await params;
  const kid = getKid(id);

  if (!kid?.profile) {
    notFound();
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F6ECDF" }}>
      <Sidebar active="kids" />

      <main style={{ flex: 1, minWidth: 0, height: "100vh", overflowY: "auto" }}>
        <div
          style={{
            maxWidth: 820,
            width: "100%",
            margin: "0 auto",
            padding: "34px 40px 80px",
          }}
        >
          <Link
            href="/ninos"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              color: "#94887B",
              fontWeight: 700,
              fontSize: 14,
              marginBottom: 20,
            }}
          >
            <ChevronLeftIcon />
            Volver a Niños
          </Link>

          <ChildProfile kid={kid} profile={kid.profile} />
        </div>
      </main>
    </div>
  );
}
