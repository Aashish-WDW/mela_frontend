"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ChevronRight, 
  ExternalLink, 
  Palette, 
  Type, 
  Component as ComponentIcon, 
  Layout, 
  Link as LinkIcon,
  Zap,
  Info,
  AlertCircle,
  CheckCircle2,
  Package,
  ShoppingCart,
  Search,
  User,
  Bell,
  MessageSquare,
  Monitor,
  Table as TableIcon,
  BarChart3
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import ProductCard from "@/components/product/ProductCard";
import SkeletonProductCard from "@/components/product/SkeletonProductCard";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { products } from "@/data/dummy";

const MarketPage = () => {
  const colors = [
    { name: "Primary", variable: "--primary", hex: "#FF5D1A", description: "Main brand color (Orange/Coral)", class: "bg-primary" },
    { name: "Secondary", variable: "--secondary", hex: "#F7F7F7", description: "Light gray for backgrounds", class: "bg-secondary" },
    { name: "Accent", variable: "--accent", hex: "#F7F7F7", description: "Highlight color", class: "bg-accent" },
    { name: "Destructive", variable: "--destructive", hex: "#F14141", description: "Errors and warnings (Red)", class: "bg-destructive" },
    { name: "Success", variable: "--success", hex: "#357D35", description: "Positive actions (Green)", class: "bg-success" },
    { name: "Muted", variable: "--muted", hex: "#F7F7F7", description: "De-emphasized text and backgrounds", class: "bg-muted" },
    { name: "Background", variable: "--background", hex: "#FFFFFF", description: "Main page background", class: "bg-background border border-border" },
    { name: "Foreground", variable: "--foreground", hex: "#1C1C1C", description: "Main text color", class: "bg-foreground" },
    { name: "Card", variable: "--card", hex: "#FFFFFF", description: "Card background", class: "bg-card border border-border" },
    { name: "Border", variable: "--border", hex: "#EBEBEB", description: "System border color", class: "bg-border" },
  ];

  const routes = [
    { name: "Home / Landing", path: "/", icon: <Layout className="h-4 w-4" /> },
    { name: "Browse Products", path: "/browse", icon: <Package className="h-4 w-4" /> },
    { name: "Product Details", path: "/product/1", icon: <Package className="h-4 w-4" /> },
    { name: "Cart", path: "/cart", icon: <ShoppingCart className="h-4 w-4" /> },
    { name: "Search Results", path: "/search", icon: <Search className="h-4 w-4" /> },
    { name: "Login", path: "/login", icon: <User className="h-4 w-4" /> },
    { name: "Sign Up", path: "/signup", icon: <User className="h-4 w-4" /> },
    { name: "Checkout", path: "/checkout", icon: <Zap className="h-4 w-4" /> },
    { name: "My Orders", path: "/orders", icon: <Package className="h-4 w-4" /> },
    { name: "Profile", path: "/profile", icon: <User className="h-4 w-4" /> },
    { name: "Notifications", path: "/notifications", icon: <Bell className="h-4 w-4" /> },
  ];

  const SectionHeader = ({ icon, title, description }: { icon: React.ReactNode, title: string, description?: string }) => (
    <div className="mb-8 border-b border-border pb-4 mt-16">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <h2 className="text-2xl font-bold font-heading">{title}</h2>
      </div>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
  );

  return (
    <div className="bg-background min-h-screen text-foreground font-body p-4 md:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-12">
          <Badge variant="outline" className="mb-4">Development Reference</Badge>
          <h1 className="text-4xl md:text-5xl font-black font-heading tracking-tight mb-4">
            Bazar Mela <span className="text-primary">Marketplace Kit</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A comprehensive guide of all UI elements, colors, components, and patterns used in the Bazar Mela customer application. This serves as a source of truth for backend integration.
          </p>
        </div>

        {/* Quick Links */}
        <SectionHeader icon={<LinkIcon />} title="Application Routes" description="All customer-facing pages in the application." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {routes.map((route) => (
            <Link key={route.path} href={route.path} target="_blank">
              <Card className="hover:border-primary transition-all group cursor-pointer h-full">
                <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
                  <div className="flex items-center gap-3">
                    <div className="text-muted-foreground group-hover:text-primary transition-colors">
                      {route.icon}
                    </div>
                    <span className="font-semibold text-sm">{route.name}</span>
                  </div>
                  <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <code className="text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground">{route.path}</code>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Colors */}
        <SectionHeader icon={<Palette />} title="Color Palette" description="Base HSL variables defined in index.css." />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {colors.map((color) => (
            <div key={color.variable} className="flex flex-col gap-2">
              <div className={`h-24 w-full rounded-2xl ${color.class} shadow-sm transition-transform hover:scale-105`} />
              <div>
                <p className="font-bold text-sm mb-0.5">{color.name}</p>
                <div className="flex flex-wrap gap-1 mb-1">
                  <p className="text-[10px] text-muted-foreground font-mono bg-muted inline-block px-1 rounded">{color.variable}</p>
                  <p className="text-[10px] text-primary font-mono bg-primary/10 inline-block px-1 rounded font-bold">{color.hex}</p>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{color.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Typography */}
        <SectionHeader icon={<Type />} title="Typography" description="Font family: 'Poppins'. Heading and body styles." />
        <div className="space-y-8 bg-card border border-border p-8 rounded-3xl">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-black font-heading mb-1">Heading 1</h1>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 36px / 2.25rem | Weight: 900 (Black) | font-heading</p>
              </div>
              <div>
                <h2 className="text-3xl font-bold font-heading mb-1">Heading 2</h2>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 30px / 1.875rem | Weight: 700 (Bold) | font-heading</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold font-heading mb-1">Heading 3</h3>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 24px / 1.5rem | Weight: 600 (Semibold) | font-heading</p>
              </div>
              <div>
                <h4 className="text-xl font-medium font-heading mb-1">Heading 4</h4>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 20px / 1.25rem | Weight: 500 (Medium) | font-heading</p>
              </div>
              <div>
                <h5 className="text-lg font-medium font-heading mb-1">Heading 5</h5>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 18px / 1.125rem | Weight: 500 (Medium) | font-heading</p>
              </div>
              <div>
                <h6 className="text-sm font-bold font-heading uppercase tracking-widest text-primary mb-1">Heading 6 (Subtitle)</h6>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 14px / 0.875rem | Weight: 700 (Bold) | font-heading</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-lg leading-relaxed mb-1">
                  Regular Body (Large): This is a larger body text used for introductions and lead paragraphs.
                </p>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 18px / 1.125rem | Weight: 400 (Normal) | font-body</p>
              </div>
              <div>
                <p className="text-base text-muted-foreground mb-1">
                  Standard Body: This is standard muted text used for secondary information across the app.
                </p>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 16px / 1rem | Weight: 400 (Normal) | font-body</p>
              </div>
              <div>
                <p className="text-xs font-medium text-foreground uppercase tracking-widest mb-1">
                  Small UI Text
                </p>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">Size: 12px / 0.75rem | Weight: 500 (Medium) | font-body</p>
              </div>
            </div>
          </div>
        </div>

        {/* Components */}
        <SectionHeader icon={<ComponentIcon />} title="UI Components" description="Basic interaction elements and building blocks." />
        
        <div className="grid gap-12">
          {/* Buttons */}
          <section>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Buttons & Variants
            </h3>
            <div className="flex flex-wrap gap-4 items-center">
              <Button>Default (Primary)</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link Button</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button disabled>Disabled</Button>
            </div>
          </section>

          {/* Forms */}
          <section>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Forms & Inputs
            </h3>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <Label>Text Input</Label>
                <Input placeholder="Enter something..." />
              </div>
              <div className="space-y-2">
                <Label>Select Dropdown</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Option 1</SelectItem>
                    <SelectItem value="2">Option 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Textarea</Label>
                <Textarea placeholder="Type your message..." />
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms">Accept terms</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="airplane" />
                  <Label htmlFor="airplane">Airplane Mode</Label>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Radio Group</Label>
                <RadioGroup defaultValue="1">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1" id="r1" />
                    <Label htmlFor="r1">Option A</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="2" id="r2" />
                    <Label htmlFor="r2">Option B</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </section>

          {/* Feedback */}
          <section>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Feedback & Alerts
            </h3>
            <div className="grid gap-6">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Heads up!</AlertTitle>
                <AlertDescription>
                  You can add components to your app using the cli.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Your session has expired. Please log in again.
                </AlertDescription>
              </Alert>
              <div className="flex gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge className="bg-success hover:bg-success/90">Success</Badge>
              </div>
            </div>
          </section>

          {/* Tabs & Accordion */}
          <section>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Interaction Patterns
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <Tabs defaultValue="one" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="one">Tab One</TabsTrigger>
                  <TabsTrigger value="two">Tab Two</TabsTrigger>
                </TabsList>
                <TabsContent value="one" className="mt-4 border border-border rounded-xl p-4 bg-card">
                  Content for tab one. Highlighting how tabs look in Bazar Mela.
                </TabsContent>
                <TabsContent value="two" className="mt-4 border border-border rounded-xl p-4 bg-card">
                  Content for tab two. Smooth transitions are built in.
                </TabsContent>
              </Tabs>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Is it accessible?</AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Is it styled?</AccordionTrigger>
                  <AccordionContent>
                    Yes. It comes with default styles that matches our design.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </section>

          {/* New Modals & Toasts */}
          <section>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Modals & Notifications
            </h3>
            <div className="flex flex-wrap gap-6">
              <DialogShowcase />
              <ToastShowcase />
            </div>
          </section>
        </div>

        {/* Features */}
        <SectionHeader icon={<Zap />} title="Feature Components" description="Prime complex items used across the marketplace." />
        
        <div className="space-y-12">
          <section>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Product Cards (Core Feature)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Loaded State</span>
                <ProductCard product={products[0]} index={0} />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Loading Skeleton</span>
                <SkeletonProductCard />
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Avatar & Identification
            </h3>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <Avatar className="h-16 w-16 border-2 border-primary">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <span className="text-xs text-muted-foreground">User Image</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Avatar className="h-16 w-16 bg-primary text-primary-foreground">
                  <AvatarFallback className="text-xl font-bold">RK</AvatarFallback>
                </Avatar>
                <span className="text-xs text-muted-foreground">Initials</span>
              </div>
            </div>
          </section>
        </div>

        </div>

        {/* --- ADVANCED STATES & PATTERNS --- */}

        {/* Empty States */}
        <SectionHeader icon={<Monitor />} title="Empty States" description="Visual patterns for when no data is available." />
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase text-muted-foreground">General Empty State</CardTitle>
            </CardHeader>
            <CardContent>
              <EmptyState 
                icon={<Search className="h-12 w-12 text-muted-foreground/40" />}
                title="No items found"
                description="We couldn't find anything matching your search. Try different filters or keywords."
                action={<Button variant="outline" size="sm">Clear Filters</Button>}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Cart Empty State</CardTitle>
            </CardHeader>
            <CardContent>
              <EmptyState 
                icon={<ShoppingCart className="h-12 w-12 text-muted-foreground/40" />}
                title="Your cart is empty"
                description="Looks like you haven't added anything to your cart yet. Start shopping to fill it up!"
                action={<Link href="/browse"><Button size="sm">Start Shopping</Button></Link>}
              />
            </CardContent>
          </Card>
        </div>

        {/* State Loading (Skeletons) */}
        <SectionHeader icon={<Zap />} title="Extended Loading States" description="Complex skeletons for different data views." />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-xs font-bold text-muted-foreground uppercase ml-1">List Row Skeletons (Orders/Cart)</p>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center space-x-4 border border-border p-4 rounded-xl">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-[60%]" />
                    <Skeleton className="h-3 w-[40%]" />
                  </div>
                  <Skeleton className="h-4 w-[15%]" />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-xs font-bold text-muted-foreground uppercase ml-1">Profile / Detail Skeleton</p>
            <div className="border border-border p-6 rounded-3xl space-y-6">
              <div className="flex items-center space-x-4">
                <Skeleton className="h-16 w-16 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[80%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Data Tables */}
        <SectionHeader icon={<TableIcon />} title="Data Tables" description="Standard layout for lists and administrative data." />
        <Card className="overflow-hidden">
          <TableShowcase />
        </Card>

        {/* Data Visualizations */}
        <SectionHeader icon={<BarChart3 />} title="Data Visualizations" description="Charts and analytics displays." />
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Sales Trend</CardTitle>
              <CardDescription>Monthly order volume comparison</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartShowcase />
            </CardContent>
          </Card>
          <div className="flex flex-col justify-center gap-4">
             <Alert className="bg-primary/5 border-primary/20">
              <Info className="h-4 w-4 text-primary" />
              <AlertTitle className="text-primary">Using Recharts</AlertTitle>
              <AlertDescription className="text-primary/80">
                All charts use the standardized `ChartContainer` wrapper for consistent colors and tooltips.
              </AlertDescription>
             </Alert>
             <p className="text-sm text-muted-foreground italic">Backend should provide time-series data in the following format: <br/><code>[ &#123; month: "Jan", sales: 400 &#125;, ... ]</code></p>
          </div>
        </div>

        {/* Z-Index & Overlays */}
        <SectionHeader icon={<Layout />} title="Z-Index & Overlays" description="Elements that appear above the base layout." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <OverlayShowcase />
        </div>

        {/* API Reference */}
        <SectionHeader icon={<ExternalLink />} title="API Data structures" description="Reference for common JSON objects expected from backend." />
        <ApiShowcase />

        {/* Footer info */}
        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-sm">
          <p>© 2026 Bazar Mela Development System</p>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span>Frontend Ready for API Integration</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const DialogShowcase = () => (
  <div className="space-y-2">
    <p className="text-xs font-bold text-muted-foreground uppercase ml-1">Modal / Pop-up</p>
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Monitor className="h-4 w-4" />
          Open Example Modal
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Example Action Modal</DialogTitle>
          <DialogDescription>
            This is how pop-up modals look in the system. They are centered and have a backdrop blur.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm text-foreground">Content inside the modal can be anything from forms to confirmations.</p>
        </div>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Understand</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
);

const ToastShowcase = () => {
  const { toast } = useToast();
  return (
    <div className="space-y-2">
      <p className="text-xs font-bold text-muted-foreground uppercase ml-1">Toaster Notification</p>
      <Button 
        variant="outline" 
        className="gap-2"
        onClick={() => toast({
          title: "Action Successful!",
          description: "This is a toaster notification that appears at the bottom right.",
        })}
      >
        <MessageSquare className="h-4 w-4" />
        Trigger Toast
      </Button>
    </div>
  );
};

const EmptyState = ({ icon, title, description, action }: { icon: React.ReactNode, title: string, description: string, action?: React.ReactNode }) => (
  <div className="flex flex-col items-center justify-center py-10 text-center px-4">
    <div className="mb-4">{icon}</div>
    <h3 className="text-lg font-bold mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground max-w-xs mb-6">{description}</p>
    {action}
  </div>
);

const ChartShowcase = () => {
  const chartData = [
    { month: "Jan", orders: 186 },
    { month: "Feb", orders: 305 },
    { month: "Mar", orders: 237 },
    { month: "Apr", orders: 73 },
    { month: "May", orders: 209 },
    { month: "Jun", orders: 214 },
  ];

  const chartConfig = {
    orders: {
      label: "Orders",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <div className="h-[200px] w-full">
      <ChartContainer config={chartConfig}>
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
          <Bar dataKey="orders" fill="var(--color-orders)" radius={8} />
        </BarChart>
      </ChartContainer>
    </div>
  );
};

const TableShowcase = () => {
  const tableData = [
    { id: "BZM-101", date: "2024-03-24", amount: "₹12,450", status: "Delivered", vendor: "Amul Hub" },
    { id: "BZM-102", date: "2024-03-22", amount: "₹4,200", status: "Shipped", vendor: "Tata Grains" },
    { id: "BZM-103", date: "2024-03-20", amount: "₹8,900", status: "Processing", vendor: "Nestle Wholesalers" },
  ];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Order ID</TableHead>
          <TableHead>Vendor</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tableData.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="font-medium">{row.id}</TableCell>
            <TableCell>{row.vendor}</TableCell>
            <TableCell>{row.date}</TableCell>
            <TableCell>{row.amount}</TableCell>
            <TableCell className="text-right">
              <Badge variant={row.status === "Delivered" ? "secondary" : "outline"}>{row.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

const OverlayShowcase = () => (
  <>
    <div className="space-y-2">
      <p className="text-xs font-bold text-muted-foreground uppercase">Side Drawer</p>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm" className="w-full">Open Drawer</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Navigation Drawer</SheetTitle>
            <SheetDescription>
              This pattern is used for mobile menus and filtering sidebars.
            </SheetDescription>
          </SheetHeader>
          <div className="py-6 space-y-4">
            <div className="h-10 w-full bg-muted rounded-lg" />
            <div className="h-10 w-full bg-muted rounded-lg" />
            <div className="h-10 w-full bg-muted rounded-lg" />
          </div>
        </SheetContent>
      </Sheet>
    </div>
    <div className="space-y-2">
      <p className="text-xs font-bold text-muted-foreground uppercase">Dropdown</p>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="w-full">Menu</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
    <div className="space-y-2">
      <p className="text-xs font-bold text-muted-foreground uppercase">Tooltip</p>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm" className="w-full">Hover Me</Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Add to cart</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  </>
);

const ApiShowcase = () => {
  const productJson = {
    id: "prod_123",
    title: "Tata Salt",
    price: 18,
    moq: 24,
    categoryId: "grocery",
    stock: 500
  };

  const orderJson = {
    orderId: "BZM-101",
    total: 12450,
    status: "delivered",
    items: [
      { productId: "prod_1", qty: 48, rate: 16 }
    ]
  };

  return (
    <Tabs defaultValue="product" className="mt-6">
      <TabsList>
        <TabsTrigger value="product">Product Object</TabsTrigger>
        <TabsTrigger value="order">Order Object</TabsTrigger>
      </TabsList>
      <TabsContent value="product" className="mt-4">
        <pre className="bg-muted p-6 rounded-2xl overflow-x-auto text-xs font-mono">
          {JSON.stringify(productJson, null, 2)}
        </pre>
      </TabsContent>
      <TabsContent value="order" className="mt-4">
        <pre className="bg-muted p-6 rounded-2xl overflow-x-auto text-xs font-mono">
          {JSON.stringify(orderJson, null, 2)}
        </pre>
      </TabsContent>
    </Tabs>
  );
};

export default MarketPage;
