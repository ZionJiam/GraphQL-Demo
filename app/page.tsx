"use client";
import { useState } from "react";

export default function Home() {
  const [restData, setRestData] = useState(null);
  const [graphqlData, setGraphqlData] = useState(null);

  const fetchRest = async () => {
    const res = await fetch("/api/rest/user/1");
    const json = await res.json();
    setRestData(json);
  };

  const fetchGraphql = async () => {
    const query = `
      query {
        user(id: "1") {
          name
          posts {
            title
          }
        }
      }
    `;
    const res = await fetch("/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    const json = await res.json();
    setGraphqlData(json.data.user);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>GraphQL vs REST Demo</h1>

      <button onClick={fetchRest}>Fetch with REST</button>
      {restData && (
        <div>
          <h2>REST Response (Full Object)</h2>
          <pre>{JSON.stringify(restData, null, 2)}</pre>
          <p>Payload size: {JSON.stringify(restData).length} bytes</p>
        </div>
      )}

      <button onClick={fetchGraphql}>Fetch with GraphQL</button>
      {graphqlData && (
        <div>
          <h2>GraphQL Response (Selected Fields)</h2>
          <pre>{JSON.stringify(graphqlData, null, 2)}</pre>
          <p>Payload size: {JSON.stringify(graphqlData).length} bytes</p>
        </div>
      )}
    </div>
  );
}
