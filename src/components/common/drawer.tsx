import {
    Drawer as ShadcnDrawer,
    DrawerContent,
    DrawerSwipeHandle,
} from "../ui/drawer";

export interface DrawerProps {
    open?: boolean;
    close?: () => void;
    content?: (props: { close?: () => void }) => React.ReactNode;
    title?: string;
    description?: string;
}

export function Drawer(props: DrawerProps) {
    const { open = false, close, content } = props;

    return (
        <ShadcnDrawer
            open={open}
            onOpenChange={(open) => {
                if (!open) close?.();
            }}
        >
            <DrawerContent className="rounded-sm max-h-screen">
                <DrawerSwipeHandle />
                {content?.({ close })}
            </DrawerContent>
        </ShadcnDrawer>
    );
}