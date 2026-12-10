import { Button } from "./ui/button";
import { Link } from "react-router-dom";

export function SidebarButton({ to, children }) {
  return (
    <Button variant={"outline"}>
      <Link to={to}>{children}</Link>
    </Button>
  );
}

export function Sidebar() {
  return (
    <div className="flex max-w-1/5 flex-col gap-2 bg-card p-4">
      <SidebarButton to="/">Yoga</SidebarButton>
      <SidebarButton to="/">Pranayama</SidebarButton>
      <SidebarButton to="/">mudra</SidebarButton>
      <SidebarButton to="/">ayurveda</SidebarButton>
      <SidebarButton to="/">jyotish</SidebarButton>
      <SidebarButton to="/">Sanskrit</SidebarButton>
      <SidebarButton to="/">Itihaas</SidebarButton>
      <SidebarButton to="/">Kala</SidebarButton>
      <SidebarButton to="/">Granths</SidebarButton>
      <SidebarButton to="/">Sahitya</SidebarButton>
      <SidebarButton to="/">Personalities</SidebarButton>
      <SidebarButton to="/">Books</SidebarButton>
      <SidebarButton to="/links">Links</SidebarButton>
    </div>
  );
}
