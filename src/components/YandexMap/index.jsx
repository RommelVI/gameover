import React, { useEffect, useRef } from "react";

const YandexMap = () => {
    const mapRef = useRef(null);

    useEffect(() => {
        const existingScript = document.querySelector('script[src*="api-maps.yandex.ru"]');
        if (existingScript) return;

        const script = document.createElement("script");
        script.src = `https://api-maps.yandex.ru/2.1/?apikey=be95160c-640e-4e1b-a91b-452484ed09fa&lang=ru_RU`;
        script.async = true;
        script.onload = () => {
            window.ymaps.ready(() => {
                const map = new window.ymaps.Map(mapRef.current, {
                    center: [42.050882, 47.938696],
                    zoom: 20,
                });

                const placemark = new window.ymaps.Placemark(
                    [42.050882, 47.938696],
                    { hintContent: "Наш PS-зал", balloonContent: "<b>GAME OVER</b><br/> Погрузись в атмосферу соревновательного духа и драйва: современные консоли PlayStation, большие 4K-дисплеи, качественный звук и комфортные игровые зоны ждут тебя. Здесь проходят турниры, акции и вечерние батлы с друзьями." },
                    { preset: "islands#redIcon" }
                );

                map.geoObjects.add(placemark);
            });
        };
        document.body.appendChild(script);
    }, []);

    return <section style={{ padding: 0 }}>
        <h2 style={{ padding: '0 0 12px'}}>Местоположение</h2>
        <p>ул. Центральная 66</p>
        <p>с. Джавгат</p>
        <p>р-н. Кайтагский</p>
        <p style={{ padding: '0 0 18px'}}>Респ. Дагестан (РФ)</p>
    <div ref={mapRef} style={{ width: "100%", height: "500px" }} /></section>;
};

export default YandexMap;
