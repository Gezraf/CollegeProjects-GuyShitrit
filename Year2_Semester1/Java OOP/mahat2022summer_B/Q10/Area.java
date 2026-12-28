import java.util.ArrayList;

public class Area {
    private String color;
    private int freeSpots;
    private ArrayList<String> cars;

    public Area(String color, int freeSpots) {
        this.color = color;
        this.freeSpots = freeSpots;
        this.cars = new ArrayList<>();
    }

    public String getColor() {
        return color;
    }

    public int getFreeSpots() {
        return freeSpots;
    }

    public void setFreeSpots(int freeSpots) {
        this.freeSpots = freeSpots;
    }

    public ArrayList<String> getCars() {
        return cars;
    }
}
