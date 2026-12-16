import MainHeader from "@/components/header/MainHeader";
import MainFooter from "@/components/footer/MainFooter";
import FixedContact from "@/components/common/FixedContact";

// Site chrome for regular pages; not-found.tsx sits outside this group and renders bare.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MainHeader />
      {children}
      <FixedContact />
      <MainFooter />
    </>
  );
}
