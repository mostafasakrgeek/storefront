'use client';

import Logo from '@/assets/PayskyLogo.png';
import { Button } from '@/shared/ui/button';
import { ChevronDown, Heart, MapPinned, Search, User, X } from 'lucide-react';
import { Input } from '@/shared/ui/input';
import Link from 'next/link';
import Image from 'next/image';
import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';
import { useState } from 'react';

import { useCart } from '@/features/cart/hooks/useCart';
import accoutIcon from '@public/icons/account.svg';
import cartIcon from '@public/icons/cart-icon.svg';
import { useAuthStore } from '@/features/auth/store/authStore';
import { clearAccessTokenCookie } from '@/features/auth/utils/authCookies';
import { getLoginUrlWithReturn } from '@/features/auth/utils/loginRedirect';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';
import { useRouter, useSearchParams } from 'next/navigation';

export function Header() {
  useMerchantConfig();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');

  const { itemsCount: cartCount, setCart } = useCart();
  const { setWishlist } = useWishlist();
  const isAuthenticated = useAuthStore((s) => !!s.accessToken);
  const clearAccessToken = useAuthStore((s) => s.clearAccessToken);

  const handleLogoClick = (e: React.MouseEvent) => {
    router.push('/');
  };

  const handleLogin = () => {
    router.push(getLoginUrlWithReturn());
  };

  const handleLogout = () => {
    clearAccessTokenCookie();
    clearAccessToken();
    toast.success('Logged out successfully');
    setCart(null);
    setWishlist(null);
    router.push('/');
  };
  const handleSearch = () => {
    const trimmedQuery = searchQuery.trim();

    // If query is empty, redirect to home
    if (!trimmedQuery) {
      router.push('/');
      return;
    }

    // Navigate to products page with search query using 'q' parameter
    router.push(`/products?q=${encodeURIComponent(trimmedQuery)}`);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <>
      <header className="w-full bg-[var(--color-primary)] border-b">
        <div className="px-4 py-3 md:px-8">
          {/* Flex container with wrapping - uses order property to rearrange for mobile/desktop */}
          <div className="flex flex-wrap items-center gap-2 justify-between">
            {/* Logo - Order: 1 (mobile), 1 (desktop) */}
            <div className="flex items-start gap-1 order-1">
              <Link href="/" onClick={handleLogoClick} className="inline-block cursor-pointer">
                <Image src={Logo} alt="Logo" className="w-[110px]" />
              </Link>
            </div>

            {/* Delivery Btn - Order: 2 (mobile), 2 (desktop) */}
            {/* TODO: replace it with a real dropdown */}
            <Button variant="link" className="border-0 py-1 px-2 gap-1 md:gap-3 shrink-0 order-2">
              <MapPinned className="h-4 w-4" />
              <span className="flex items-start flex-col">
                <span className="text-xs font-normal hidden sm:inline">Deliver to</span>
                <span className="text-xs">Egypt</span>
              </span>
              <ChevronDown className="h-4 w-4" />
            </Button>

            {/* Search Bar - Order: 5 (mobile - last row), 3 (desktop - middle) */}
            <div className="w-full md:w-full xl:w-[40%] md:mx-4 order-3">
              <div className="w-full bg-[var(--color-surface)] rounded-md py-2.5 md:py-3 px-4 md:px-5 flex items-center justify-between gap-2">
                <Input
                  placeholder="What are you looking for?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleSearchKeyPress}
                  className="bg-transparent border-0 shadow-none text-[var(--color-primary)] placeholder:text-[var(--color-text-muted)] focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-6"
                />
                {searchQuery && (
                  <X
                    className="text-[var(--color-primary)] w-5 h-5 cursor-pointer hover:opacity-70"
                    onClick={handleClearSearch}
                  />
                )}
                <Search
                  className="text-[var(--color-primary)] w-5 h-5 cursor-pointer hover:opacity-70"
                  onClick={handleSearch}
                />
              </div>
            </div>

            {/* Action buttons - Order: 3 (mobile - second row), 4 (desktop - right side) */}
            {/* TODO: add each of them into action */}
            <div className="flex items-center justify-center w-full xl:w-auto gap-2 md:gap-4 order-4 xl:space-x-0 lg:space-x-20 md:space-x-20">
              <Button
                variant="link"
                className="border-0 py-2 md:py-1 px-2 md:px-3 flex items-center gap-1 md:gap-2 text-xs md:text-sm font-normal flex-1 md:flex-none justify-center md:justify-start hover:bg-gray-200/50 hover:rounded-md"
              >
                <span className="lg:hidden inline">EN</span>
                <span className="hidden lg:inline">English</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
              <Link href={'/wishlist'}>
                <Button
                  variant="link"
                  className="border-0 py-2 md:py-1 px-2 md:px-3 flex items-center gap-1 md:gap-2 text-xs md:text-sm font-normal flex-1 md:flex-none justify-center md:justify-start hover:bg-gray-200/50 hover:rounded-md"
                >
                  <Heart className="h-4 w-4" />
                  <span className="md:hidden">Wishlist</span>
                  <span className="hidden md:inline">My wishlist</span>
                </Button>
              </Link>

              <Link href={'/cart'}>
                <Button
                  variant="link"
                  className="border-0 py-2 md:py-1 px-2 md:px-3 flex items-center gap-1 md:gap-2 text-xs md:text-sm font-normal flex-1 md:flex-none justify-center md:justify-start hover:bg-gray-200/50 hover:rounded-md"
                  aria-label={`Cart with ${cartCount} item${cartCount > 0 ? 's' : ''}`}
                >
                  <div className="relative">
                    <Image src={cartIcon} alt="cart" className="h-5 w-5" />
                    <span className="absolute top-1 left-3 -translate-x-1/2 -translate-y-1/2 bg-white text-black text-[8px] font-semibold rounded-full w-3 h-3 flex items-center justify-center">
                      {cartCount}
                    </span>
                  </div>
                  <span>Cart</span>
                </Button>
              </Link>

              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="link"
                      className="border-0 py-2 md:py-1 px-2 md:px-3 flex items-center gap-1 md:gap-2 text-xs md:text-sm font-normal flex-1 md:flex-none justify-center md:justify-start hover:bg-gray-200/50 hover:rounded-md"
                    >
                      <User className="h-4 w-4" />
                      <span>My Account</span>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="mt-2 w-48 rounded-md bg-primary text-white border-none p-4 space-y-3"
                  >
                    <h6 className="text-lg font-medium leading-5 pb-2 border-b border-white">
                      My Account
                    </h6>

                    <DropdownMenuItem
                      className="flex items-center gap-2 text-sm cursor-pointer bg-transparent"
                      onSelect={() => router.push('/orders')}
                    >
                      <span>My Orders</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="flex items-center gap-2 text-sm cursor-pointer bg-transparent"
                      onSelect={() => router.push('/wishlist')}
                    >
                      <span>Wishlists</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="flex items-center gap-2 text-sm cursor-pointer bg-transparent"
                      onSelect={handleLogout}
                    >
                      <span>Logout</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  variant="link"
                  className="border-0 py-2 md:py-1 px-2 md:px-3 flex items-center gap-1 md:gap-2 text-xs md:text-sm font-normal flex-1 md:flex-none justify-center md:justify-start hover:bg-gray-200/50 hover:rounded-md"
                  onClick={handleLogin}
                >
                  <User className="h-4 w-4" />
                  <span>Sign-in</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
