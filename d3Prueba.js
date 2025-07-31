const nodes = [
    { id: "A", lat: 40.7128, lon: -74.0060 },  // Nueva York
    { id: "B", lat: 34.0522, lon: -118.2437 }, // Los Ángeles
    { id: "C", lat: 41.8781, lon: -87.6298 }   // Chicago
];

const links = [
    { source: "A", target: "B" },
    { source: "A", target: "C" }
];

const projection = d3.geoMercator()
    .center([-95, 37]) // centro de EE.UU.
    .scale(800)        // zoom
    .translate([width / 2, height / 2]);

nodes.forEach(d => {
    d.x = projection([d.lon, d.lat])[0];
    d.y = projection([d.lon, d.lat])[1];
});

const svg = d3.select("body").append("svg")
    .attr("width", width)
    .attr("height", height);

svg.selectAll("line")
    .data(links)
    .enter()
    .append("line")
    .attr("x1", d => nodes.find(n => n.id === d.source).x)
    .attr("y1", d => nodes.find(n => n.id === d.source).y)
    .attr("x2", d => nodes.find(n => n.id === d.target).x)
    .attr("y2", d => nodes.find(n => n.id === d.target).y)
    .attr("stroke", "#999")
    .attr("stroke-width", 2);

svg.selectAll("circle")
    .data(nodes)
    .enter()
    .append("circle")
    .attr("cx", d => d.x)
    .attr("cy", d => d.y)
    .attr("r", 5)
    .attr("fill", "red");
