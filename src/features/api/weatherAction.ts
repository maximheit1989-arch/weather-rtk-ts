import { api_key, base_url } from "../../utils/constants.ts";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {WeatherInfo} from "../../utils/types";

interface RawWeatherResponse {
    sys: {
        country: string;
        sunset: number;
    };
    name: string;
    main: {
        temp: number;
        pressure: number;
    };
}

export const weatherApi = createApi({
    reducerPath: 'weatherApi',
    baseQuery: fetchBaseQuery({ baseUrl: base_url }),
    keepUnusedDataFor: 10,
    endpoints: builder => ({
        getWeatherByCity: builder.query<WeatherInfo, string>({
            query: (city) => `?q=${city}&appid=${api_key}&units=metric`,
            transformResponse: (response: RawWeatherResponse): WeatherInfo => ({
                country: response.sys.country,
                city: response.name,
                temp: response.main.temp,
                pressure: response.main.pressure,
                sunset: new Date(response.sys.sunset * 1000),
            })
        })
    })
});

export const { useGetWeatherByCityQuery } = weatherApi;
