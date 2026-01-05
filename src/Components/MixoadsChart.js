import React, { useEffect, useState } from "react";

function MixoadsChart() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await fetch(
          "https://mixo-fe-backend-task.vercel.app/campaigns"
        );
        const data = await res.json();

        if (Array.isArray(data)) {
          setCampaigns(data);
        } else if (data?.campaigns) {
          setCampaigns(data.campaigns);
        }
      } catch {
        setError("Failed to load campaigns");
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  return (
    <div className="dashboard">
      <h1>Mixo Ads - Campaign Dashboard</h1>

      {loading && <p className="loading">Loading campaigns...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Status</th>
                <th>Impressions</th>
                <th>Clicks</th>
                <th>CTR %</th>
                <th>Conversions</th>
                <th>Spend ($)</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.length ? (
                campaigns.map((c) => {
                  const impressions = Number(c.impressions) || 0;
                  const clicks = Number(c.clicks) || 0;
                  const ctr =
                    impressions > 0
                      ? ((clicks / impressions) * 100).toFixed(2)
                      : "0.00";

                  return (
                    <tr key={c.id || c.name}>
                      <td>{c.name}</td>
                      <td>
                        <span className={`status ${c.status?.toLowerCase()}`}>
                          {c.status}
                        </span>
                      </td>
                      <td>{impressions}</td>
                      <td>{clicks}</td>
                      <td>{ctr}</td>
                      <td>{c.conversions ?? 0}</td>
                      <td>{c.spend ?? 0}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="empty">
                    No campaigns found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MixoadsChart;
