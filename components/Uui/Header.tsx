"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { Heart, ShoppingBag, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { Badge } from "../ui/badge";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import useAuth from "@/hooks/useAuth";

export function Header() {
 
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  // Calculate total items
  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalWishlistItems = wishlist.length;

  const navItems = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "About",
      link: "/about-nimantran-homestay-urgam",
    },
    {
      name: "Blogs",
      link: "/blogs",
    },
    {
      name: "Shop",
      link: "/himalayan-products",
    }
  ];
 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const {user , loading} = useAuth();
 
  return (
    <div className="w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <div className="flex items-center gap-4">
            <NavbarButton href="/cart"
                onClick={() => {}}
                variant="ghost"
                className="w-full rounded-full bg-grey-200/50"
              >
               {/* <ShoppingCart className="h-5 w-5" /> */}
               <ShoppingBag className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-primary">
                {totalCartItems}
              </Badge>
              </NavbarButton>

            
            <NavbarButton
                  href="/wishlist"
                onClick={() => setIsMobileMenuOpen(false)}
                variant="ghost"
                className="w-full rounded-full bg-grey-200/50"
              >
               <Heart className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-primary">
                {totalWishlistItems}
              </Badge>
              </NavbarButton>
             
              <NavbarButton
              href={user?'/dashboard':'/authentication'}
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="rounded-full bg-primary"
              >
               <User className="h-5 w-5 text-white" />
              </NavbarButton>
              
          </div>
        </NavBody>
 
        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>
 
          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300"
              >
                <span className="block">{item.name}</span>
              </a>
            ))}
            <div className="flex items-left gap-4">
            <NavbarButton href="/cart"
                onClick={() => {}}
                variant="ghost"
                className="w-full rounded-full bg-grey-200/50"
              >
               {/* <ShoppingCart className="h-5 w-5" /> */}
               <ShoppingBag className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-primary">
                {totalCartItems}
              </Badge>
              </NavbarButton>

            
            <NavbarButton
                  href="/wishlist"
                onClick={() => setIsMobileMenuOpen(false)}
                variant="ghost"
                className="w-full rounded-full bg-grey-200/50"
              >
               <Heart className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-primary">
                {totalWishlistItems}
              </Badge>
              </NavbarButton>
             
              <NavbarButton
                href={user?'/dashboard':'/authentication'}
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="rounded-full bg-primary"
              >
               <User className="h-5 w-5 text-white" />
              </NavbarButton>
              
          </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
      
 
      {/* Navbar */}
    </div>
  );
}
 
