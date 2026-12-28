public class Apple extends Fruit {
    private String color;

    public Apple(int val, String col) {
        super(val);
        color = col;
    }

    public boolean validWeight() {
        return weight > 80 && weight < 140;
    }
}
