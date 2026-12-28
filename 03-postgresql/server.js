import { eq } from 'drizzle-orm'
import express from 'express';
import { db } from './db.js'
import { cars } from './schema.js'

const app = express();
const port = 3000;

const router = express.Router();

// let cars = [
//     { id: 1, make: "Toyota", model: "Camry", year: 2022, price: 28000 },
//     { id: 2, make: "Ford", model: "F-150", year: 2021, price: 35000 },
//     { id: 3, make: "Tesla", model: "Model S", year: 2023, price: 25000 }
// ]

app.use(express.json());
app.use((req, _res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}, ${req.method}, ${req.url}]`)
    next();
})
app.use("/api/v1/cars", router);

router.get("/", async (_req, res) => {
    try {
        const allCars = await db
            .select()
            .from(cars);

        res.status(200).json(allCars);
    } catch (error) {
        res.status(500).json({ error })
    }
});

router.post("/", async (req, res) => {
    const { make, model, year, price } = req.body;

    if (!make || !model || !year || !price) {
        return res.status(400).json({ error: "Missing fields" });
    }

    try {
        const [newCar] = await db
            .insert(cars)
            .values({ make, model, year, price })
            .returning();

        res.status(201).json(newCar);
    } catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
})

router.put("/:id", async (req, res) => {
    const carId = Number(req.params.id);
    const { make, model, year, price } = req.body;

    if (!Number.isInteger(carId) || carId <= 0) {
        return res.status(400).json({ error: "Invalid car ID" });
    }

    if (!make || !model || !year || !price) {
        return res.status(400).json({ error: "Missing fields" });
    }

    try {
        const newCar = await db
            .update(cars)
            .set({ make, model, year, price })
            .where(eq(cars.id, carId))
            .returning()

        res.status(200).json(newCar);
    } catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }

})

router.delete("/:id", async (req, res) => {
    const carId = Number(req.params.id);

    if (!Number.isInteger(carId) || carId <= 0) {
        return res.status(400).json({ error: "Invalid car ID" });
    }

    try {
        const deletedCar = await db
            .delete(cars)
            .where(eq(cars.id, carId))
            .returning();

        res.status(200).json(deletedCar);
    } catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
})

router.get("/:id", async (req, res) => {
    const carId = Number(req.params.id);

    if (!Number.isInteger(carId) || carId <= 0) {
        return res.status(400).json({ error: "Invalid car ID" });
    }

    try {
        const [foundCar] = await db
            .select()
            .from(cars)
            .where(eq(cars.id, carId))
            .limit(1);

        if (!foundCar) {
            return res.status(404).json({ error: "Car not found" });
        }

        return res.status(200).json(foundCar);

    } catch (error) {
        console.error("Error fetching car:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(port, () => `Server listening on port ${port}`)