import java.util.ArrayList;

class SpeedCamera {
    private int code;
    private int roadNum;
    private int maxSpeed;
    private ArrayList<Integer> cars;

    public SpeedCamera(int code, int roadNum, int maxSpeed) {
        this.code = code;
        this.roadNum = roadNum;
        this.maxSpeed = maxSpeed;
        cars = new ArrayList<Integer>();
    }

    public void addCar(int carNum, int speed) {
        if (speed > maxSpeed)
            cars.add(carNum);
    }

    public boolean hasCar(int carNum) {
        return cars.contains(carNum);
    }

    public int getCode() { return code; }
    public int getRoadNum() { return roadNum; }
    public int getCount() { return cars.size(); }
}

class SpeedCameraNetwork {
    private ArrayList<SpeedCamera> cameras;  // cameras of the day

    public SpeedCameraNetwork() {
        cameras = new ArrayList<SpeedCamera>();
    }

    public void addSpeedCamera(SpeedCamera sc) {
        cameras.add(sc);
    }

    public void printBusyRoads() {
        for (int i = 0; i < cameras.size(); i++)
            if (cameras.get(i).getCount() > 200)
                System.out.println(cameras.get(i).getRoadNum());
    }

    public boolean checkCar(int carNum) {
        boolean found = false;
        for (int i = 0; i < cameras.size(); i++)
            if (cameras.get(i).hasCar(carNum)) {
                System.out.println(cameras.get(i).getCode());
                found = true;
            }
        return found;
    }
}
