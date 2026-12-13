import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Button } from "@/components/ui/button";
import { useNavigate, NavLink, Link } from "react-router-dom";
import { Calendar, GraduationCap, Wrench, BookOpen, Music2, Menu, LogOut } from "lucide-react";
import logo from "@/assets/MusicConnectsLogo.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import ModeSwitcher from "@/components/ModeSwitcher";

const links = [
  { to: "/practice", name: "Practice", mobileName: "Practice", icon: Music2 },
  { to: "/find-raag", name: "Find a Raag", mobileName: "Find Raag", icon: Wrench },
  { to: "/classes", name: "Classes", mobileName: "Classes", icon: GraduationCap },
  { to: "/events", name: "Events", mobileName: "Events", icon: Calendar },
];

export default function Nav() {
  const { user, session, signOut } = useAuth();
  const { isAdmin } = useUserRoles(user?.id);
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!user) return;

    const loadUserInfo = async () => {
      try {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("user_id", user.id)
          .maybeSingle();

        if (profileData?.full_name) setFullName(profileData.full_name);

        const { data: artistData } = await supabase
          .from("artists")
          .select("image_url")
          .eq("user_id", user.id)
          .maybeSingle();

        if (artistData?.image_url) {
          setAvatarUrl(artistData.image_url);
        } else if (user.user_metadata?.avatar_url) {
          setAvatarUrl(user.user_metadata.avatar_url);
        }
      } catch (error) {
        console.error("Error loading user info:", error);
      }
    };

    loadUserInfo();
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
      isActive ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-muted-foreground hover:text-foreground"
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-12 items-center gap-3 px-4 py-3 rounded-lg transition-all text-base ${
      isActive ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-muted-foreground hover:text-foreground"
    }`;

  const bottomNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium ${
      isActive ? "text-primary" : "text-muted-foreground"
    }`;

  const accountLinks = [
    { to: "/class-hub", name: "My class" },
    { to: "/teacher", name: "Your teaching" },
    { to: "/progress", name: "My progress" },
    { to: "/circles", name: "Raag Circles" },
    { to: "/knowledge", name: "Knowledge" },
    { to: "/plans", name: "Plans" },
    { to: "/settings", name: "Settings" },
    ...(isAdmin ? [{ to: "/admin", name: "Admin" }] : []),
  ];

  return (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <nav className="sticky top-0 z-50 border-b bg-background/95 pt-[env(safe-area-inset-top)] backdrop-blur" aria-label="Main navigation">
        <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-3 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
          <div className="flex items-center gap-5">
            <Link to="/" aria-label="Raag Connect home" className="flex items-center gap-2">
              <img src={logo} alt="" className="h-8 w-8" />
              <span className="text-lg font-semibold">Raag Connect</span>
            </Link>
            <div className="hidden gap-1 lg:flex">
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} className={navLinkClass}>
                  <link.icon className="h-4 w-4" />
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ModeSwitcher />
            {user && session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button aria-label="Account menu" className="flex min-h-11 min-w-11 items-center justify-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={avatarUrl} alt="" />
                      <AvatarFallback>{fullName ? fullName.charAt(0).toUpperCase() : user.email?.charAt(0).toUpperCase() || "U"}</AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-36 truncate text-sm xl:block">{fullName || user.email}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  {accountLinks.map((link) => (
                    <DropdownMenuItem key={link.to} asChild>
                      <Link to={link.to}>{link.name}</Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="outline" size="sm" className="min-h-11">
                <Link to="/login">Sign In</Link>
              </Button>
            )}
          </div>
        </div>
      </nav>

      <nav className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden" aria-label="Mobile navigation">
        <div className="grid grid-cols-5 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={bottomNavLinkClass}>
              <link.icon className="h-5 w-5" aria-hidden="true" />
              <span className="truncate">{link.mobileName}</span>
            </NavLink>
          ))}
          <button
            type="button"
            className={`flex min-h-16 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium ${mobileMenuOpen ? "text-primary" : "text-muted-foreground"}`}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
            Menu
          </button>
        </div>
      </nav>

      <SheetContent side="right" className="w-72 pb-[env(safe-area-inset-bottom)]">
        <div className="mt-6 flex flex-col gap-2">
          {[
            ...links,
            { to: "/knowledge", name: "Knowledge", icon: BookOpen },
            { to: "/class-hub", name: "My class", icon: GraduationCap },
            { to: "/progress", name: "My progress", icon: Music2 },
            { to: "/circles", name: "Raag Circles", icon: Music2 },
            { to: "/plans", name: "Plans", icon: BookOpen },
          ].map((link) => (
            <NavLink key={link.to} to={link.to} className={mobileNavLinkClass} onClick={() => setMobileMenuOpen(false)}>
              <link.icon className="h-5 w-5" />
              {link.name}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/admin" className={mobileNavLinkClass} onClick={() => setMobileMenuOpen(false)}>
              Admin
            </NavLink>
          )}
          {user ? (
            <>
              <NavLink to="/settings" className={mobileNavLinkClass} onClick={() => setMobileMenuOpen(false)}>
                Settings
              </NavLink>
              <Button variant="ghost" className="min-h-12 justify-start gap-3 px-4 text-base" onClick={() => { void handleSignOut(); setMobileMenuOpen(false); }}>
                <LogOut className="h-5 w-5" /> Sign Out
              </Button>
            </>
          ) : (
            <Button asChild className="mt-2 min-h-12">
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
