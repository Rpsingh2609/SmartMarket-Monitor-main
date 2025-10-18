// import './App.css';
// import Portfolio from './components/Portfolio';
// import GeneralNews from './components/GeneralNews';
// import FilteredNews from './components/FilteredNews';
// import React, { useState } from 'react';

// function App() {
//   const [refreshKey, setRefreshKey] = useState(0);

//   const handlePortfolioChange = () => {
//     setRefreshKey((prev) => prev + 1); // 🔄 triggers FilteredNews reload
//   };
//   return (
//     <div style={{ display: 'flex', minHeight: '100vh' }}>
//       {/* Left Section: Portfolio */}
//       <div style={{ flex: 1 }}>
//         {/* <Portfolio />
//         <FilteredNews /> */}
//         <Portfolio onPortfolioChange={handlePortfolioChange} />
//         <FilteredNews refresh={refreshKey} />
//       </div>
      

//       {/* Right Section: General News */}
//       <div style={{ display: 'flex' }}>
//         <GeneralNews />
//       </div>
//     </div>
//   );
// }

// export default App;


import './App.css';
import Portfolio from './components/Portfolio';
import GeneralNews from './components/GeneralNews';
import FilteredNews from './components/FilteredNews';
import React, { useState } from 'react';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [portfolioAdded, setPortfolioAdded] = useState(false);

  const handlePortfolioChange = () => {
    setRefreshKey((prev) => prev + 1); // triggers FilteredNews reload
    setPortfolioAdded(true); // mark portfolio as added
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* Top Section: Portfolio */}
      <div style={{ width: '100%' }}>
        <Portfolio onPortfolioChange={handlePortfolioChange} />
      </div>

      {/* Bottom Section: Two-column layout */}
      <div style={{ display: 'flex', flex: 1, height: '80vh' }}>
        {/* Left: Filtered News, scrollable independently */}
        {portfolioAdded && (
          <div style={{ flex: 1, overflowY: 'auto', borderRight: '1px solid #ccc', padding: '10px' }}>
            <FilteredNews refresh={refreshKey} />
          </div>
        )}

        {/* Right: General News, always visible */}
        <div style={{ flex: 1, padding: '10px' }}>
          <GeneralNews />
        </div>
      </div>
    </div>
  );
}

export default App;
