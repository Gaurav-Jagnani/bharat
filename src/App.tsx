import { Button } from "./components/ui/button";
import { Card } from "./components/Card";
import { Input } from "./components/ui/input";
import { useTheme } from "@/components/theme-provider";

import { Link, BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex h-16 justify-between p-4 shadow-md">
      <p className="text-4xl font-extrabold">Bharat</p>

      <Input className="w-1/3" placeholder="Search anything" />
      <p onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        {theme === "light" ? <Moon /> : <Sun />}
      </p>
    </div>
  );
}

function SidebarButton({ to, children }) {
  return (
    <Button variant={"outline"}>
      <Link to={to}>{children}</Link>
    </Button>
  );
}
function Sidebar() {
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
function PageContent({ children }) {
  return <div className="flex-1 bg-background p-4">{children}</div>;
}

function Links() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <Card className="" to="https://www.brhat.in/">
        Brhat
      </Card>
      <Card to="https://hyperquest.in/">hyperquest</Card>
    </div>
  );
}

function Home() {
  return <div className="rounded-lg border bg-card p-4 shadow-md">Home</div>;
}

export default function App() {
  return (
    <div className="flex min-h-screen w-full">
      <Router>
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <Header />
          <PageContent>
            <Routes>
              <Route path="/" element={<Home />}></Route>
              <Route path="/links" element={<Links />}></Route>
            </Routes>
          </PageContent>
        </div>
      </Router>
    </div>
  );
}
