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
app.use("/api/v1/cars", router);

router.get("/", (_req, res) => {
    res.json(cars);
});

router.post("/", (req, res) => {
    const car = req.body;
    cars.push(car);
    res.send('Car created');
})

router.put("/:id", (req, res) => {
    const carId = Number(req.params.id);
    let foundCar = cars.find(car => car.id === carId)

    if (foundCar) {
        Object.assign(foundCar, req.body)
        return res.send('Car updated');
    }

    res.status(404).send('Not found');
})

router.delete("/:id", (req, res) => {
    const carId = Number(req.params.id);
    const index = cars.findIndex(car => car.id === carId);

    if (index !== -1) {
        cars.splice(index, 1);
        return res.send('Car deleted');
    }
 
    res.status(404).send('Not found');
})

router.get("/:id", (req, res) => {
    const carId = Number(req.params.id)
    const foundCar = cars.find(car => car.id === carId)

    if (foundCar) {
        return res.json(foundCar)
    }

    res.status(404).send("car not found");
})

app.listen(port, () => `Server listening on port ${port}`)