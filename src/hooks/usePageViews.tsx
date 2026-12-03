import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

declare global {
    interface Window {
        goatcounter?: { count?: () => void };
    }
}

export const usePageViews = () => {
    const { pathname } = useLocation();
    const lastPathname = useRef(pathname);

    useEffect(() => {
        if (lastPathname.current === pathname) return;
        lastPathname.current = pathname;
        window.goatcounter?.count?.();
    }, [pathname]);
};
