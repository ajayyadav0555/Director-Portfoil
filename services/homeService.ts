const API_URL = process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL;

export const getHome = async () => {
    if (!API_URL) {
        throw new Error("API_URL is missing");
    }

    const response = await fetch(`${API_URL}/home`, {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch home data");
    }

    const result = await response.json();
    return result.home;
};