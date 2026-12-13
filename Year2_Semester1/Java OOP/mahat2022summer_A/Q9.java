class Appartment {
    private final int COST_APP = 1000;
    protected String owner;
    protected int floor;
    protected int numApp;
    protected int area;

    public Appartment(int floor, int numApp, int area) {
        this.owner = "FREE";
        this.floor = floor;
        this.numApp = numApp;
        this.area = area;
    }

    public void setOwner(String name) {
        this.owner = name;
    }

    public String getOwner() {
        return owner;
    }

    public double getPrice() {
        return area * COST_APP;
    }
}

class GardenApp extends Appartment {
    private final int COST_GARDEN = 50;
    private int gardenArea;

    public GardenApp(int floor, int numApp, int area, int gardenArea) {
        super(floor, numApp, area);
        this.gardenArea = gardenArea;
    }

    public double getPrice() {
        return super.getPrice() + gardenArea * COST_GARDEN;
    }
}

class Penthouse extends Appartment {
    private final int COST_TERRACE = 300;
    private int numTerr;
    private int terraceArea;
    private boolean seaView;

    public Penthouse(int floor, int numApp, int area, int numTerr, int terraceArea, boolean seaView) {
        super(floor, numApp, area);
        this.numTerr = numTerr;
        this.terraceArea = terraceArea;
        this.seaView = seaView;
    }

    public double getPrice() {
        double price = super.getPrice() + terraceArea * COST_TERRACE;
        if (!seaView)
            price = price * 0.95;
        return price;
    }
}

class Luxary extends Appartment {
    private final int COST_TERRACE = 300;
    private int terraceArea;

    public Luxary(int floor, int numApp, int area, int terraceArea) {
        super(floor, numApp, area);
        this.terraceArea = terraceArea;
    }

    public double getPrice() {
        return super.getPrice() + terraceArea * COST_TERRACE;
    }
}

class Q9 {
    public static void printAffordable(Appartment[] building, double money) {
        for (int i = 0; i < building.length; i++)
            if (building[i].getOwner().equals("FREE") && building[i].getPrice() <= money)
                System.out.println(building[i]);
    }
}
