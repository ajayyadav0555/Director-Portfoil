const API_URL = process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL;

export const getAbout = async () => {
    if (!API_URL) {
        throw new Error("NEXT_PUBLIC_API_URL is missing");
    }

    const response = await fetch(`${API_URL}/about`, {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch about data");
    }

    const result = await response.json();
    return result.about;
};