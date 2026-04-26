import { create } from "zustand";
import { devtools } from "zustand/middleware";  

type menu = {
    active: string;}

type MenuState = {
    setActive: any;
    menu: menu;
    setMenu: (menu: menu) => void;
};

export const useMenuStore = create<MenuState>()(
    devtools(
        (set) => ({
            menu: {active: 'tasks'},
            setActive: (active: string) => set(() => ({ menu: {active} }), false, 'setActive'),
        }),
        { name: 'menu-store' }
    )
);