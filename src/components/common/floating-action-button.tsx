import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface FloatingActionButtonProps {
    onClick?: () => void
}

export function FloatingActionButton(props: FloatingActionButtonProps) {
    const { onClick } = props

    return (
        <Button
            size="icon"
            className="fixed bottom-4 right-4 z-50 h-12 w-12 rounded-full shadow-lg"
            aria-label="Add new item"
            onClick={() => onClick?.()}
        >
            <Plus />
        </Button>
    );
}