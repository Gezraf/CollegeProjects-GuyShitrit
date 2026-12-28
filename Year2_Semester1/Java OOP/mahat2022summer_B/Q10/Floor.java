import java.util.ArrayList;

public class Floor {
    private int number;
    private ArrayList<Area> areas;

    public Floor(int number, ArrayList<Area> areas) {
        this.number = number;
        this.areas = areas;
    }

    public int getNumber() {
        return number;
    }

    public String park(String car) {
        for (int i = 0; i < areas.size(); i++) {
            Area area = areas.get(i);
            if (area.getFreeSpots() > 0) {
                area.getCars().add(car);
                area.setFreeSpots(area.getFreeSpots() - 1);
                return area.getColor();
            }
        }
        return "no room";
    }
}
