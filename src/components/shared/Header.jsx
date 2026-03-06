import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ShoppingCart, Music } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
    { label: "Home", page: "Home" },
    { label: "About", page: "About" },
    { label: "Courses", page: "Courses" },
    { label: "Shop", page: "Shop" },
    { label: "Blog", page: "Blog" },
    { label: "Contact", page: "Contact" },
];

export default function Header({ cartCount = 0, transparentHero = false }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    const isTransparent = transparentHero && !scrolled;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (page) => {
        const pagePath = createPageUrl(page);
        return location.pathname === pagePath;
    };

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isTransparent
                ? 'bg-transparent py-5'
                : 'bg-background/95 backdrop-blur-md shadow-lg py-3'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link to={createPageUrl('Home')} className="flex items-center gap-3 group">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${!isTransparent ? 'bg-primary' : 'bg-primary-foreground/20'
                        }`}>
                        <Music className={`w-5 h-5 ${!isTransparent ? 'text-primary-foreground' : 'text-primary-foreground'}`} />
                    </div>
                    <div>
                        <h1 className={`font-serif text-xl font-bold transition-colors ${!isTransparent ? 'text-foreground' : 'text-primary-foreground'
                            }`}>
                            Heartbeats Academy
                        </h1>
                        <p className={`text-xs tracking-wider transition-colors ${!isTransparent ? 'text-muted-foreground' : 'text-primary-foreground/70'
                            }`}>
                            हार्टबीट्स म्यूज़िक स्टूडियो
                        </p>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.page}
                            to={createPageUrl(item.page)}
                            className={`relative font-medium transition-colors text-sm ${isActive(item.page)
                                ? !isTransparent ? 'text-accent' : 'text-secondary'
                                : !isTransparent ? 'text-foreground hover:text-accent' : 'text-primary-foreground/90 hover:text-primary-foreground'
                                }`}
                        >
                            {item.label}
                            {isActive(item.page) && (
                                <motion.div
                                    className={`absolute -bottom-1 left-0 right-0 h-0.5 ${!isTransparent ? 'bg-accent' : 'bg-secondary'}`}
                                    layoutId="activeNav"
                                />
                            )}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Link to={createPageUrl('Cart')} className="relative">
                        <Button
                            variant="ghost"
                            size="icon"
                            className={!isTransparent ? 'text-foreground hover:text-accent' : 'text-primary-foreground hover:bg-primary-foreground/10'}
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Button>
                    </Link>

                    <Link to={createPageUrl('BookTrial')} className="hidden md:block">
                        <Button
                            className={`rounded-full px-6 transition-colors ${!isTransparent
                                ? 'bg-accent hover:bg-accent/90 text-accent-foreground'
                                : 'bg-primary-foreground hover:bg-primary-foreground/90 text-primary font-semibold border-none'
                                }`}
                        >
                            Book Trial
                        </Button>
                    </Link>

                    {/* Mobile Menu */}
                    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button
                                variant="ghost"
                                size="icon"
                                className={!isTransparent ? 'text-foreground' : 'text-primary-foreground'}
                            >
                                <Menu className="w-6 h-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-80 bg-background">
                            <div className="flex flex-col gap-6 mt-8">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.page}
                                        to={createPageUrl(item.page)}
                                        onClick={() => setMobileOpen(false)}
                                        className={`text-lg font-medium py-2 border-b border-border transition-colors ${isActive(item.page) ? 'text-accent' : 'text-foreground hover:text-accent'
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                                <Link to={createPageUrl('BookTrial')} onClick={() => setMobileOpen(false)}>
                                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full mt-4">
                                        Book Trial Class
                                    </Button>
                                </Link>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </motion.header>
    );
}