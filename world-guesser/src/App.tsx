import "./App.css";
import worldData from "./data/countries.json";

import { geoPath, geoNaturalEarth1 } from "d3-geo";

function App() {
  const width = 1600;
  const height = 500;

  const projection = geoNaturalEarth1().fitSize(
    [width, height],
    worldData as any,
  );

  const pathGenerator = geoPath(projection);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {worldData.features.map((country, index) => (
        <path
          key={index}
          d={pathGenerator(country) ?? ""}
          fill="lightgray"
          stroke="white"
          strokeWidth={0.5}
          onClick={() => {
            console.log(country.properties.name);
          }}
        />
      ))}
    </svg>
  );
}

export default App;
