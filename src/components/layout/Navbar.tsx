
'use client';

import React from 'react';
import Link from 'next/link';
import { UserRole, USER_ROLES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Rocket, User, Settings, LogOut, ChevronDown, Bell } from 'lucide-react';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export default function Navbar({ currentRole, onRoleChange }: NavbarProps) {
  return (
    <nav className="h-16 border-b border-white/10 bg-background/50 backdrop-blur-xl fixed top-0 w-full z-50 px-6 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center glow-primary group-hover:scale-110 transition-transform">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-headline font-bold leading-none tracking-tight">AstroBio-Explorer</h1>
            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mt-1">NASA Bioscience Intelligence</p>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-4 border-r border-white/10 h-8">
           <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Role:</span>
           <DropdownMenu>
             <DropdownMenuTrigger asChild>
               <Button variant="ghost" size="sm" className="h-8 gap-2 hover:bg-white/5">
                 <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/20">{currentRole}</Badge>
                 <ChevronDown className="w-4 h-4 text-muted-foreground" />
               </Button>
             </DropdownMenuTrigger>
             <DropdownMenuContent className="w-56 bg-card border-white/10" align="end">
               <DropdownMenuLabel>Switch Dashboard View</DropdownMenuLabel>
               <DropdownMenuSeparator className="bg-white/5" />
               {Object.values(USER_ROLES).map((role) => (
                 <DropdownMenuItem 
                   key={role} 
                   onClick={() => onRoleChange(role)}
                   className={`cursor-pointer ${currentRole === role ? 'bg-primary/10 text-primary' : ''}`}
                 >
                   {role}
                 </DropdownMenuItem>
               ))}
             </DropdownMenuContent>
           </DropdownMenu>
        </div>

        <Button variant="ghost" size="icon" className="relative hover:bg-white/5">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0">
              <Avatar className="h-10 w-10 border border-white/10">
                <AvatarImage src="https://picsum.photos/seed/nasa-astronaut/200/200" alt="User" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-card border-white/10" align="end">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Commander John Doe</p>
                <p className="text-xs leading-none text-muted-foreground">j.doe@nasa.gov</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem className="cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
