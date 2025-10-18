// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const FilteredNews = ({ refresh }) => {
//   const [newsItems, setNewsItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios.get('http://localhost:8000/analyze/')
//       .then(res => {
//         if (res.data.mode === 'portfolio' && Array.isArray(res.data.items)) {
//           setNewsItems(res.data.items);
//         } else {
//           setNewsItems([]);
//         }
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error('Error fetching AI analysis:', err);
//         setLoading(false);
//       });
//   }, [refresh]);

//   return (
//     <div style={{ padding: '2rem', background: '#eef6ff' }}>
//       <h2>🎯 News Impact on Your Portfolio</h2>

//       {loading ? (
//         <p>Loading analysis...</p>
//       ) : newsItems.length === 0 ? (
//         <p>No matching news found or portfolio not linked.</p>
//       ) : (
//         <ul style={{ listStyle: 'none', padding: 0 }}>
//           {newsItems.map((item, idx) => (
//             <li
//               key={idx}
//               style={{
//                 marginBottom: '1.5rem',
//                 paddingBottom: '1rem',
//                 borderBottom: '1px solid #ccc',
//               }}
//             >
//               <a
//                 href={item.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 style={{
//                   fontWeight: 'bold',
//                   fontSize: '1.1rem',
//                   color: '#1e3a8a',
//                   textDecoration: 'none',
//                 }}
//               >
//                 {item.title}
//               </a>
//               {/* <div style={{ marginTop: '0.5rem', fontSize: '0.95rem' }}>
//                 <strong>Impact:</strong> {item.impact}
//               </div>
//               <div style={{ fontSize: '0.85rem', color: '#555' }}>
//                 <strong>Reason:</strong> {item.reason}
//               </div> */}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default FilteredNews;

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FilteredNews = ({ refresh }) => {
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState({}); // store analysis per article
  const [loadingAnalysis, setLoadingAnalysis] = useState({});

  useEffect(() => {
    setLoading(true);
    axios.get('http://localhost:8000/news/filtered')
      .then(res => {
        setFiltered(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching filtered news:', err);
        setLoading(false);
      });
  }, [refresh]);

  // const handleAnalyze = async (link, idx) => {
  //   try {
  //     // Ensure link has proper https:// format
  //     console.log("🔗 Analyzing link:", link);
  //     const cleanLink = link.replace(/^https:\/*/, "https://");

  //     const res = await axios.get("http://localhost:8000/analyze/link", {
  //       params: { url: cleanLink },
  //     });

  //     setAnalysis(prev => ({
  //       ...prev,
  //       [idx]: res.data.analysis,
  //     }));

  //     console.log("✅ Analysis received:", res.data);
  //   } catch (err) {
  //     console.error("❌ Error analyzing news:", err);
  //     setAnalysis(prev => ({
  //       ...prev,
  //       [idx]: "❌ Failed to analyze article",
  //     }));
  //   }
  // };

  // const handleAnalyze = async (link, idx) => {
  const handleAnalyze = async (link) => {
    try {

      // Set this article as loading
      // setLoadingAnalysis(prev => ({ ...prev, [idx]: true }));
      setLoadingAnalysis(prev => ({ ...prev, [link]: true }));


      console.log("🔗 Analyzing link:", link);
      const cleanLink = link.replace(/^https:\/*/, "https://");

      const res = await axios.get("http://localhost:8000/analyze/link", {
        params: { url: cleanLink },
      });

      setAnalysis(prev => ({
        ...prev,
        [link]: {
        // [idx]: {
          analysis: res.data.analysis,
          summary: res.data.summary,
        },
      }));

      console.log("✅ Analysis received:", res.data);
    } catch (err) {
      console.error("❌ Error analyzing news:", err);
      setAnalysis(prev => ({
        ...prev,
        // [idx]: { sentiment: "❌ Failed to analyze", summary: "" },
        [link]: { sentiment: "❌ Failed to analyze", summary: "" },
      }));
    }
    finally {
      // Done analyzing
      // setLoadingAnalysis(prev => ({ ...prev, [idx]: false }));
      setLoadingAnalysis(prev => ({ ...prev, [link]: false }));
    }
  };


  return (
    <div style={{ padding: '2rem', background: '#eef6ff' }}>
      <h2>🎯 News Related to Your Portfolio</h2>
      {loading ? (
        <p>Loading filtered news...</p>
      ) : filtered.length === 0 ? (
        <p>No matching news found for your portfolio.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {filtered.map((item, idx) => (
            <li
              key={idx}
              style={{
                marginBottom: '1rem',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid #ccc',
              }}
            >
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontWeight: 'bold',
                  color: '#1e3a8a',
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                {item.title}
              </a>

              {/* Impact indicator */}
              <div
                style={{
                  fontSize: '0.9rem',
                  margin: '0.3rem 0',
                  color:
                    item.impact === 'positive'
                      ? 'green'
                      : item.impact === 'negative'
                        ? 'red'
                        : 'gray',
                }}
              >
                Impact: {item.impact}
              </div>

              {/* Analyze button */}
              {/* <button
                // onClick={() => handleAnalyze(item.analyze_url, idx)}
                onClick={() => handleAnalyze(item.link, idx)}
                style={{
                  padding: '0.4rem 0.8rem',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                }}
              >
                🔍 Analyze
              </button> */}

              {/* Analyze button */}
              {/* {loadingAnalysis[idx] ? ( */}
              {loadingAnalysis[item.link] ? (
                <button
                  disabled
                  style={{
                    padding: '0.4rem 0.8rem',
                    backgroundColor: '#888',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'not-allowed',
                    fontSize: '0.9rem',
                  }}
                >
                  🔄 Analyzing...
                </button>
              ) : (
                <button
                  onClick={() => handleAnalyze(item.link)}
                  // onClick={() => handleAnalyze(item.link, idx)}
                  style={{
                    padding: '0.4rem 0.8rem',
                    backgroundColor: '#2563eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                  }}
                >
                  🔍 Analyze
                </button>
              )}

              {/* Show analysis result if available */}
              {/* {analysis[idx] && analysis[idx].analysis && analysis[idx].summary && ( */}
              {analysis[item.link] && (
                <div
                  style={{
                    marginTop: '0.5rem',
                    padding: '1rem',
                    background: '#ffffff',
                    border: '1px solid #e0e0e0',
                    borderRadius: '10px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                    fontSize: '0.95rem',
                    lineHeight: '1.5',
                    whiteSpace: 'pre-wrap',  // preserves line breaks
                    wordBreak: 'break-word', // wrap long words
                    transition: 'all 0.3s ease',  // ensures long words wrap
                  }}
                >
                  {/* <p style={{ margin: '0 0 0.5rem 0', fontWeight: '600', color: '#1e3a8a' }}> {analysis[idx].analysis}</p>
                  <p style={{ margin: 0, color: '#333' }}><strong>Summary:</strong> {analysis[idx].summary}</p> */}
                  <p style={{ margin: '0 0 0.5rem 0', fontWeight: '600', color: '#1e3a8a' }}>{analysis[item.link].analysis}</p>
                  <p style={{ margin: 0, color: '#333' }}><strong>Summary:</strong> {analysis[item.link].summary}</p>
                </div>
          )}


        </li>
      ))}
    </ul>
  )
}
    </div >
  );
};

export default FilteredNews;
