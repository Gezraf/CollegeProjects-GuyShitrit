import java.util.ArrayList;
import java.util.List;

class TrickTruck {
    private List<String> drivers;
    private List<Integer> cars;
    private List<Payment>[] payments;

    public boolean addPayment(int day, int num, String name, double fuel) {
        if (day < 1 || day > 30 || fuel <= 0)
            return false;
        if (payments[day - 1] == null)
            payments[day - 1] = new ArrayList<Payment>();
        payments[day - 1].add(new Payment(name, num, fuel));
        if (!existDriver(name))
            drivers.add(name);
        if (!existCar(num))
            cars.add(num);
        return true;
    }

    public double totalFuel(int num) {
        double sum = 0;
        for (int i = 0; i < payments.length; i++)
            if (payments[i] != null)
                for (Payment p : payments[i])
                    if (p.getNum() == num)
                        sum += p.getFuel();
        return sum;
    }

    public void printWorkDays() {
        for (String name : drivers) {
            int days = 0;
            for (int day = 1; day <= 30; day++)
                if (worked(name, day))
                    days++;
            System.out.println(name + ": " + days);
        }
    }
}
