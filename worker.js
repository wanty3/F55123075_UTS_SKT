import express from "express";

const cluster = from ("cluster");
const os = from ("os");
const grpc = from ("@grpc/grpc-js");
const protoLoader = from ("@grpc/proto-loader");
const express = from ("express");

const packageDef = protoLoader.loadSync("geometry.proto", {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const geometryPackage = grpcObject.geometry;

if (cluster.isPrimary) {
  const numWorkers = 4;
  console.log('Master process running with PID: ${process.pid}');
  console.log('Membuat ${numWorkers} worker...');

  for (let i = 0; i < numWorkers; i++) cluster.fork();
} else {
  const client = new geometryPackage.GeometryService(
    "localhost:50051",
    grpc.credentials.createInsecure()
  );

  const app = express();
  app.use(express.json());

  app.post("/geometry", (req, res) => {
    const { shape, data } = req.body;

    switch (shape) {
      case "persegi":
        client.Persegi({ sisi: data.sisi }, (err, response) => res.json(response));
        break;
      case "persegi_panjang":
        client.PersegiPanjang(
          { panjang: data.panjang, lebar: data.lebar },
          (err, response) => res.json(response)
        );
        break;
      case "segitiga":
        client.Segitiga(
          { alas: data.alas, tinggi: data.tinggi },
          (err, response) => res.json(response)
        );
        break;
      case "lingkaran":
        client.Lingkaran({ jari_jari: data.jari_jari }, (err, response) =>
          res.json(response)
        );
        break;
      default:
        res.status(400).json({ error: "Bentuk tidak dikenali" });
    }
  });

  const PORT = 3000 + cluster.worker.id;
  app.listen(PORT, () => {
    console.log('Worker ${cluster.worker.id} running on port ${PORT}');
  });
}