import express from 'express';

const app = express();
const port = 3001;

const router = express.Router();

let cars = [
    { id: 1, make: "Toyota", model: "Camry", year: 2022, price: 28000 },
    { id: 2, make: "Ford", model: "F-150", year: 2021, price: 35000 },
    { id: 3, make: "Tesla", model: "Model S", year: 2023, price: 25000 }
]

app.use(express.json());
app.use((req, _res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}, ${req.method}, ${req.url}]`)
    next();
})
app.use("/api/v1/cars", router);

router.get("/", (_req, res) => {
    res.json(cars);
});

router.post("/", (req, res) => {
    const { make, model, year, price } = req.body;
    if (!make || !model || !year || !price) {
        return res.status(400).json({ error: "Missing fields" });
    }

    const newCar = {
        id: cars.length + 1,
        make,
        model,
        year: Number(year),
        price: Number(price)
    }

    cars.push(newCar);
    res.status(201).json(newCar);
})

router.put("/:id", (req, res) => {
    const carId = Number(req.params.id);
    let foundCar = cars.find(car => car.id === carId)

    if (foundCar) {
        Object.assign(foundCar, req.body)
        return res.status(200).json(foundCar);
    }

    res.status(404).json({ error: "Car not found" });
})

router.delete("/:id", (req, res) => {
    const carId = Number(req.params.id);
    const index = cars.findIndex(car => car.id === carId);

    if (index !== -1) {
        const deletedCar = cars.splice(index, 1)[0];
        return res.status(200).json({ message: "Car deleted sucessfully", car: deletedCar });
    }

    res.status(404).json({ error: "Car not found" });
})

router.get("/:id", (req, res) => {
    const carId = Number(req.params.id)
    const foundCar = cars.find(car => car.id === carId)

    if (foundCar) {
        return res.status(200).json(foundCar)
    }

    res.status(404).json({ error: "Car not found" });
})

app.listen(port, () => `Server listening on port ${port}`)