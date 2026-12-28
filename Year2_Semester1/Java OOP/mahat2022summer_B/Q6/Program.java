public class Program {
    public static void count(Object[] arr) {
        int withG1 = 0;
        int withoutG3 = 0;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] instanceof Inter1) {
                withG1++;
            }
            if (!(arr[i] instanceof Inter3)) {
                withoutG3++;
            }
        }
        System.out.println(withG1);
        System.out.println(withoutG3);
    }
}
