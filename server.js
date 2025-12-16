const express = require("express");
const app = express();

const dataVendorA = require("./vendorA.json");

app.get("/vendorA", (req, res) => {
  res.json(dataVendorA);
});

app.listen(4001, () => {
  console.log("Vendor A API running on port 4001");
});
