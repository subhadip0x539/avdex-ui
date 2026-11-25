import { CreateArtifact } from "./create-artifact";

export function Header() {
    return (
        <div className="flex items-center justify-between">
            <div></div>
            <CreateArtifact />
        </div>
    )
}