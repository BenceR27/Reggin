import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("cars", "routes/cars.jsx"),
  route("belepes", "routes/login.jsx"),
  route("belepes/github", "routes/github-callback.jsx"),
  route("auto-eladas", "routes/sell.jsx"),
  route("importalas", "routes/import.jsx"),
  route("tarolas", "routes/storage.jsx"),
];
