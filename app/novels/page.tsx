import Breadcrumb from "@/components/common/breadcrumb";
import NavDrawer from "@/components/common/navdrawer";

export default function Novels() {
  return (
    <NavDrawer pageTitle={<Breadcrumb />}>
      <main>novels</main>
    </NavDrawer>
  );
}
