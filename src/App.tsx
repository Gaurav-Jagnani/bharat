import { Card } from "./components/Card";
import { Input } from "./components/ui/input";
import { useTheme } from "@/components/theme-provider";
import { Sidebar } from "./components/sidebar";
import { Link, BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Sun, Moon } from "lucide-react";

function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex h-16 justify-between p-4 shadow-md">
      <Link to="/">
        <p className="text-4xl font-extrabold">Bharat</p>
      </Link>

      <Input className="w-1/3" placeholder="Search anything" />
      <p onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        {theme === "light" ? <Moon /> : <Sun />}
      </p>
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
  return (
    <div className="grid grid-cols-4 gap-4 rounded-lg border bg-card p-4 shadow-md">
      {new Array(15).fill(0).map((x) => (
        <Card className="" to="https://www.brhat.in/">
          Brhat
        </Card>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen w-full">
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
      </div>
    </Router>
  );
}
