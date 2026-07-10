'use server';

import qs from 'query-string';

const BASE_URL = process.env.COINGECKO_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

if(!BASE_URL || !API_KEY){
  throw new Error('Missing required environment variables: COINGECKO_BASE_URL or COINGECKO_API_KEY');
}

export async function fetcher<T>(
    endpoint: string,
    params?: QueryParams,
    revalidate = 60,
): Promise<T> {
    const url = qs.stringifyUrl({
        url: `${BASE_URL}/${endpoint}`,
        query: params,
    }, { skipEmptyString: true, skipNull: true });

    console.log(url);

    const response = await fetch(url, {
        headers: {
            "x-cg-pro-api-key": API_KEY,
            "Content-Type": "application/json",
        } as Record<string, string>,
        next: { revalidate },
    });

    if (!response.ok) {
  const errorBody = await response.json().catch(() => ({}));

  console.log(response.status);
  console.log(errorBody);

  throw new Error(
    `API Error: ${response.status}: ${errorBody.error || response.statusText}`
  );
}

    return response.json();
}