
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import 'leaflet/dist/leaflet.css'
import { useLoaderData } from "react-router";
const Coverage = () => {
  const position = [23.680, 90.3563];
    const data = useLoaderData()
    // console.log(data)
    const handleLocation=(e)=>{
        e.preventDefault()
        const name = e.target.search.value;
        console.log(name)

    }
  return (
    <div>
        <div>
            <form onSubmit={handleLocation}>
                <input name="search" type="text" className="input my-10" />
            </form>
        </div>
        <div  className="border h-[800px] w-full">
             <MapContainer className="h-[800px]" center={position} zoom={8} scrollWheelZoom={false}>
        
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {
            data.map(center=><Marker position={[center.latitude,center.longitude]}>
          <Popup>
            <strong>{center.district}</strong> <br /> Services Area : {center.covered_area.join(', ')}
          </Popup>
        </Marker>)
        }
      </MapContainer>
        </div>
    </div>
  );
};

export default Coverage;
