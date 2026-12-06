import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/experience", label: "Experience" },
  { path: "/projects", label: "Projects" },
  { path: "https://yogendra-17.github.io/journal-y/", label: "Articles", external: true },
];

export const Navigation = () => {
  const location = useLocation();

  return (
    <header className="border-b border-border">
      <nav aria-label="Main navigation" className="container max-w-4xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link to="/" className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
          Yogendra Sankhla
        </Link>
        
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {navItems.slice(1).map((item) => (
            item.external ? (
              <a
                key={item.path}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                aria-current={location.pathname === item.path ? "page" : undefined}
                className={cn(
                  "text-sm transition-colors",
                  location.pathname === item.path
                    ? "font-semibold text-primary underline underline-offset-4"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          ))}
        </div>
      </nav>
    </header>
  );
};
