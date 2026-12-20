# LapTimeChart

Lap times for two drivers across the session, with pit laps and safety-car laps marked; picking a lap here drives the telemetry comparison.

## Anatomy

- Driver A solid, Driver B dashed (`6 4`) — always, even when teams differ.
- Dots per lap (≥ 8px hit target); the selected lap for each driver is a larger ringed marker.
- Pit in/out laps: hollow markers labelled “PIT” on hover; SC/VSC laps: band behind + marker in `chart-muted`.
- y axis clipped to the 107% window; slower laps shown as ▲ at the top edge with their time in the tooltip.

## States

- Click/Enter on a lap dot selects that lap for the driver (default: fastest valid lap, labelled “Fastest”).

## Accessibility

- Lap selection is also available from the Lap picker; the chart is never the only input.
