import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Button } from "@/components/ui/button";
import { useNavigate, NavLink, Link } from "react-router-dom";
import { Calendar, LogOut, Shield, Settings, Menu, X, GraduationCap, Wrench, Home, BookOpen, Music2 } from "lucide-react";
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
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import ModeSwitcher from "@/components/ModeSwitcher";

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

        if (profileData?.full_name) {
          setFullName(profileData.full_name);
        }

        // Check artist profile for avatar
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
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-base ${
      isActive ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-muted-foreground hover:text-foreground"
    }`;

  const links = [{to:'/practice',name:'Practice',icon:Music2},{to:'/find-raag',name:'Find a Raag',icon:Wrench},{to:'/classes',name:'Classes',icon:GraduationCap},{to:'/events',name:'Events',icon:Calendar}];
  return <nav className="border-b bg-background sticky top-0 z-50" aria-label="Main navigation"><div className="container mx-auto px-4 py-3 flex justify-between items-center gap-3"><div className="flex items-center gap-5"><Link to="/" aria-label="Raag Connect home" className="flex items-center gap-2"><img src={logo} alt="" className="h-8 w-8"/><span className="text-lg font-semibold">Raag Connect</span></Link><div className="hidden lg:flex gap-1">{links.map(l=><NavLink key={l.to} to={l.to} className={navLinkClass}><l.icon className="h-4 w-4"/>{l.name}</NavLink>)}</div></div><div className="flex items-center gap-2"><ModeSwitcher/><Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}><SheetTrigger asChild><Button className="lg:hidden" variant="ghost" size="icon" aria-label="Open menu"><Menu className="h-5 w-5"/></Button></SheetTrigger><SheetContent side="right" className="w-72"><div className="flex flex-col gap-2 mt-6">{[...links,{to:'/knowledge',name:'Knowledge',icon:BookOpen},{to:'/class-hub',name:'My class',icon:GraduationCap},{to:'/progress',name:'My progress',icon:Music2},{to:'/circles',name:'Raag Circles',icon:Music2},{to:'/plans',name:'Plans',icon:BookOpen}].map(l=><NavLink key={l.to} to={l.to} className={mobileNavLinkClass} onClick={()=>setMobileMenuOpen(false)}><l.icon className="h-5 w-5"/>{l.name}</NavLink>)}{isAdmin&&<NavLink to="/admin" className={mobileNavLinkClass} onClick={()=>setMobileMenuOpen(false)}>Admin</NavLink>}{user?<><NavLink to="/settings" className={mobileNavLinkClass} onClick={()=>setMobileMenuOpen(false)}>Settings</NavLink><Button variant="ghost" onClick={()=>{void handleSignOut();setMobileMenuOpen(false);}}>Sign Out</Button></>:<Button asChild><Link to="/login" onClick={()=>setMobileMenuOpen(false)}>Sign In</Link></Button>}</div></SheetContent></Sheet>{user&&session?<DropdownMenu><DropdownMenuTrigger asChild><button aria-label="Account menu" className="flex items-center gap-2"><Avatar className="h-8 w-8"><AvatarImage src={avatarUrl} alt=""/><AvatarFallback>{fullName?fullName.charAt(0).toUpperCase():user.email?.charAt(0).toUpperCase()||'U'}</AvatarFallback></Avatar><span className="hidden xl:block text-sm max-w-36 truncate">{fullName||user.email}</span></button></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-56">{[{to:'/class-hub',name:'My class'},{to:'/teacher',name:'Your teaching'},{to:'/progress',name:'My progress'},{to:'/circles',name:'Raag Circles'},{to:'/knowledge',name:'Knowledge'},{to:'/plans',name:'Plans'},{to:'/settings',name:'Settings'},...(isAdmin?[{to:'/admin',name:'Admin'}]:[])].map(l=><DropdownMenuItem key={l.to} asChild><Link to={l.to}>{l.name}</Link></DropdownMenuItem>)}<DropdownMenuSeparator/><DropdownMenuItem onClick={handleSignOut}>Sign Out</DropdownMenuItem></DropdownMenuContent></DropdownMenu>:<Button asChild variant="outline" size="sm"><Link to="/login">Sign In</Link></Button>}</div></div></nav>;
}
