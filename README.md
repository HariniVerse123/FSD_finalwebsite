# Crop Production and Environmental Variables

A responsive interactive data story and record explorer based on the exploratory notebook and `crop_csv_file.csv`.

## Dataset profile

The notebook's data outputs show 49,999 records and 10 columns: State_Name, District_Name, Crop_Year, Season, Crop, Temperature, Humidity, Soil_Moisture, Area, and Production. The data covers 1997–2014, with 7 states, 112 districts, 80 crops and 6 seasons. Production has 215 missing values; no duplicate records were reported. Units are not specified for production or the environmental measurements. Some narrative text in the notebook conflicts with its executed output tables; the website identifies those discrepancies.

## Use

Open the GitHub Pages site to use the searchable dataset. The interactive record table loads `crop_csv_file.csv` from the same site. For local use, serve the project directory through a local HTTP server (for example, VS Code Live Server); direct `file://` access does not allow the browser to fetch the CSV.

The page includes responsive navigation, an interactive finding explorer, a validated production-per-area calculator, searchable/filterable/paginated records, a plain-language data dictionary, research questions, and answers with caveats. The illustrative findings chart is not a recreation of exact numerical outputs.
