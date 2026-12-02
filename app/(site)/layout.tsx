import "../home-design.css";
import DesignHeader from "@/components/design/DesignHeader";
import DesignFooter from "@/components/design/DesignFooter";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="ag">
      <DesignHeader />
      <main id="main">{children}</main>
      <DesignFooter />
      <WhatsAppFab />
    </div>
  );
}
