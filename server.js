import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("geometry.proto", {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const geometryPackage = grpcObject.geometry;

function Persegi(call, callback) {
  const s = call.request.sisi;
  callback(null, { luas: s * s });
}

function PersegiPanjang(call, callback) {
  const { panjang, lebar } = call.request;
  callback(null, { luas: panjang * lebar });
}

function Segitiga(call, callback) {
  const { alas, tinggi } = call.request;
  callback(null, { luas: 5 * alas * tinggi });
}

function Lingkaran(call, callback) {
  const { jari_jari } = call.request;
  callback(null, { luas: Math.PI * jari_jari * jari_jari });
}

const server = new grpc.Server();
server.addService(geometryPackage.GeometryService.service, {
  Persegi,
  PersegiPanjang,
  Segitiga,
  Lingkaran,
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("gRPC Server running on port 50051");
    server.start();
  }
);