import React, { useState, useEffect } from 'react';
import Header from './components/shared/Header';
import Footer from './components/shared/Footer';
import AmbientSound from './components/shared/AmbientSound';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';

export default function Layout({ children, currentPageName }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    useEffect(() => {
        base44.auth.isAuthenticated().then(setIsAuthenticated);
    }, []);

    // Fetch cart count
    const { data: cartItems = [] } = useQuery({
        queryKey: ['cartItems'],
        queryFn: async () => {
            if (isAuthenticated) {
                return base44.entities.CartItem.list();
            }
            return [];
        },
        enabled: isAuthenticated
    });

    const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

    // Pages that should have transparent header on hero
    const transparentHeaderPages = ['Home'];
    const showTransparentHeader = transparentHeaderPages.includes(currentPageName);

    return (
        <div className="min-h-screen flex flex-col">
            <Header cartCount={cartCount} transparentHero={showTransparentHeader} />
            <main className={`flex-1 ${showTransparentHeader ? '' : 'pt-20'}`}>
                {children}
            </main>
            <Footer />
            <AmbientSound />
        </div>
    );
}