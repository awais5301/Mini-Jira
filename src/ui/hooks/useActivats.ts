import { useState } from "react";

const useActive = (val: string | null = null) => {
    const [active , setActive] = useState<string | null> (val);
    const activate = (id: string) => {
        setActive(id)
    }
    const isActive = (id: string) => {
        return active === id
    }

    return {
        active,
        activate,
        isActive,
    }
}

export default useActive