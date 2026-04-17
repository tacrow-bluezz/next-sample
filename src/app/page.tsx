import type { Metadata } from "next";
import KvDefault from "@/components/Kv/Default";
import RequestForInformation from "@/components/organisms/RequestForInformation";
import Quality from "./components/Static/Quality";
import ReasonForSelection from "./components/Static/ReasonForSelection";

export const metadata: Metadata = {
  title: "ホーム | 葬儀場・葬儀プラン検索サイト",
  description: "お客様に最適な葬儀場とプランをご提案します。初めての方も安心してご利用いただけます。",
};

export default function Home() {
  return (
    <>
      <KvDefault />
      
      <RequestForInformation />

      <Quality />

      <ReasonForSelection />
    </>
  );
}
