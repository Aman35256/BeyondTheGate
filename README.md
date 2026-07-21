# BeyondTheGate 🟠

**BeyondTheGate** is the ultimate off-campus food and mess engine tailored specifically for the VIT Bhopal university community. The engine aggregates, maps, and displays local canteens, dhabas, fast-food joints, and mess services located along the Indore-Bhopal Highway (NH-46) and adjacent areas (Kothri, Gawa Kheda) relative to the campus main gate.

---

## 🚀 Key Features

*   **Dynamic Live Data Integration**: Fetches directory records directly from a published live Google Sheet spreadsheet.
*   **Google Maps Plus Codes Decoder**: Automatically converts short/full Plus Codes (e.g. `3RHQ+XXJ`) to latitude/longitude map coordinates using the `open-location-code` library.
*   **Haversine Distance Tracking**: Automatically calculates real-time distances relative to the **VIT Bhopal Main Gate** (`[23.0775, 76.8512]`).
*   **Interactive Maps**: Renders custom responsive pins, popups, and zoom overlays utilizing **React-Leaflet** maps.
*   **Advanced Filtering Controls**:
    *   *Search Bar*: Instant search by name, dish, or cuisine.
    *   *Dietary Filters*: Quick-toggle between "Pure Veg", "Veg & Non-Veg", and "All".
    *   *Distance Slider*: Dynamically filters restaurant cards up to a 25km radius.
*   **Dual-Theme Mode**: Support for Sleek Light Mode (Default) and Tech-Startup Dark Mode (Neon Emerald Theme `#059669`).
*   **Detail Mode & Interactive Menus**: Interactive view showing operating hours, contact details, map navigation, and itemized menu pricing.

---

## 🏗️ Design Architecture

```mermaid
graph TD
    subgraph Data Layer
        CSV[Google Sheets Published CSV]
        Static[Static Local Fallback - data.js]
    end

    subgraph Core Engine [App.jsx]
        Parser[PapaParse Engine]
        OLC[Open Location Code Decoder]
        Distance[Haversine Distance Calculator]
        Filters[Filter & Search Logic]
        State[React State Management]
    end

    subgraph UI Layer
        Header[Navbar & Brand Header]
        Toggle[Light / Dark Theme Toggle]
        Cards[Restaurant Cards Grid]
        Detail[Eatery Detail Modal & Menus]
        Map[Interactive Leaflet Map - MapView.jsx]
    end

    CSV -->|Fetched CSV Stream| Parser
    Static -->|Offline Fallback| State
    Parser -->|Raw Rows| OLC
    OLC -->|Decoded Coordinates| Distance
    Distance -->|Calculated Distance from Gate| State
    Filters -->|Search Query & Slider Values| State
    State -->|Filtered Eateries| Cards
    State -->|Active Markers| Map
    State -->|Active Detail Item| Detail
    Header --> Toggle
```

---

## 🛠️ Technology Stack

*   **Framework**: React 18
*   **Build Tool**: Vite 5
*   **Map Rendering**: Leaflet & React-Leaflet
*   **CSV Parsing**: PapaParse
*   **Location Geocoding**: open-location-code (Google Plus Codes)
*   **Styling**: Vanilla CSS (Neon Emerald palette)

---

## 💻 Running Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) installed on your system.

### Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/<YOUR_USERNAME>/BeyondTheGate.git
   cd BeyondTheGate
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📋 Build and Deployment

To compile the application into static production assets:
```bash
npm run build
```
Vite will output the compiled bundle into the `/dist` directory, ready to deploy to Netlify, Vercel, or GitHub Pages.
