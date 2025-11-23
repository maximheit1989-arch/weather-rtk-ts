import { useAppSelector } from "../app/hooks.ts";
import { useGetWeatherByCityQuery } from "../features/api/weatherAction.ts";

const Weather = () => {
    const city = useAppSelector(state => state.city);
    const { data, error, isLoading } = useGetWeatherByCityQuery(city);

    if (!city) {
        return <div className={'infoWeath'}>Enter city name</div>
    }

    if (isLoading) {
        return <div className={'infoWeath'}>Loading...</div>
    }

    if (error) {
        return <div className={'infoWeath'}>Enter correct city name</div>
    }

    return (
        <div className={'infoWeath'}>
            {!!data &&
                <>
                    <p>Location: {data.country}, {data.city}</p>
                    <p>Temp: {data.temp}°C</p>
                    <p>Pressure: {data.pressure} hPa</p>
                    <p>Sunset: {data.sunset.toLocaleTimeString()}</p>
                </>
            }
        </div>
    );
}

export default Weather;
