import java.util.ArrayList;

public class Parking {
    private Floor[] floors;

    public Parking(Floor[] floors) {
        this.floors = floors;
    }

    public void parkCars(ArrayList<String> cars) {
        boolean full = false;
        while (!cars.isEmpty() && !full) {
            full = true;
            for (int i = 0; i < floors.length && full; i++) {
                String color = floors[i].park(cars.get(0));
                if (!color.equals("no room")) {
                    System.out.println(floors[i].getNumber() + " " + color);
                    cars.remove(0);
                    full = false;
                }
            }
        }
        if (cars.isEmpty()) {
            System.out.println("ALL");
        } else {
            System.out.println("NOT ALL");
        }
    }
}
