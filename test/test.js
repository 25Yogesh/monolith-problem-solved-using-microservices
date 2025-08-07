const autocannon = require("autocannon");

// const urls = ["http://localhost:3000/", "http://localhost:3000/stress-test"];
const urls = ["http://localhost:3000/"];
const duration = 30; // in seconds

urls.forEach((url) => {
  const instance = autocannon(
    {
      url,
      duration,
    },
    (err, result) => {
      if (err) {
        console.error("Error:", err);
      } else {
        // console.log("Results:", result);
        console.log(`URL: ${url}`);
        console.log("Number of requests:", result.requests.total);
        console.log("Duration (seconds):", result.duration);
      }
    }
  );
  autocannon.track(instance, { renderProgressBar: false });
});
