"use client"

import type React from "react"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"
import { Bell, FileSearch, Home, LogOut, MessageSquare, Settings, User, Users, HelpCircle } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ThemeProvider } from "@/components/theme-provider"
import { RsiLogo } from "@/components/rsi-logo"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useToast } from "@/components/ui/use-toast";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

// ===========================================
// DASHBOARD SHELL COMPONENT
// ===========================================
// This is the main layout wrapper that provides:
// - Sidebar navigation
// - Header with notifications
// - Footer with company info
// - Theme provider for dark/light mode
export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100">
          {/* ===========================================
              SIDEBAR NAVIGATION
              =========================================== 
              Main navigation sidebar with company branding
              TODO: Add user role-based navigation items
              TODO: Connect to user preferences API for sidebar state
          */}
          <Sidebar className="bg-gradient-to-b from-primary-700 to-primary-800 shadow-xl">
            {/* Sidebar Header with Logo */}
            <SidebarHeader className="flex h-16 items-center border-b border-primary-600 px-4 bg-primary-800">
              <div className="flex items-center gap-3 font-heading font-semibold text-white">
                <img src="/RSI_logoicon.svg" alt="RSI Logo" width={36} height={36} className="object-contain" />
                <div className="flex flex-col">
                  <span className="text-lg">Reference Services Inc.</span>
                  {/* Removed 'Background Screening' subheader */}
                </div>
              </div>
            </SidebarHeader>

            {/* Main Navigation Menu */}
            <SidebarContent className="text-white">
              <SidebarGroup>
                <SidebarGroupLabel className="text-primary-200 font-semibold">Main Menu</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {/* Dashboard Home */}
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === "/"}
                        tooltip="Dashboard Overview"
                        className="text-white hover:bg-primary-600 hover:text-white data-[active=true]:bg-primary-600 data-[active=true]:text-white"
                      >
                        <Link href="/">
                          <Home className="h-4 w-4" />
                          <span>Dashboard</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    {/* Applicants Management */}
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === "/applicants"}
                        tooltip="Manage Applicants"
                        className="text-white hover:bg-primary-600 hover:text-white data-[active=true]:bg-primary-600 data-[active=true]:text-white"
                      >
                        <Link href="/applicants">
                          <Users className="h-4 w-4" />
                          <span>Applicants</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    {/* Background Searches */}
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === "/searches"}
                        tooltip="Background Searches"
                        className="text-white hover:bg-primary-600 hover:text-white data-[active=true]:bg-primary-600 data-[active=true]:text-white"
                      >
                        <Link href="/searches">
                          <FileSearch className="h-4 w-4" />
                          <span>Searches</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    {/* Messages & Communications */}
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === "/messages"}
                        tooltip="Messages & Notifications"
                        className="text-white hover:bg-primary-600 hover:text-white data-[active=true]:bg-primary-600 data-[active=true]:text-white"
                      >
                        <Link href="/messages">
                          <MessageSquare className="h-4 w-4" />
                          <span>Messages</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <SidebarSeparator className="bg-primary-600" />

              {/* Account Management Section */}
              <SidebarGroup>
                <SidebarGroupLabel className="text-primary-200 font-semibold">Account</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {/* User Profile */}
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === "/profile"}
                        tooltip="User Profile"
                        className="text-white hover:bg-primary-600 hover:text-white data-[active=true]:bg-primary-600 data-[active=true]:text-white"
                      >
                        <Link href="/profile">
                          <User className="h-4 w-4" />
                          <span>Profile</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    {/* Account Settings */}
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === "/settings"}
                        tooltip="Account Settings"
                        className="text-white hover:bg-primary-600 hover:text-white data-[active=true]:bg-primary-600 data-[active=true]:text-white"
                      >
                        <Link href="/settings">
                          <Settings className="h-4 w-4" />
                          <span>Settings</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <SidebarSeparator className="bg-primary-600" />

              {/* Support Section */}
              <SidebarGroup>
                <SidebarGroupLabel className="text-primary-200 font-semibold">Support</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        tooltip="Help & Documentation"
                        className="text-white hover:bg-primary-600 hover:text-white"
                      >
                        <Link href="/help-center">
                          <HelpCircle className="h-4 w-4" />
                          <span>Help Center</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            {/* ===========================================
                SIDEBAR FOOTER - USER INFO
                =========================================== 
                Shows current user info and logout option
                TODO: Connect to user authentication API
                TODO: Add user avatar upload functionality
            */}
            <SidebarFooter className="border-t border-primary-600 p-4 text-white bg-primary-800">
              {/* Only keep the Sign Out button for now */}
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-primary-600 hover:text-white"
                onClick={() => {
                  // TODO: Implement logout functionality
                  console.log("Logout clicked")
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </SidebarFooter>
          </Sidebar>

          {/* ===========================================
              MAIN CONTENT AREA
              =========================================== 
              Contains the page header and main content
          */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* ===========================================
                TOP HEADER BAR
                =========================================== 
                Contains sidebar trigger, notifications, and user actions
            */}
            <header className="flex h-16 items-center justify-between border-b border-primary-700 bg-primary-700 px-6 shadow-sm">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="text-white hover:text-primary-200" />
                <div className="hidden md:block">
                  <h1 className="text-xl font-semibold text-white">
                    {pathname === "/" && "Dashboard Overview"}
                    {pathname === "/applicants" && "Applicant Management"}
                    {pathname === "/searches" && "Background Searches"}
                    {pathname === "/messages" && "Messages & Communications"}
                    {pathname === "/profile" && "User Profile"}
                    {pathname === "/settings" && "Account Settings"}
                    {pathname === "/help-center" && "Help Center"}
                  </h1>
                </div>
              </div>
              {/* Header Actions */}
              <div className="flex items-center gap-3">
                {/* Notifications Bell */}
                <Link href="/announcements" className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="relative hover:bg-primary-800"
                    asChild
                  >
                    <span>
                      <Bell className="h-5 w-5 text-white" />
                      <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        3
                      </span>
                      <span className="sr-only">Notifications</span>
                    </span>
                  </Button>
                </Link>
                {/* User Avatar and Client Info */}
                <Link href="/profile" className="flex items-center gap-2 group">
                  <Avatar className="h-8 w-8 border-2 border-primary-300">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User Avatar" />
                    <AvatarFallback className="bg-primary-100 text-primary-700 text-sm">JD</AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:flex flex-col items-end text-right">
                    <span className="text-sm font-medium text-white group-hover:underline">John Doe</span>
                    <span className="text-xs text-primary-200">john.doe@company.com</span>
                    <span className="text-xs text-primary-200">Acme Corp</span>
                  </div>
                </Link>
              </div>
            </header>

            {/* ===========================================
                MAIN CONTENT CONTAINER
                =========================================== 
                Scrollable content area with proper padding
            */}
            <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="container mx-auto px-6 py-8 max-w-7xl">{children}</div>
            </main>

            {/* ===========================================
                FOOTER BAR
                =========================================== 
                Company info and links
            */}
            <footer className="border-t border-gray-200 bg-white px-6 py-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-4">
                  <span>© 2025 Reference Services Inc.</span>
                  <span>•</span>
                  <Link href="/privacy" className="hover:text-primary-600 transition-colors">
                    Privacy Policy
                  </Link>
                  <span>•</span>
                  <Link href="/terms" className="hover:text-primary-600 transition-colors">
                    Terms of Service
                  </Link>
                </div>
                <div className="flex items-center gap-4">
                  <span>Version 2.1.0</span>
                  <span>•</span>
                  <Link href="/help-center" className="hover:text-primary-600 transition-colors">
                    Support
                  </Link>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </SidebarProvider>
    );
  }
