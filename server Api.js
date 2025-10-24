import express from "express";

const express = from ("express");
const app = express();
app.use(express.json());

app.get("/geometry", (req, res) => {
  res.send("API Geometry berjalan. worker untuk perhitungan luas.");
});

app.listen(3000, () => {
  console.log("API Server running on port 3000");
});