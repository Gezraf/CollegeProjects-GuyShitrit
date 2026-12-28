public class Program {
    public static void count(Object[] arr) {
        int apples = 0;
        int fruits = 0;
        int others = 0;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] instanceof Apple) {
                apples++;
            } else if (arr[i] instanceof Fruit) {
                fruits++;
            } else {
                others++;
            }
        }
        System.out.println(apples);
        System.out.println(fruits);
        System.out.println(others);
    }
}
