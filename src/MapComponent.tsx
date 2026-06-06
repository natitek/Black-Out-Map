import maplibregl from 'maplibre-gl'
import { useRef, useEffect } from 'react'
import 'maplibre-gl/dist/maplibre-gl.css'

export function MapComponent() {

    const mapContainer = useRef(null);
    const map = useRef(null);


    useEffect(() => {
        if (map.current) return;

        map.current = new maplibregl.Map(
            {
                container: mapContainer.current,
                style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
                center: [38.7578, 8.9806],
                maxBounds: [[38.65796055229514, 8.830855609795352], // southwest , 
                [38.89073336423696, 9.081816561211012]], //northeast
                minZoom: 10,
                maxZoom: 15

            }
        )
        map.current.addControl(
            new maplibregl.NavigationControl(), 'top-right'
        )
    }, [])


    return (
        <div
            ref={mapContainer}
            style={{
                width: '100%',
                height: '100vh',
            }}
        >


        </div>
    )
}