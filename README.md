# Crop Production and Environmental Variables

A responsive, interactive data presentation and searchable record explorer based on `crop_csv_file.csv`.

## Dataset

The dataset contains 49,999 records and 10 columns: State_Name, District_Name, Crop_Year, Season, Crop, Temperature, Humidity, Soil_Moisture, Area and Production. It covers 1997–2014 and includes 7 states, 112 districts, 80 crops and 6 season categories. There are 215 missing Production values and no duplicate records. Measurement units are not documented.

## Use

The interactive record search and quantitative charts load `crop_csv_file.csv` from the project directory. Use the deployed GitHub Pages site or serve the project directory through a local HTTP server such as VS Code Live Server; direct `file://` access does not permit browser CSV loading.

The site includes responsive navigation, four bar charts calculated from the dataset, an interactive findings explorer, an explained production-per-area calculator, and searchable, filterable and paginated records. The page states limitations on missing values, extreme observations, measurement units and causal interpretation.
