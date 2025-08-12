"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Bell, 
  Shield, 
  CreditCard, 
  Monitor, 
  Save, 
  X, 
  Edit2,
  Eye,
  EyeOff,
  Lock,
  Key,
  Smartphone,
  Mail,
  Calendar,
  Globe,
  Palette,
  Volume2,
  VolumeX
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface SettingsData {
  // Account Settings
  username: string;
  displayName: string;
  timezone: string;
  language: string;
  dateFormat: string;
  timeFormat: string;
  
  // Notification Preferences
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  newApplicantAlerts: boolean;
  searchCompletionAlerts: boolean;
  systemMaintenanceAlerts: boolean;
  marketingEmails: boolean;
  weeklyReports: boolean;
  dailyDigest: boolean;
  
  // Security Settings
  twoFactorEnabled: boolean;
  sessionTimeout: string;
  passwordExpiryDays: number;
  failedLoginAttempts: number;
  ipWhitelist: string[];
  lastPasswordChange: string;
  
  // Billing Preferences
  autoRenewal: boolean;
  invoiceFrequency: string;
  paymentMethod: string;
  taxExempt: boolean;
  billingEmail: string;
  paperlessBilling: boolean;
  
  // System Preferences
  theme: string;
  sidebarCollapsed: boolean;
  compactMode: boolean;
  animationsEnabled: boolean;
  soundEnabled: boolean;
  defaultPageSize: number;
  autoSaveInterval: number;
}

export default function SettingsPage() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [settingsData, setSettingsData] = useState<SettingsData>({
    // Account Settings
    username: "john.smith",
    displayName: "John Smith",
    timezone: "America/New_York",
    language: "en",
    dateFormat: "MM/DD/YYYY",
    timeFormat: "12h",
    
    // Notification Preferences
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    newApplicantAlerts: true,
    searchCompletionAlerts: true,
    systemMaintenanceAlerts: true,
    marketingEmails: false,
    weeklyReports: true,
    dailyDigest: false,
    
    // Security Settings
    twoFactorEnabled: false,
    sessionTimeout: "8h",
    passwordExpiryDays: 90,
    failedLoginAttempts: 5,
    ipWhitelist: ["192.168.1.1", "10.0.0.1"],
    lastPasswordChange: "2024-12-15",
    
    // Billing Preferences
    autoRenewal: true,
    invoiceFrequency: "monthly",
    paymentMethod: "credit_card",
    taxExempt: false,
    billingEmail: "billing@company.com",
    paperlessBilling: true,
    
    // System Preferences
    theme: "light",
    sidebarCollapsed: false,
    compactMode: false,
    animationsEnabled: true,
    soundEnabled: true,
    defaultPageSize: 25,
    autoSaveInterval: 30,
  });

  const handleInputChange = (field: keyof SettingsData, value: string | boolean | number) => {
    setSettingsData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    toast({
      title: "Settings updated",
      description: "Your settings have been saved successfully.",
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset to original data (in a real app, you'd fetch from API)
    setSettingsData({
      username: "john.smith",
      displayName: "John Smith",
      timezone: "America/New_York",
      language: "en",
      dateFormat: "MM/DD/YYYY",
      timeFormat: "12h",
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      newApplicantAlerts: true,
      searchCompletionAlerts: true,
      systemMaintenanceAlerts: true,
      marketingEmails: false,
      weeklyReports: true,
      dailyDigest: false,
      twoFactorEnabled: false,
      sessionTimeout: "8h",
      passwordExpiryDays: 90,
      failedLoginAttempts: 5,
      ipWhitelist: ["192.168.1.1", "10.0.0.1"],
      lastPasswordChange: "2024-12-15",
      autoRenewal: true,
      invoiceFrequency: "monthly",
      paymentMethod: "credit_card",
      taxExempt: false,
      billingEmail: "billing@company.com",
      paperlessBilling: true,
      theme: "light",
      sidebarCollapsed: false,
      compactMode: false,
      animationsEnabled: true,
      soundEnabled: true,
      defaultPageSize: 25,
      autoSaveInterval: 30,
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account preferences and system configuration
          </p>
        </div>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit2 className="h-4 w-4 mr-2" />
              Edit Settings
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6">
        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Account Settings
            </CardTitle>
            <CardDescription>
              Basic account configuration and preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={settingsData.username}
                  onChange={(e) => handleInputChange("username", e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  value={settingsData.displayName}
                  onChange={(e) => handleInputChange("displayName", e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select
                  value={settingsData.timezone}
                  onValueChange={(value) => handleInputChange("timezone", value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/New_York">Eastern Time</SelectItem>
                    <SelectItem value="America/Chicago">Central Time</SelectItem>
                    <SelectItem value="America/Denver">Mountain Time</SelectItem>
                    <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                    <SelectItem value="Europe/London">London</SelectItem>
                    <SelectItem value="Europe/Paris">Paris</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select
                  value={settingsData.language}
                  onValueChange={(value) => handleInputChange("language", value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateFormat">Date Format</Label>
                <Select
                  value={settingsData.dateFormat}
                  onValueChange={(value) => handleInputChange("dateFormat", value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notification Preferences
            </CardTitle>
            <CardDescription>
              Configure how and when you receive notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Notification Channels */}
            <div className="space-y-4">
              <h4 className="font-medium text-sm text-muted-foreground">Notification Channels</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <Label htmlFor="emailNotifications">Email Notifications</Label>
                  </div>
                  <Switch
                    id="emailNotifications"
                    checked={settingsData.emailNotifications}
                    onCheckedChange={(checked) => handleInputChange("emailNotifications", checked)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    <Label htmlFor="smsNotifications">SMS Notifications</Label>
                  </div>
                  <Switch
                    id="smsNotifications"
                    checked={settingsData.smsNotifications}
                    onCheckedChange={(checked) => handleInputChange("smsNotifications", checked)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    <Label htmlFor="pushNotifications">Push Notifications</Label>
                  </div>
                  <Switch
                    id="pushNotifications"
                    checked={settingsData.pushNotifications}
                    onCheckedChange={(checked) => handleInputChange("pushNotifications", checked)}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Report Frequency */}
            <div className="space-y-4">
              <h4 className="font-medium text-sm text-muted-foreground">Report Frequency</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="weeklyReports">Weekly Reports</Label>
                  <Switch
                    id="weeklyReports"
                    checked={settingsData.weeklyReports}
                    onCheckedChange={(checked) => handleInputChange("weeklyReports", checked)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="dailyDigest">Daily Digest</Label>
                  <Switch
                    id="dailyDigest"
                    checked={settingsData.dailyDigest}
                    onCheckedChange={(checked) => handleInputChange("dailyDigest", checked)}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Billing Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Billing Preferences
            </CardTitle>
            <CardDescription>
              Manage your billing and payment preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="billingEmail">Billing Email</Label>
                <Input
                  id="billingEmail"
                  type="email"
                  value={settingsData.billingEmail}
                  onChange={(e) => handleInputChange("billingEmail", e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="invoiceFrequency">Invoice Frequency</Label>
                <Select
                  value={settingsData.invoiceFrequency}
                  onValueChange={(value) => handleInputChange("invoiceFrequency", value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="annually">Annually</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="autoRenewal">Auto-Renewal</Label>
                <Switch
                  id="autoRenewal"
                  checked={settingsData.autoRenewal}
                  onCheckedChange={(checked) => handleInputChange("autoRenewal", checked)}
                  disabled={!isEditing}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="paperlessBilling">Paperless Billing</Label>
                <Switch
                  id="paperlessBilling"
                  checked={settingsData.paperlessBilling}
                  onCheckedChange={(checked) => handleInputChange("paperlessBilling", checked)}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              System Preferences
            </CardTitle>
            <CardDescription>
              Customize your user interface and system behavior
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <Select
                  value={settingsData.theme}
                  onValueChange={(value) => handleInputChange("theme", value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="defaultPageSize">Default Page Size</Label>
                <Select
                  value={settingsData.defaultPageSize.toString()}
                  onValueChange={(value) => handleInputChange("defaultPageSize", parseInt(value))}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10 items</SelectItem>
                    <SelectItem value="25">25 items</SelectItem>
                    <SelectItem value="50">50 items</SelectItem>
                    <SelectItem value="100">100 items</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="sidebarCollapsed">Sidebar Collapsed by Default</Label>
                <Switch
                  id="sidebarCollapsed"
                  checked={settingsData.sidebarCollapsed}
                  onCheckedChange={(checked) => handleInputChange("sidebarCollapsed", checked)}
                  disabled={!isEditing}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="compactMode">Compact Mode</Label>
                <Switch
                  id="compactMode"
                  checked={settingsData.compactMode}
                  onCheckedChange={(checked) => handleInputChange("compactMode", checked)}
                  disabled={!isEditing}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="animationsEnabled">Enable Animations</Label>
                <Switch
                  id="animationsEnabled"
                  checked={settingsData.animationsEnabled}
                  onCheckedChange={(checked) => handleInputChange("animationsEnabled", checked)}
                  disabled={!isEditing}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="soundEnabled">Enable Sounds</Label>
                <Switch
                  id="soundEnabled"
                  checked={settingsData.soundEnabled}
                  onCheckedChange={(checked) => handleInputChange("soundEnabled", checked)}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="autoSaveInterval">Auto-Save Interval (seconds)</Label>
              <Input
                id="autoSaveInterval"
                type="number"
                value={settingsData.autoSaveInterval}
                onChange={(e) => handleInputChange("autoSaveInterval", parseInt(e.target.value))}
                disabled={!isEditing}
                min="10"
                max="300"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 