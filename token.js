// // === get_token.js ===
// import fetch from "node-fetch";

// const clientId = "fHeCHJRnf6yqR7TbqLCHWVWqCku9kvQU";
// const clientSecret = "v7H6XOlGxSJevji7";

// async function getToken() {
//   const res = await fetch("https://test.api.amadeus.com/v1/security/oauth2/token", {
//     method: "POST",
//     headers: { "Content-Type": "application/x-www-form-urlencoded" },
//     body: new URLSearchParams({
//       grant_type: "client_credentials",
//       client_id: clientId,
//       client_secret: clientSecret
//     })
//   });

//   const data = await res.json();
//   console.log(data);
// }

// getToken();
