export type RawgGame = {
    id: number;
    name: string;
    slug: string;
    background_image: string | null;
    released: string | null;
    description_raw?: string;
};
export type RawgSearchResponse = {
    count: number;
    results: RawgGame[];
};
export type GameDetails = {
    apiId: number;
    title: string;
    slug: string;
    coverUrl: string | null;
    released: string | null;
    description: string | null;
};
